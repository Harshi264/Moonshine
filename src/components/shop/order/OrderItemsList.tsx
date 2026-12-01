import { Img } from "@/components/ui/image";
import { formatPrice } from "@/lib/format";
import type { OrderItem } from "@/types/api";
import { CustomizationSummary } from "@/components/shop/order/CustomizationSummary";

export function OrderItemsList({ items }: { items: OrderItem[] }) {
  return (
    <ul className="divide-y divide-border">
      {items.map((item, index) => (
        <li key={`${item.productId ?? "removed"}-${item.variantId ?? "base"}-${index}`} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
          <Img src={item.productImage} alt={item.productName} className="size-14 shrink-0 rounded-md border border-border" sizes="56px" />
          <div className="min-w-0 flex-1">
            <p className="text-body font-medium text-foreground">{item.productName}</p>
            <p className="text-body-sm text-foreground-muted">
              {item.variantName ? `${item.variantName} · ` : ""}
              {item.quantity} x {formatPrice(item.price)}
            </p>
            <CustomizationSummary values={item.customizationDetails} />
          </div>
          <p className="text-body font-semibold tabular-nums text-foreground">{formatPrice(item.lineTotal)}</p>
        </li>
      ))}
    </ul>
  );
}
