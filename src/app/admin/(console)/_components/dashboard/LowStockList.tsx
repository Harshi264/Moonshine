import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { LinkButton } from "@/components/ui/link-button";
import type { AdminProduct } from "@/types/api";

export function LowStockList({ products }: { products: AdminProduct[] }) {
  return (
    <SectionCard
      title="Low stock"
      description="Five or fewer left"
      actions={
        <LinkButton href="/admin/inventory" variant="ghost" size="sm">
          Inventory
        </LinkButton>
      }
    >
      {products.length === 0 ? (
        <p className="flex items-center gap-2 text-body text-foreground-muted">
          <CheckCircle2 className="size-4 text-mint-fg dark:text-mint" aria-hidden />
          Every product has healthy stock.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {products.map((product) => (
            <li key={product.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <Img src={product.images[0]} alt="" className="size-10 shrink-0 rounded-md" sizes="40px" />
              <span className="min-w-0 flex-1 truncate text-body font-medium text-foreground">{product.name}</span>
              <Badge variant={product.stock === 0 ? "danger" : "warning"}>{product.stock === 0 ? "Out of stock" : `${product.stock} left`}</Badge>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
