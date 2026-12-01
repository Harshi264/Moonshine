"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatPrice, plural } from "@/lib/format";
import type { Quote } from "@/types/api";
import { CouponForm } from "@/components/shop/CouponForm";
import { PriceBreakdown } from "@/components/shop/order/PriceBreakdown";

interface OrderSummaryProps {
  quote: Quote | undefined;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  couponCode: string;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
  action: ReactNode;
}

function SummarySkeleton() {
  return (
    <div className="space-y-3" aria-label="Calculating your order">
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-14 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export function OrderSummary({ quote, loading, error, onRetry, couponCode, onApplyCoupon, onRemoveCoupon, action }: OrderSummaryProps) {
  const itemCount = quote?.lines.reduce((sum, line) => sum + line.quantity, 0) ?? 0;

  return (
    <Card as="section" aria-labelledby="order-summary-heading" className="space-y-5 lg:sticky lg:top-28">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="order-summary-heading" className="font-display text-h3 text-foreground">
          Order summary
        </h2>
        {quote ? <span className="text-body-sm text-foreground-muted">{plural(itemCount, "item")}</span> : null}
      </div>

      {error && !quote ? (
        <Banner tone="danger" title="We couldn't calculate your total" description={error}>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </Banner>
      ) : null}

      {!quote && !error ? <SummarySkeleton /> : null}

      {quote ? (
        <div aria-busy={loading} className={cn("space-y-5 transition-opacity", loading && "opacity-60")}>
          <ul className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {quote.lines.map((line) => (
              <li key={`${line.productId}-${line.variantId ?? "base"}-${JSON.stringify(line.customization)}`} className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <Img src={line.image} alt={line.productName} className="size-14 rounded-md border border-border" sizes="56px" />
                  <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-[11px] font-semibold text-background">
                    {line.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-body-sm font-medium text-foreground">{line.productName}</p>
                  {line.variantName ? <p className="text-caption text-foreground-muted">{line.variantName}</p> : null}
                </div>
                <p className="text-body-sm font-semibold tabular-nums text-foreground">{formatPrice(line.lineTotal)}</p>
              </li>
            ))}
          </ul>

          <CouponForm appliedCode={couponCode} coupon={quote.coupon} couponError={quote.couponError} onApply={onApplyCoupon} onRemove={onRemoveCoupon} />

          <PriceBreakdown
            subtotal={quote.subtotal}
            discount={quote.couponDiscount}
            discountLabel={quote.coupon ? `Coupon ${quote.coupon.code}` : "Coupon"}
            shipping={quote.shipping}
            total={quote.total}
          />

          {quote.issues.length ? (
            <Banner tone="warning" title="Some items need attention" description={quote.issues.map((issue) => issue.message).join(" ")}>
              <Link href="/cart" className="text-body-sm font-medium underline underline-offset-2">
                Update your cart
              </Link>
            </Banner>
          ) : null}
        </div>
      ) : null}

      {action}
    </Card>
  );
}
