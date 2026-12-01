"use client";

import { useId } from "react";
import { ChevronDown, MapPin, MessageCircle, Star, Truck } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { LinkButton } from "@/components/ui/link-button";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/status-badge";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { cn } from "@/lib/cn";
import { formatDate, formatPrice, plural, whatsappLink } from "@/lib/format";
import type { Order } from "@/types/api";
import { PriceBreakdown } from "@/components/shop/order/PriceBreakdown";
import { OrderItemsList } from "@/components/shop/order/OrderItemsList";
import { OrderProgress } from "@/components/shop/order/OrderLifecycle";
import { paymentMethodLabel } from "@/components/shop/order/paymentMethodLabel";
import { StatusHistory } from "@/components/shop/order/StatusHistory";

interface OrderHistoryItemProps {
  order: Order;
  expanded: boolean;
  onToggle: () => void;
}

function DetailHeading({ children }: { children: string }) {
  return <h3 className="text-caption font-semibold uppercase tracking-wide text-foreground-muted">{children}</h3>;
}

function OrderDetails({ order }: { order: Order }) {
  const settings = useStoreSettings();
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <DetailHeading>Progress</DetailHeading>
        <OrderProgress status={order.status} history={order.statusHistory} />
      </section>

      <section className="space-y-3">
        <DetailHeading>{`Items (${itemCount})`}</DetailHeading>
        <OrderItemsList items={order.items} />
        <PriceBreakdown
          subtotal={order.subtotal}
          discount={order.discountTotal}
          discountLabel={order.couponCode ? `Coupon ${order.couponCode}` : "Discount"}
          shipping={order.shippingFee}
          total={order.totalAmount}
          className="border-t border-border pt-4"
        />
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="space-y-2">
          <DetailHeading>Payment</DetailHeading>
          <PaymentStatusBadge status={order.paymentStatus} />
          <p className="text-body-sm text-foreground-muted">{paymentMethodLabel(order.paymentMethod)}</p>
        </section>
        <section className="space-y-2">
          <DetailHeading>Delivery</DetailHeading>
          <p className="flex items-start gap-2 text-body-sm text-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-foreground-muted" aria-hidden />
            <span className="break-words">
              {order.deliveryAddress}, {order.city}, {order.state} {order.pincode}
            </span>
          </p>
        </section>
      </div>

      {order.giftMessage || order.customerNotes ? (
        <section className="space-y-2">
          <DetailHeading>Notes</DetailHeading>
          {order.giftMessage ? <p className="text-body-sm text-foreground">Gift message: {order.giftMessage}</p> : null}
          {order.customerNotes ? <p className="text-body-sm text-foreground">Your notes: {order.customerNotes}</p> : null}
        </section>
      ) : null}

      <section className="space-y-3">
        <DetailHeading>Status updates</DetailHeading>
        <StatusHistory history={order.statusHistory} />
      </section>

      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
        <LinkButton href={`/track?orderId=${encodeURIComponent(order.id)}`} variant="secondary" size="sm" leadingIcon={<Truck className="size-4" aria-hidden />}>
          Track order
        </LinkButton>
        {order.status === "Delivered" ? (
          <LinkButton href={`/review/${encodeURIComponent(order.id)}`} variant="secondary" size="sm" leadingIcon={<Star className="size-4" aria-hidden />}>
            Review items
          </LinkButton>
        ) : null}
        <a
          href={whatsappLink(settings.whatsapp, `Hi! I have a question about my order ${order.id}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("ghost", "sm")}
        >
          <MessageCircle className="size-4" aria-hidden />
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}

export function OrderHistoryItem({ order, expanded, onToggle }: OrderHistoryItemProps) {
  const panelId = useId();
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <li className="rounded-lg border border-border bg-surface">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="spotlight flex w-full flex-wrap items-center gap-x-4 gap-y-2 rounded-lg p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-body font-semibold text-foreground">{order.id}</span>
          <span className="block text-body-sm text-foreground-muted">
            {formatDate(order.createdAt)} · {plural(itemCount, "item")}
          </span>
        </span>
        <OrderStatusBadge status={order.status} />
        <span className="text-body font-semibold tabular-nums text-foreground">{formatPrice(order.totalAmount)}</span>
        <ChevronDown className={cn("size-4 text-foreground-muted transition-transform", expanded && "rotate-180")} aria-hidden />
      </button>
      {expanded ? (
        <div id={panelId} className="animate-reveal border-t border-border p-4">
          <OrderDetails order={order} />
        </div>
      ) : null}
    </li>
  );
}
