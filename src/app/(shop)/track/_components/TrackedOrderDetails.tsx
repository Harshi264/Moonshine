"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClasses } from "@/components/ui/button-styles";
import { Card, SectionCard } from "@/components/ui/card";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/status-badge";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { formatDateTime, whatsappLink } from "@/lib/format";
import type { TrackedOrder } from "@/types/api";
import { PriceBreakdown } from "@/components/shop/order/PriceBreakdown";
import { OrderItemsList } from "@/components/shop/order/OrderItemsList";
import { OrderProgress } from "@/components/shop/order/OrderLifecycle";
import { paymentMethodLabel } from "@/components/shop/order/paymentMethodLabel";
import { StatusHistory } from "@/components/shop/order/StatusHistory";

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-foreground-muted">{icon}</span>
      <div className="min-w-0">
        <dt className="text-caption text-foreground-muted">{label}</dt>
        <dd className="break-words text-body text-foreground">{children}</dd>
      </div>
    </div>
  );
}

export function TrackedOrderDetails({ order }: { order: TrackedOrder }) {
  const settings = useStoreSettings();

  return (
    <div className="animate-fade-up space-y-6">
      <Card className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-caption text-foreground-muted">Order</p>
          <h2 className="font-mono text-h3 text-foreground">{order.id}</h2>
          <p className="text-body-sm text-foreground-muted">Placed {formatDateTime(order.createdAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </Card>

      <SectionCard title="Order progress" description={`Last updated ${formatDateTime(order.updatedAt)}`}>
        <div className="space-y-6">
          <OrderProgress status={order.status} history={order.statusHistory} />
          <StatusHistory history={order.statusHistory} />
        </div>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <SectionCard title="Items">
          <OrderItemsList items={order.items} />
          <PriceBreakdown
            subtotal={order.subtotal}
            discount={order.discountTotal}
            discountLabel="Discount"
            shipping={order.shippingFee}
            total={order.totalAmount}
            className="border-t border-border pt-4"
          />
        </SectionCard>

        <SectionCard title="Delivery and payment">
          <dl className="space-y-4">
            <DetailRow icon={<MapPin className="size-4" aria-hidden />} label="Shipping to">
              {order.customerName}, {order.city}, {order.state} {order.pincode}
            </DetailRow>
            <DetailRow icon={<Phone className="size-4" aria-hidden />} label="Phone">
              {order.maskedPhone}
            </DetailRow>
            <DetailRow icon={<Mail className="size-4" aria-hidden />} label="Email">
              {order.maskedEmail}
            </DetailRow>
            <DetailRow icon={<MessageCircle className="size-4" aria-hidden />} label="Preferred contact">
              {order.preferredContact}
            </DetailRow>
          </dl>
          <div className="space-y-2 border-t border-border pt-4">
            <p className="text-caption text-foreground-muted">Payment</p>
            <div className="flex flex-wrap items-center gap-2">
              <PaymentStatusBadge status={order.paymentStatus} />
              <span className="text-body-sm text-foreground">{paymentMethodLabel(order.paymentMethod)}</span>
            </div>
          </div>
        </SectionCard>
      </div>

      <Card className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-body text-foreground-muted">Questions about delivery timing or custom changes?</p>
        <a
          href={whatsappLink(settings.whatsapp, `Hi! I have a question about my order ${order.id}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("secondary")}
        >
          <MessageCircle className="size-4" aria-hidden />
          Ask on WhatsApp
        </a>
      </Card>
    </div>
  );
}
