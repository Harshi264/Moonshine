"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatPrice, plural } from "@/lib/format";
import type { Quote } from "@/types/api";
import { CouponForm } from "@/components/shop/CouponForm";
import { PriceBreakdown } from "@/components/shop/order/PriceBreakdown";
import { saleSavings } from "./quoteMatching";

interface CartSummaryProps {
  quote: Quote | undefined;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  itemCount: number;
  couponCode: string;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
  checkoutHref: string;
}

export function CartSummary({ quote, loading, error, onRetry, itemCount, couponCode, onApplyCoupon, onRemoveCoupon, checkoutHref }: CartSummaryProps) {
  const hasIssues = Boolean(quote?.issues.length);
  const canCheckout = Boolean(quote) && !loading && !error && !hasIssues;
  const savings = quote ? saleSavings(quote) : 0;

  return (
    <Card as="section" aria-labelledby="cart-summary-heading" className="space-y-5 lg:sticky lg:top-28">
      <h2 id="cart-summary-heading" className="font-display text-h3 text-foreground">
        Order summary
      </h2>

      <CouponForm appliedCode={couponCode} coupon={quote?.coupon} couponError={quote?.couponError} onApply={onApplyCoupon} onRemove={onRemoveCoupon} />

      {error && !quote ? (
        <Banner tone="danger" title="We couldn't price your cart" description={error}>
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </Banner>
      ) : null}

      {quote ? (
        <div aria-busy={loading} className={cn("space-y-3 transition-opacity", loading && "opacity-60")}>
          <p className="text-body-sm text-foreground-muted">{plural(itemCount, "item")}</p>
          <PriceBreakdown
            subtotal={quote.subtotal}
            discount={quote.couponDiscount}
            discountLabel={quote.coupon ? `Coupon ${quote.coupon.code}` : "Coupon"}
            shipping={quote.shipping}
            total={quote.total}
          />
          {savings > 0 ? <p className="text-body-sm font-medium text-mint-fg dark:text-mint">You are saving {formatPrice(savings)} on sale prices.</p> : null}
        </div>
      ) : !error ? (
        <div className="space-y-3" aria-label="Calculating totals">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-8 w-full" />
        </div>
      ) : null}

      {hasIssues ? <Banner tone="warning" title="Some items need attention" description="Update the highlighted items before you check out." /> : null}

      {canCheckout ? (
        <LinkButton href={checkoutHref} size="lg" fullWidth trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Proceed to checkout
        </LinkButton>
      ) : (
        <Button size="lg" fullWidth disabled loading={loading && !error} trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Proceed to checkout
        </Button>
      )}

      <p className="flex items-start gap-2 text-caption text-foreground-muted">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
        Pay securely online, or place your order now and the studio will contact you to confirm before payment.
      </p>
    </Card>
  );
}
