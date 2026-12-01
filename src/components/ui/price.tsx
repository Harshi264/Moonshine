import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

interface PriceProps {
  price: number;
  salePrice?: number | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "text-body", md: "text-h3", lg: "text-h1" };

export function Price({ price, salePrice, size = "md", className }: PriceProps) {
  const onSale = salePrice !== null && salePrice !== undefined && salePrice < price;
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("font-semibold text-foreground", sizes[size])}>{formatPrice(onSale ? salePrice : price)}</span>
      {onSale ? <span className="text-body-sm text-foreground-subtle line-through">{formatPrice(price)}</span> : null}
    </span>
  );
}
