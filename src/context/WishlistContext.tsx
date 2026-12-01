"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { createLocalStore } from "@/lib/local-store";

interface WishlistContextValue {
  productIds: string[];
  count: number;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
}

const wishlistStore = createLocalStore<string[]>("moonshine.wishlist", []);
const EMPTY: string[] = [];
const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const productIds = useLocalStore(wishlistStore, EMPTY);

  const value = useMemo<WishlistContextValue>(
    () => ({
      productIds,
      count: productIds.length,
      has: (id) => productIds.includes(id),
      toggle: (id) => wishlistStore.set((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id])),
      remove: (id) => wishlistStore.set((current) => current.filter((x) => x !== id)),
    }),
    [productIds],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return context;
}
