import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { formatPrice } from "@/lib/format";

interface PriceBlockProps {
  price: number;
  salePrice: number | null;
  stock: number;
  soldOut: boolean;
}

const LOW_STOCK = 5;

function StockBadge({ stock, soldOut }: { stock: number; soldOut: boolean }) {
  if (soldOut) return <Badge variant="muted" size="md" shape="pill">Sold out</Badge>;
  if (stock <= LOW_STOCK) {
    return (
      <Badge variant="warning" size="md" shape="pill" dot>
        Only {stock} left
      </Badge>
    );
  }
  return (
    <Badge variant="success" size="md" shape="pill" dot>
      In stock
    </Badge>
  );
}

export function PriceBlock({ price, salePrice, stock, soldOut }: PriceBlockProps) {
  const saving = salePrice !== null && salePrice < price ? price - salePrice : 0;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface-tint p-4">
      <div className="space-y-1">
        <Price price={price} salePrice={salePrice} size="lg" />
        {saving > 0 ? <p className="text-caption text-mint-fg dark:text-mint">You save {formatPrice(saving)}</p> : null}
      </div>
      <StockBadge stock={stock} soldOut={soldOut} />
    </div>
  );
}
