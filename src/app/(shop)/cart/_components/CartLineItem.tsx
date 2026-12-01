"use client";

import Link from "next/link";
import { AlertCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import type { CartLine } from "@/context/CartContext";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { QuoteIssue, QuoteLine } from "@/types/api";
import { CustomizationSummary } from "@/components/shop/order/CustomizationSummary";

const MAX_PER_LINE = 50;

interface CartLineItemProps {
  line: CartLine;
  quoteLine: QuoteLine | undefined;
  issues: QuoteIssue[];
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartLineItem({ line, quoteLine, issues, onQuantityChange, onRemove }: CartLineItemProps) {
  const unitPrice = quoteLine?.unitPrice ?? line.unitPrice;
  const listPrice = quoteLine?.listPrice ?? line.listPrice;
  const maxQuantity = Math.max(1, Math.min(MAX_PER_LINE, quoteLine?.available ?? MAX_PER_LINE));
  const productHref = `/product/${line.slug}`;

  return (
    <li>
      <Card padding="sm" className={cn("flex gap-4", issues.length > 0 && "border-danger")}>
        <Link href={productHref} className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
          <Img src={line.image} alt={line.name} className="size-20 rounded-md border border-border sm:size-24" sizes="96px" />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 space-y-0.5">
              <Link
                href={productHref}
                className="line-clamp-2 rounded text-body font-medium text-foreground transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                {line.name}
              </Link>
              {line.variantName ? <p className="text-body-sm text-foreground-muted">Option: {line.variantName}</p> : null}
              <CustomizationSummary values={line.customization} />
            </div>
            <Button variant="ghost" size="sm" onClick={onRemove} aria-label={`Remove ${line.name}`} className="-mr-1 shrink-0 px-2">
              <Trash2 className="size-4" aria-hidden />
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <QuantityStepper size="sm" value={line.quantity} onChange={onQuantityChange} min={1} max={maxQuantity} label={`Quantity of ${line.name}`} />
            <div className="text-right">
              <p className="text-body font-semibold tabular-nums text-foreground">{formatPrice(unitPrice * line.quantity)}</p>
              <p className="text-caption text-foreground-muted">
                {formatPrice(unitPrice)} each
                {listPrice > unitPrice ? <span className="ml-1.5 text-foreground-subtle line-through">{formatPrice(listPrice)}</span> : null}
              </p>
            </div>
          </div>
          {issues.map((issue) => (
            <p key={`${issue.code}-${issue.message}`} className="flex items-start gap-1.5 text-body-sm font-medium text-danger">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
              {issue.message}
            </p>
          ))}
        </div>
      </Card>
    </li>
  );
}
