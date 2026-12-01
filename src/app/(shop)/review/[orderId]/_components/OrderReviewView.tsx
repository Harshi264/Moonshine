"use client";

import { useState } from "react";
import { PackageX } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { PageSpinner } from "@/components/ui/skeleton";
import { OrderStatusBadge } from "@/components/ui/status-badge";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { useQuery } from "@/hooks/useQuery";
import { accountApi } from "@/lib/api/account";
import { formatDate } from "@/lib/format";
import type { OrderItem, OrderStatus, TrackedOrder } from "@/types/api";
import type { ReviewDefaults } from "@/app/(shop)/review/_components/reviewDraft";
import { OrderItemReview } from "./OrderItemReview";
import { OrderLookupForm } from "./OrderLookupForm";

interface ReviewableOrder {
  id: string;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
  customerName: string;
}

interface ReviewableItem {
  productId: string;
  item: OrderItem;
}

function reviewableItems(items: OrderItem[]): ReviewableItem[] {
  const seen = new Set<string>();
  return items.flatMap((item) => {
    if (!item.productId || seen.has(item.productId)) return [];
    seen.add(item.productId);
    return [{ productId: item.productId, item }];
  });
}

function OrderItemsToReview({ order, contact, defaults }: { order: ReviewableOrder; contact: string | undefined; defaults: ReviewDefaults }) {
  const [openProductId, setOpenProductId] = useState<string | null>(null);
  const items = reviewableItems(order.items);

  return (
    <section aria-labelledby="order-items-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="order-items-heading" className="font-display text-h3 text-foreground">
            Order <span className="font-mono">{order.id}</span>
          </h2>
          <p className="text-body-sm text-foreground-muted">Placed {formatDate(order.createdAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      {items.length ? (
        <ul className="space-y-3">
          {items.map(({ productId, item }) => (
            <OrderItemReview
              key={productId}
              item={item}
              productId={productId}
              orderId={order.id}
              contact={contact}
              defaults={defaults}
              open={openProductId === productId}
              onOpenChange={(open) => setOpenProductId(open ? productId : null)}
            />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<PackageX className="size-5" />}
          title="Nothing to review here"
          description="The products from this order are no longer in the shop."
          action={
            <LinkButton href="/review" variant="secondary">
              Review another product
            </LinkButton>
          }
        />
      )}
    </section>
  );
}

export function OrderReviewView({ orderId }: { orderId: string }) {
  const { customer, status } = useCustomerAuth();
  const [guestLookup, setGuestLookup] = useState<{ order: TrackedOrder; contact: string } | null>(null);
  const accountOrder = useQuery(status === "signedIn" ? `account-order:${orderId}` : null, () => accountApi.order(orderId));

  if (status === "loading" || (status === "signedIn" && accountOrder.loading && !guestLookup)) {
    return <PageSpinner label="Loading your order" />;
  }

  const order: ReviewableOrder | undefined = guestLookup?.order ?? accountOrder.data;
  const defaults: ReviewDefaults = {
    customerName: customer?.name ?? order?.customerName ?? "",
    customerEmail: customer?.email ?? "",
  };

  return (
    <Container className="max-w-3xl space-y-8 py-10 sm:py-14">
      <PageHeading
        eyebrow="Reviews"
        title="Review your order"
        description="Tell us how each piece turned out. Reviews from this page carry a verified buyer badge."
      />
      {order ? (
        <OrderItemsToReview order={order} contact={guestLookup?.contact} defaults={defaults} />
      ) : (
        <OrderLookupForm
          orderId={orderId}
          notice={
            status === "signedIn" && accountOrder.error
              ? "We couldn't find this order on your account. Enter the phone or email used on it instead."
              : `Enter the phone number or email used on order ${orderId} to see its items.`
          }
          onFound={(found, contact) => setGuestLookup({ order: found, contact })}
        />
      )}
    </Container>
  );
}
