import { Truck } from "lucide-react";
import { formatPrice } from "@/lib/format";

interface FreeShippingProgressProps {
  amountToFreeShipping: number;
  threshold: number;
}

export function FreeShippingProgress({ amountToFreeShipping, threshold }: FreeShippingProgressProps) {
  if (threshold <= 0) return null;
  const unlocked = amountToFreeShipping <= 0;
  const percent = unlocked ? 100 : Math.round(Math.min(1, Math.max(0, (threshold - amountToFreeShipping) / threshold)) * 100);

  return (
    <div className="space-y-2.5 rounded-lg border border-border bg-surface-tint p-4">
      <p className="flex items-center gap-2 text-body text-foreground">
        <Truck className={unlocked ? "size-4 shrink-0 text-mint" : "size-4 shrink-0 text-foreground-muted"} aria-hidden />
        {unlocked ? (
          <span className="font-medium">You have unlocked free shipping across India.</span>
        ) : (
          <span>
            Add <strong className="font-semibold">{formatPrice(amountToFreeShipping)}</strong> more for free shipping.
          </span>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progress towards free shipping"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-1.5 overflow-hidden rounded-full bg-surface-muted"
      >
        <div className="h-full rounded-full bg-mint transition-all duration-300" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
