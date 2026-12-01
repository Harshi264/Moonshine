"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { createLocalStore } from "@/lib/local-store";
import type { CartItemInput, Product, Variant } from "@/types/api";

export interface CartLine {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  variantId: string | null;
  variantName: string | null;
  unitPrice: number;
  listPrice: number;
  quantity: number;
  customization: Record<string, string>;
}

export interface AddToCartOptions {
  variant?: Variant | null;
  quantity?: number;
  customization?: Record<string, string>;
}

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  estimatedSubtotal: number;
  addItem: (product: Product, options?: AddToCartOptions) => void;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  toQuoteItems: () => CartItemInput[];
}

const cartStore = createLocalStore<CartLine[]>("moonshine.cart", []);
const EMPTY: CartLine[] = [];
const MAX_PER_LINE = 50;

const CartContext = createContext<CartContextValue | null>(null);

function lineKey(productId: string, variantId: string | null, customization: Record<string, string>): string {
  const custom = Object.entries(customization).sort(([a], [b]) => a.localeCompare(b));
  return `${productId}:${variantId ?? "base"}:${JSON.stringify(custom)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useLocalStore(cartStore, EMPTY);

  const value = useMemo<CartContextValue>(() => {
    const addItem = (product: Product, { variant = null, quantity = 1, customization = {} }: AddToCartOptions = {}) => {
      const key = lineKey(product.id, variant?.id ?? null, customization);
      cartStore.set((current) => {
        const existing = current.find((line) => line.key === key);
        if (existing) {
          return current.map((line) =>
            line.key === key ? { ...line, quantity: Math.min(MAX_PER_LINE, line.quantity + quantity) } : line,
          );
        }
        const listPrice = variant?.price ?? product.price;
        const unitPrice = variant ? (variant.salePrice ?? variant.price) : (product.salePrice ?? product.price);
        return [
          ...current,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0] ?? null,
            variantId: variant?.id ?? null,
            variantName: variant?.name ?? null,
            unitPrice,
            listPrice,
            quantity: Math.min(MAX_PER_LINE, quantity),
            customization,
          },
        ];
      });
    };

    return {
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      estimatedSubtotal: lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
      addItem,
      setQuantity: (key, quantity) =>
        cartStore.set((current) =>
          quantity <= 0
            ? current.filter((line) => line.key !== key)
            : current.map((line) => (line.key === key ? { ...line, quantity: Math.min(MAX_PER_LINE, quantity) } : line)),
        ),
      removeItem: (key) => cartStore.set((current) => current.filter((line) => line.key !== key)),
      clear: () => cartStore.set([]),
      toQuoteItems: () =>
        lines.map((line) => ({
          productId: line.productId,
          variantId: line.variantId ?? undefined,
          quantity: line.quantity,
          customization: Object.keys(line.customization).length ? line.customization : undefined,
        })),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
