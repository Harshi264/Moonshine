"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useQuery } from "@/hooks/useQuery";
import { authApi } from "@/lib/api/auth";
import { sessionStores } from "@/lib/api/session";
import { useLocalStore } from "@/hooks/useLocalStore";
import type { AdminProfile, AdminRole } from "@/types/api";
import type { AuthStatus } from "./CustomerAuthContext";

interface AdminAuthValue {
  admin: AdminProfile | null;
  status: AuthStatus;
  signIn: (email: string, password: string) => Promise<AdminProfile>;
  signOut: () => Promise<void>;
  can: (...roles: AdminRole[]) => boolean;
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

async function loadAdmin(): Promise<AdminProfile> {
  const me = await authApi.me("admin");
  if (!me.admin) throw new Error("This account is not an admin.");
  return me.admin;
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const session = useLocalStore(sessionStores.admin, null);
  const profile = useQuery(session ? "admin-profile" : null, loadAdmin);
  const { setData } = profile;

  const signIn = useCallback(
    async (email: string, password: string) => {
      const result = await authApi.adminLogin(email, password);
      setData(() => result.admin);
      return result.admin;
    },
    [setData],
  );

  const signOut = useCallback(async () => {
    setData(() => undefined);
    await authApi.logout("admin");
  }, [setData]);

  const value = useMemo<AdminAuthValue>(() => {
    const admin = session ? (profile.data ?? null) : null;
    const status: AuthStatus = !session ? "signedOut" : admin ? "signedIn" : profile.error ? "signedOut" : "loading";
    return {
      admin,
      status,
      signIn,
      signOut,
      can: (...roles) => Boolean(admin && (roles.length === 0 || roles.includes(admin.role))),
    };
  }, [session, profile.data, profile.error, signIn, signOut]);

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth(): AdminAuthValue {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error("useAdminAuth must be used inside <AdminAuthProvider>");
  return context;
}
