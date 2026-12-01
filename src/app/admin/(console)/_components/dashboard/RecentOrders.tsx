import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionCard } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { OrderStatusBadge } from "@/components/ui/status-badge";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { AdminOrder } from "@/types/api";

export function RecentOrders({ orders }: { orders: AdminOrder[] }) {
  return (
    <SectionCard
      title="Recent orders"
      actions={
        <LinkButton href="/admin/orders" variant="ghost" size="sm">
          All orders
        </LinkButton>
      }
    >
      {orders.length === 0 ? (
        <p className="text-body text-foreground-muted">No orders yet. They show up here as soon as customers check out.</p>
      ) : (
        <ul className="-mx-2 divide-y divide-border">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/admin/orders?order=${encodeURIComponent(order.id)}`}
                className="spotlight flex items-center gap-3 rounded-md px-2 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2 text-body">
                    <span className="font-mono text-body-sm font-semibold text-foreground">{order.id}</span>
                    <span className="truncate text-foreground">{order.customerName}</span>
                  </p>
                  <p className="text-caption text-foreground-muted">{formatDateTime(order.createdAt)}</p>
                </div>
                <OrderStatusBadge status={order.status} />
                <span className="w-20 shrink-0 text-right font-semibold tabular-nums text-foreground">{formatPrice(order.totalAmount)}</span>
                <ChevronRight className="size-4 shrink-0 text-foreground-subtle" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
