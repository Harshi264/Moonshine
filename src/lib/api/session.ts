import { createLocalStore, type LocalStore } from "@/lib/local-store";
import type { AuthTokens } from "@/types/api";

export type Audience = "admin" | "customer";

export interface Session {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
}

export const sessionStores: Record<Audience, LocalStore<Session | null>> = {
  admin: createLocalStore<Session | null>("moonshine.admin.session", null),
  customer: createLocalStore<Session | null>("moonshine.customer.session", null),
};

export function saveSession(audience: Audience, tokens: AuthTokens): void {
  sessionStores[audience].set({
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    accessExpiresAt: Date.now() + tokens.accessTokenExpiresIn * 1000,
  });
}

export function clearSession(audience: Audience): void {
  sessionStores[audience].clear();
}
