import type { CartLine } from "@/context/CartContext";
import type { Quote, QuoteIssue, QuoteLine } from "@/types/api";

const customizationKey = (values: Record<string, string>): string =>
  JSON.stringify(Object.entries(values).sort(([a], [b]) => a.localeCompare(b)));

export function findQuoteLine(quote: Quote, line: CartLine): QuoteLine | undefined {
  const sameItem = quote.lines.filter((q) => q.productId === line.productId && q.variantId === line.variantId);
  return sameItem.find((q) => customizationKey(q.customization) === customizationKey(line.customization)) ?? sameItem[0];
}

export function issuesForLine(quote: Quote, line: CartLine): QuoteIssue[] {
  return quote.issues.filter((issue) => issue.productId === line.productId && (!issue.variantId || issue.variantId === line.variantId));
}

export function saleSavings(quote: Quote): number {
  return quote.lines.reduce((sum, q) => sum + Math.max(0, q.listPrice - q.unitPrice) * q.quantity, 0);
}
