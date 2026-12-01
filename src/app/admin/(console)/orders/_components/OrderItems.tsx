import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Img } from "@/components/ui/image";
import { formatPrice, titleCase } from "@/lib/format";
import type { AdminOrder, OrderItem } from "@/types/api";
import { DetailSection } from "./DetailSection";
import { PAYMENT_METHOD_LABELS } from "./orderOptions";

function Customization({ details }: { details: Record<string, string> }) {
  const entries = Object.entries(details).filter(([, value]) => value.trim() !== "");
  if (entries.length === 0) return null;
  return (
    <dl className="mt-2 space-y-0.5 rounded-md bg-surface-subtle px-3 py-2 text-body-sm">
      {entries.map(([field, value]) => (
        <div key={field} className="flex flex-wrap gap-x-2">
          <dt className="text-foreground-muted">{titleCase(field)}:</dt>
          <dd className="whitespace-pre-wrap text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ItemRow({ item }: { item: OrderItem }) {
  return (
    <li className="flex gap-3 py-3 first:pt-0 last:pb-0">
      <Img src={item.productImage} alt="" className="size-14 shrink-0 rounded-md" sizes="56px" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-medium text-foreground">{item.productName}</p>
            {item.variantName ? <p className="text-body-sm text-foreground-muted">{item.variantName}</p> : null}
          </div>
          <p className="font-semibold tabular-nums text-foreground">{formatPrice(item.lineTotal)}</p>
        </div>
        <p className="text-body-sm text-foreground-muted tabular-nums">
          {item.quantity} × {formatPrice(item.price)}
          {item.listPrice > item.price ? <span className="ml-2 line-through">{formatPrice(item.listPrice)}</span> : null}
        </p>
        <Customization details={item.customizationDetails} />
      </div>
    </li>
  );
}

function TotalRow({ label, value, strong = false }: { label: ReactNode; value: string; strong?: boolean }) {
  return (
    <div className={strong ? "flex justify-between border-t border-border pt-2 font-semibold text-foreground" : "flex justify-between text-foreground-muted"}>
      <dt className="flex items-center gap-2">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

export function OrderItems({ order }: { order: AdminOrder }) {
  return (
    <DetailSection title="Items">
      <ul className="divide-y divide-border">
        {order.items.map((item, index) => (
          <ItemRow key={`${item.productId ?? item.productName}-${item.variantId ?? index}`} item={item} />
        ))}
      </ul>
      <dl className="space-y-1.5 rounded-md border border-border p-4 text-body">
        <TotalRow label="Subtotal" value={formatPrice(order.subtotal)} />
        {order.discountTotal > 0 ? (
          <TotalRow
            label={
              <>
                Discount
                {order.couponCode ? <Badge variant="brand">{order.couponCode}</Badge> : null}
              </>
            }
            value={`−${formatPrice(order.discountTotal)}`}
          />
        ) : null}
        <TotalRow label="Shipping" value={order.shippingFee > 0 ? formatPrice(order.shippingFee) : "Free"} />
        <TotalRow label={`Total · ${PAYMENT_METHOD_LABELS[order.paymentMethod]}`} value={formatPrice(order.totalAmount)} strong />
      </dl>
    </DetailSection>
  );
}
