import { Badge } from "@/components/ui/badge";
import { PaymentStatusBadge } from "@/components/ui/status-badge";
import { formatDateTime, formatPrice, titleCase } from "@/lib/format";
import type { AdminOrder } from "@/types/api";
import { DetailSection } from "./DetailSection";

export function OrderPayments({ order }: { order: AdminOrder }) {
  return (
    <DetailSection title="Payments" action={<PaymentStatusBadge status={order.paymentStatus} />}>
      {order.payments.length === 0 ? (
        <p className="text-body text-foreground-muted">
          {order.paymentMethod === "PAY_LATER" ? "Pay later order. Collect payment when you confirm it with the customer." : "No payment attempts yet."}
        </p>
      ) : (
        <ul className="space-y-2">
          {order.payments.map((payment) => (
            <li key={payment.id} className="flex flex-wrap items-start justify-between gap-3 rounded-md border border-border p-3">
              <div className="min-w-0 space-y-0.5">
                <p className="flex flex-wrap items-center gap-2 font-medium text-foreground">
                  {titleCase(payment.provider)}
                  {payment.simulated ? <Badge variant="muted">Test mode</Badge> : null}
                </p>
                <p className="break-all font-mono text-caption text-foreground-muted">{payment.providerPaymentId ?? payment.providerOrderId}</p>
                <p className="text-caption text-foreground-muted">{formatDateTime(payment.createdAt)}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="font-semibold tabular-nums text-foreground">{formatPrice(payment.amount)}</span>
                <PaymentStatusBadge status={payment.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
      {order.expiresAt && order.paymentStatus === "PENDING" ? (
        <p className="text-body-sm text-foreground-muted">Payment window closes {formatDateTime(order.expiresAt)}. Unpaid orders are cancelled after that.</p>
      ) : null}
    </DetailSection>
  );
}
