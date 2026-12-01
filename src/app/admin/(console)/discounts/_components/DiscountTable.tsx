"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DiscountStateBadge } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { Discount } from "@/types/api";

interface DiscountTableProps {
  discounts: Discount[];
  targetLabel: (discount: Discount) => string;
  onEdit: (discount: Discount) => void;
  onDelete: (discount: Discount) => void;
}

function Redemptions({ discount }: { discount: Discount }) {
  if (discount.kind === "automatic") return <span className="text-foreground-subtle">—</span>;
  return (
    <div>
      <span className="tabular-nums">
        {discount.redemptionCount}
        {discount.maxRedemptions ? ` / ${discount.maxRedemptions}` : ""}
      </span>
      {discount.minOrderAmount ? <p className="text-caption text-foreground-muted">Min {formatPrice(discount.minOrderAmount)}</p> : null}
    </div>
  );
}

export function DiscountTable({ discounts, targetLabel, onEdit, onDelete }: DiscountTableProps) {
  return (
    <Table className="min-w-[900px]">
      <THead>
        <tr>
          <TH>Discount</TH>
          <TH>Kind</TH>
          <TH>State</TH>
          <TH className="text-right">Off</TH>
          <TH>Applies to</TH>
          <TH>Dates</TH>
          <TH>Used</TH>
          <TH className="text-right">Actions</TH>
        </tr>
      </THead>
      <TBody>
        {discounts.map((discount) => (
          <TR key={discount.id}>
            <TD>
              <p className="font-semibold text-foreground">{discount.title}</p>
              {discount.code ? <p className="font-mono text-caption text-foreground-muted">{discount.code}</p> : null}
            </TD>
            <TD>{discount.kind === "coupon" ? <Badge variant="info">Coupon</Badge> : <Badge variant="brand">Automatic</Badge>}</TD>
            <TD>
              <DiscountStateBadge state={discount.state} />
            </TD>
            <TD className="text-right font-semibold tabular-nums">{discount.discountPercent}%</TD>
            <TD className="max-w-[200px] truncate text-foreground-muted">{targetLabel(discount)}</TD>
            <TD className="whitespace-nowrap text-body-sm text-foreground-muted">
              {formatDate(discount.startDate)} – {discount.endDate ? formatDate(discount.endDate) : "No end"}
            </TD>
            <TD>
              <Redemptions discount={discount} />
            </TD>
            <TD>
              <div className="flex justify-end gap-1">
                <Button variant="ghost" size="sm" onClick={() => onEdit(discount)} leadingIcon={<Pencil className="size-4" aria-hidden />} aria-label={`Edit ${discount.title}`}>
                  Edit
                </Button>
                <Button
                  variant="danger-ghost"
                  size="sm"
                  onClick={() => onDelete(discount)}
                  leadingIcon={<Trash2 className="size-4" aria-hidden />}
                  aria-label={`Delete ${discount.title}`}
                >
                  Delete
                </Button>
              </div>
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
