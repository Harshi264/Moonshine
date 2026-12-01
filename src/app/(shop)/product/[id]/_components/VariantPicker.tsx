"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Variant } from "@/types/api";

interface VariantPickerProps {
  variants: Variant[];
  selectedId: string | null;
  onSelect: (variantId: string) => void;
}

export function VariantPicker({ variants, selectedId, onSelect }: VariantPickerProps) {
  const labelId = useId();
  return (
    <div className="space-y-2">
      <p id={labelId} className="text-[13px] font-medium text-foreground">
        Choose an option
      </p>
      <div role="radiogroup" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const active = variant.id === selectedId;
          const soldOut = variant.stock <= 0;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={soldOut}
              onClick={() => onSelect(variant.id)}
              className={cn(
                "flex min-w-32 flex-col items-start rounded-md border px-3.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                active ? "border-coral bg-coral-soft shadow-glow-coral" : "spotlight border-border bg-surface hover:border-border-strong",
                soldOut && "cursor-not-allowed opacity-50",
              )}
            >
              <span className="text-body-sm font-medium text-foreground">{variant.name}</span>
              <span className="text-caption text-foreground-muted">{soldOut ? "Sold out" : formatPrice(variant.salePrice ?? variant.price)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
