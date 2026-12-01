"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { CartLineItem } from "./CartLineItem";
import { CartSummary } from "./CartSummary";
import { FreeShippingProgress } from "./FreeShippingProgress";
import { findQuoteLine, issuesForLine } from "./quoteMatching";
import { useHydrated } from "@/hooks/useHydrated";

function EmptyCart() {
  return (
    <Container className="py-16">
      <EmptyState
        icon={<ShoppingBag className="size-6" />}
        title="Your cart is empty"
        description="Explore hand-poured soy candles, resin coasters and custom hampers to add a little warmth to your cart."
        action={
          <LinkButton href="/catalogue" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
            Explore the shop
          </LinkButton>
        }
      />
    </Container>
  );
}

function CartSkeleton() {
  return (
    <Container className="space-y-6 py-10 sm:py-14">
      <Skeleton className="h-10 w-64" />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-3">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    </Container>
  );
}

export function CartView() {
  const hydrated = useHydrated();
  const cart = useCart();
  const { showToast } = useToast();
  const [couponCode, setCouponCode] = useState("");
  const [confirmingClear, setConfirmingClear] = useState(false);

  const items = cart.toQuoteItems();
  const quoteKey = items.length ? `cart-quote:${JSON.stringify(items)}:${couponCode}` : null;
  const quote = useQuery(quoteKey, () => shopApi.quote(items, couponCode));

  if (!hydrated) return <CartSkeleton />;
  if (!cart.lines.length) return <EmptyCart />;

  const data = quote.data;
  const validCoupon = data?.coupon?.code === couponCode ? couponCode : "";
  const checkoutHref = validCoupon ? `/checkout?coupon=${encodeURIComponent(validCoupon)}` : "/checkout";

  return (
    <Container className="py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHeading eyebrow="Your bag" title="Shopping cart" description="Review your candles and resin pieces before you check out." />
        <Button variant="danger-ghost" size="sm" leadingIcon={<Trash2 className="size-4" aria-hidden />} onClick={() => setConfirmingClear(true)}>
          Empty cart
        </Button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="space-y-4">
          {data ? <FreeShippingProgress amountToFreeShipping={data.amountToFreeShipping} threshold={data.freeShippingThreshold} /> : null}
          <ul className="space-y-3" aria-label="Items in your cart">
            {cart.lines.map((line) => (
              <CartLineItem
                key={line.key}
                line={line}
                quoteLine={data ? findQuoteLine(data, line) : undefined}
                issues={data ? issuesForLine(data, line) : []}
                onQuantityChange={(quantity) => cart.setQuantity(line.key, quantity)}
                onRemove={() => {
                  cart.removeItem(line.key);
                  showToast(`${line.name} was removed from your cart.`, "info");
                }}
              />
            ))}
          </ul>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1.5 rounded text-body-sm font-medium text-foreground-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Continue shopping
          </Link>
        </div>

        <CartSummary
          quote={data}
          loading={quote.loading}
          error={quote.error}
          onRetry={quote.reload}
          itemCount={cart.itemCount}
          couponCode={couponCode}
          onApplyCoupon={setCouponCode}
          onRemoveCoupon={() => setCouponCode("")}
          checkoutHref={checkoutHref}
        />
      </div>

      <ConfirmDialog
        open={confirmingClear}
        onClose={() => setConfirmingClear(false)}
        onConfirm={async () => {
          cart.clear();
          setConfirmingClear(false);
          showToast("Your cart is now empty.", "info");
        }}
        tone="danger"
        icon={Trash2}
        title="Empty your cart?"
        description="Every item will be removed. You can add them again from the shop."
        confirmLabel="Empty cart"
        cancelLabel="Keep items"
      />
    </Container>
  );
}
