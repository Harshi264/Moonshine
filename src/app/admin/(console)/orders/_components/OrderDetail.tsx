"use client";

import { RequireRole } from "@/components/admin/AdminGuard";
import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/status-badge";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { AdminOrderDetail } from "@/types/api";
import { DeleteOrderButton } from "./DeleteOrderButton";
import { DetailSection } from "./DetailSection";
import { OrderCustomer } from "./OrderCustomer";
import { OrderInternalNotes } from "./OrderInternalNotes";
import { OrderItems } from "./OrderItems";
import { OrderPayments } from "./OrderPayments";
import { OrderStatusForm } from "./OrderStatusForm";
import { OrderTimeline } from "./OrderTimeline";

interface OrderDetailProps {
  orderId: string;
  onClose: () => void;
  onChanged: () => void;
}

function DetailSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading order">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

function OrderSummary({ order }: { order: AdminOrderDetail }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <OrderStatusBadge status={order.status} />
      <PaymentStatusBadge status={order.paymentStatus} />
      {order.stockReleased ? <Badge variant="muted">Stock released</Badge> : null}
      <span className="ml-auto font-display text-h3 tabular-nums text-foreground">{formatPrice(order.totalAmount)}</span>
    </div>
  );
}

export function OrderDetail({ orderId, onClose, onChanged }: OrderDetailProps) {
  const detail = useQuery(`admin-order:${orderId}`, () => adminApi.orders.get(orderId));
  const order = detail.data?.id.toUpperCase() === orderId.toUpperCase() ? detail.data : undefined;

  const refresh = () => {
    detail.reload();
    onChanged();
  };

  const removed = () => {
    onClose();
    onChanged();
  };

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      title={order ? `Order ${order.id}` : "Order details"}
      description={order ? `Placed ${formatDateTime(order.createdAt)}` : undefined}
    >
      {detail.error ? (
        <Banner tone="danger" title="We couldn't load this order" description={detail.error} className="mb-5">
          <Button variant="secondary" size="sm" onClick={detail.reload}>
            Try again
          </Button>
        </Banner>
      ) : null}
      {order ? (
        <div className="space-y-5">
          <OrderSummary order={order} />
          <OrderStatusForm key={`${order.id}-${order.status}`} order={order} onUpdated={refresh} />
          <OrderCustomer order={order} />
          <OrderItems order={order} />
          <OrderPayments order={order} />
          <OrderTimeline events={order.statusHistory} />
          <OrderInternalNotes key={order.id} order={order} onSaved={refresh} />
          <RequireRole roles={["OWNER"]}>
            <DetailSection title="Danger zone">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-body-sm text-foreground-muted">Only delete test or duplicate orders. Cancel real ones instead.</p>
                <DeleteOrderButton order={order} onDeleted={removed} />
              </div>
            </DetailSection>
          </RequireRole>
        </div>
      ) : detail.error ? null : (
        <DetailSkeleton />
      )}
    </Modal>
  );
}
