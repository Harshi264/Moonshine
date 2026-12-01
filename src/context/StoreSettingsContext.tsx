"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import type { StoreSettings } from "@/types/api";

export const FALLBACK_SETTINGS: StoreSettings = {
  businessName: "The Little Cozy Moonshine",
  tagline: "Handcrafted Candles & Artistic Resin Creations",
  email: "thelittlecozymoonshine@gmail.com",
  phone: "8341790329",
  whatsapp: "8341790329",
  instagram: "https://www.instagram.com/thelittlecozymoonshine",
  currency: "INR",
  currencySymbol: "₹",
  address: "Banjara Hills, Hyderabad, Telangana 500034, India",
  freeShippingThreshold: 1000,
  defaultShippingFee: 70,
  updatedAt: new Date(0).toISOString(),
};

const StoreSettingsContext = createContext<StoreSettings>(FALLBACK_SETTINGS);

export function StoreSettingsProvider({ children }: { children: ReactNode }) {
  const { data } = useQuery("store-settings", shopApi.settings);
  return <StoreSettingsContext.Provider value={data ?? FALLBACK_SETTINGS}>{children}</StoreSettingsContext.Provider>;
}

export function useStoreSettings(): StoreSettings {
  return useContext(StoreSettingsContext);
}

export function instagramHandle(url: string): string {
  const handle = url.replace(/\/+$/, "").split("/").pop() ?? "";
  return handle ? `@${handle}` : "";
}
