import type { AdminLoginResult, CustomerLoginResult, MeResult, OtpChannel, OtpRequested } from "@/types/api";
import { request } from "./client";
import { clearSession, saveSession, sessionStores, type Audience } from "./session";

export const authApi = {
  requestCode: (channel: OtpChannel, identifier: string) =>
    request<OtpRequested>("/auth/customer/otp/request", { method: "POST", body: { channel, identifier } }),

  verifyCode: async (input: { channel: OtpChannel; identifier: string; code: string; name?: string }) => {
    const result = await request<CustomerLoginResult>("/auth/customer/otp/verify", { method: "POST", body: input });
    saveSession("customer", result.tokens);
    return result;
  },

  adminLogin: async (email: string, password: string) => {
    const result = await request<AdminLoginResult>("/auth/admin/login", { method: "POST", body: { email, password } });
    saveSession("admin", result.tokens);
    return result;
  },

  me: (audience: Audience) => request<MeResult>("/auth/me", { auth: audience }),

  logout: async (audience: Audience) => {
    const refreshToken = sessionStores[audience].get()?.refreshToken;
    clearSession(audience);
    if (refreshToken) {
      await request("/auth/logout", { method: "POST", body: { refreshToken } }).catch(() => undefined);
    }
  },
};
