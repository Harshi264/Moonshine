import type { AuthTokens, Page, PageMeta } from "@/types/api";
import { ApiError, type ApiErrorDetail } from "./errors";
import { API_URL } from "./config";
import { clearSession, saveSession, sessionStores, type Audience } from "./session";

export { API_URL };


type QueryValue = string | number | boolean | null | undefined;
type AuthMode = Audience | "optional-customer" | "optional-admin" | "none";

export interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  query?: object;
  body?: unknown;
  form?: FormData;
  auth?: AuthMode;
  signal?: AbortSignal;
  cache?: RequestCache;
  next?: { revalidate?: number | false; tags?: string[] };
}

interface SuccessEnvelope<T> {
  success: true;
  data: T;
  meta?: PageMeta & Record<string, unknown>;
}

interface ErrorEnvelope {
  success: false;
  error: { code: string; message: string; details?: ApiErrorDetail[] };
  requestId?: string;
}

const pendingRefresh: Partial<Record<Audience, Promise<boolean>>> = {};
const SESSION_ERROR_CODES = new Set(["TOKEN_EXPIRED", "UNAUTHORIZED"]);

function buildUrl(path: string, query?: object): string {
  const url = new URL(`${API_URL}${path}`);
  for (const [key, value] of Object.entries((query ?? {}) as Record<string, QueryValue>)) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  return url.toString();
}

function audienceFor(auth: AuthMode): Audience | null {
  if (auth === "admin" || auth === "optional-admin") return "admin";
  if (auth === "customer" || auth === "optional-customer") return "customer";
  return null;
}

function refreshSession(audience: Audience): Promise<boolean> {
  const existing = pendingRefresh[audience];
  if (existing) return existing;
  const session = sessionStores[audience].get();
  if (!session) return Promise.resolve(false);

  const attempt = fetch(buildUrl("/auth/refresh"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: session.refreshToken }),
  })
    .then(async (res) => {
      const body = (await res.json().catch(() => null)) as SuccessEnvelope<AuthTokens> | null;
      if (!res.ok || !body?.success) {
        clearSession(audience);
        return false;
      }
      saveSession(audience, body.data);
      return true;
    })
    .catch(() => false)
    .finally(() => {
      delete pendingRefresh[audience];
    });

  pendingRefresh[audience] = attempt;
  return attempt;
}

async function send<T>(path: string, options: RequestOptions, retried = false): Promise<SuccessEnvelope<T>> {
  const auth = options.auth ?? "none";
  const audience = audienceFor(auth);
  const session = audience ? sessionStores[audience].get() : null;

  if (audience && session && !retried && session.accessExpiresAt - Date.now() < 15_000) {
    await refreshSession(audience);
    return send<T>(path, options, true);
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  const token = audience ? sessionStores[audience].get()?.accessToken : undefined;
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(buildUrl(path, options.query), {
      method: options.method ?? "GET",
      headers,
      body: options.form ?? (options.body !== undefined ? JSON.stringify(options.body) : undefined),
      signal: options.signal,
      cache: options.cache,
      next: options.next,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError(0, "NETWORK_ERROR", "We couldn't reach the store. Check your connection and try again.");
  }

  const body = (await res.json().catch(() => null)) as SuccessEnvelope<T> | ErrorEnvelope | null;

  if (res.ok && body?.success) return body;

  const error = body && !body.success ? body.error : undefined;
  const sessionRejected = res.status === 401 && Boolean(audience && token) && SESSION_ERROR_CODES.has(error?.code ?? "");

  if (sessionRejected && audience && !retried && (await refreshSession(audience))) {
    return send<T>(path, options, true);
  }
  if (sessionRejected && audience) clearSession(audience);

  throw new ApiError(
    res.status,
    error?.code ?? "UNKNOWN_ERROR",
    error?.message ?? `Request failed (${res.status}).`,
    error?.details ?? [],
    body && !body.success ? body.requestId : undefined,
  );
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  return (await send<T>(path, options)).data;
}

export async function requestPage<T, Extra = object>(path: string, options: RequestOptions = {}): Promise<Page<T, Extra>> {
  const envelope = await send<T[]>(path, options);
  return {
    items: envelope.data,
    meta: (envelope.meta ?? { page: 1, limit: envelope.data.length, total: envelope.data.length, totalPages: 1 }) as PageMeta & Extra,
  };
}
