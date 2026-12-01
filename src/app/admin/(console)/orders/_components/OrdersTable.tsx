"use client";

import { OrderStatusBadge, PaymentStatusBadge } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDateTime, formatPrice, plural } from "@/lib/format";
import type { AdminOrder } from "@/types/api";

interface OrdersTableProps {
  orders: AdminOrder[];
  onOpen: (orderId: string) => void;
}

export function OrdersTable({ orders, onOpen }: OrdersTableProps) {
  return (
    <Table>
      <THead>
        <tr>
          <TH scope="col">Order</TH>
          <TH scope="col">Customer</TH>
          <TH scope="col">Items</TH>
          <TH scope="col" className="text-right">
            Total
          </TH>
          <TH scope="col">Status</TH>
          <TH scope="col">Payment</TH>
        </tr>
      </THead>
      <TBody>
        {orders.map((order) => (
          <TR key={order.id} onClick={() => onOpen(order.id)} className="cursor-pointer">
            <TD>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpen(order.id);
                }}
                className="rounded-sm font-mono text-body-sm font-semibold text-foreground hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                {order.id}
              </button>
              <p className="text-caption font-normal text-foreground-muted">{formatDateTime(order.createdAt)}</p>
            </TD>
            <TD>
              <p className="font-medium">{order.customerName}</p>
              <p className="text-caption text-foreground-muted">{order.phone}</p>
            </TD>
            <TD className="whitespace-nowrap text-foreground-muted">{plural(order.items.reduce((sum, item) => sum + item.quantity, 0), "item")}</TD>
            <TD className="text-right font-semibold tabular-nums">{formatPrice(order.totalAmount)}</TD>
            <TD>
              <OrderStatusBadge status={order.status} />
            </TD>
            <TD>
              <PaymentStatusBadge status={order.paymentStatus} />
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
