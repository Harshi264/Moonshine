import { Badge } from "@/components/ui/badge";

export const LOW_STOCK_LIMIT = 5;

export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge variant="danger" dot>Out of stock</Badge>;
  if (stock <= LOW_STOCK_LIMIT) return <Badge variant="warning" dot>{stock} left</Badge>;
  return <Badge variant="default">{stock} in stock</Badge>;
}
