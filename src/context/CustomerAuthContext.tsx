"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useQuery } from "@/hooks/useQuery";
import { accountApi } from "@/lib/api/account";
import { authApi } from "@/lib/api/auth";
import { sessionStores } from "@/lib/api/session";
import { useLocalStore } from "@/hooks/useLocalStore";
import type { Customer, CustomerLoginResult, OtpChannel } from "@/types/api";

export type AuthStatus = "loading" | "signedIn" | "signedOut";

interface CustomerAuthValue {
  customer: Customer | null;
  status: AuthStatus;
  verifyCode: (input: { channel: OtpChannel; identifier: string; code: string; name?: string }) => Promise<CustomerLoginResult>;
  signOut: () => Promise<void>;
  setCustomer: (customer: Customer) => void;
  reloadProfile: () => void;
}

const CustomerAuthContext = createContext<CustomerAuthValue | null>(null);

export function CustomerAuthProvider({ children }: { children: ReactNode }) {
  const session = useLocalStore(sessionStores.customer, null);
  const profile = useQuery(session ? "customer-profile" : null, accountApi.profile);
  const { setData, reload } = profile;

  const verifyCode = useCallback<CustomerAuthValue["verifyCode"]>(
    async (input) => {
      const result = await authApi.verifyCode(input);
      setData(() => result.customer);
      return result;
    },
    [setData],
  );

  const signOut = useCallback(async () => {
    setData(() => undefined);
    await authApi.logout("customer");
  }, [setData]);

  const value = useMemo<CustomerAuthValue>(() => {
    const customer = session ? (profile.data ?? null) : null;
    const status: AuthStatus = !session ? "signedOut" : customer ? "signedIn" : profile.error ? "signedOut" : "loading";
    return {
      customer,
      status,
      verifyCode,
      signOut,
      setCustomer: (next) => setData(() => next),
      reloadProfile: reload,
    };
  }, [session, profile.data, profile.error, verifyCode, signOut, setData, reload]);

  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>;
}

export function useCustomerAuth(): CustomerAuthValue {
  const context = useContext(CustomerAuthContext);
  if (!context) throw new Error("useCustomerAuth must be used inside <CustomerAuthProvider>");
  return context;
}
