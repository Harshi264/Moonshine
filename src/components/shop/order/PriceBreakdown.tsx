import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";

interface PriceBreakdownProps {
  subtotal: number;
  discount: number;
  discountLabel: string;
  shipping: number;
  total: number;
  className?: string;
}

function Row({ label, value, positive = false }: { label: ReactNode; value: string; positive?: boolean }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4", positive ? "text-mint-fg dark:text-mint" : "text-foreground-muted")}>
      <dt>{label}</dt>
      <dd className={cn("font-medium tabular-nums", !positive && "text-foreground")}>{value}</dd>
    </div>
  );
}

export function PriceBreakdown({ subtotal, discount, discountLabel, shipping, total, className }: PriceBreakdownProps) {
  return (
    <dl className={cn("space-y-2 text-body", className)}>
      <Row label="Subtotal" value={formatPrice(subtotal)} />
      {discount > 0 ? <Row label={discountLabel} value={`- ${formatPrice(discount)}`} positive /> : null}
      <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} positive={shipping === 0} />
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
        <dt className="text-h4 text-foreground">Total</dt>
        <dd className="font-display text-h2 tabular-nums text-foreground">{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}
