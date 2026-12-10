"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Img } from "@/components/ui/image";
import { LinkButton } from "@/components/ui/link-button";
import { Price } from "@/components/ui/price";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { categoryLabel, plural } from "@/lib/format";
import type { AdminProduct } from "@/types/api";

const LOW_STOCK = 5;

interface ProductTableProps {
  products: AdminProduct[];
  canEdit: boolean;
  busy: boolean;
  onDelete: (product: AdminProduct) => void;
}

function ProductFlags({ product }: { product: AdminProduct }) {
  const flags = [
    product.isFeatured && { label: "Featured", variant: "brand" as const },
    product.isBestseller && { label: "Bestseller", variant: "info" as const },
    product.isNewArrival && { label: "New", variant: "success" as const },
  ].filter((flag) => flag !== false);
  if (!flags.length) return <span className="text-foreground-subtle">—</span>;
  return (
    <div className="flex flex-wrap gap-1">
      {flags.map((flag) => (
        <Badge key={flag.label} variant={flag.variant}>
          {flag.label}
        </Badge>
      ))}
    </div>
  );
}

function StockCell({ product }: { product: AdminProduct }) {
  return (
    <div>
      <span
        className={cn(
          "font-semibold tabular-nums",
          product.stock === 0 ? "text-danger" : product.stock <= LOW_STOCK ? "text-warning" : "text-foreground",
        )}
      >
        {product.stock}
      </span>
      {product.variants.length ? <p className="text-caption text-foreground-muted">{plural(product.variants.length, "variant")}</p> : null}
    </div>
  );
}

export function ProductTable({ products, canEdit, busy, onDelete }: ProductTableProps) {
  return (
    <div aria-busy={busy} className={cn("transition-opacity", busy && "opacity-60")}>
      <Table className="min-w-[860px]">
        <THead>
          <tr>
            <TH>Product</TH>
            <TH>Category</TH>
            <TH>Price</TH>
            <TH>Stock</TH>
            <TH>Status</TH>
            <TH>Flags</TH>
            {canEdit ? <TH className="text-right">Actions</TH> : null}
          </tr>
        </THead>
        <TBody>
          {products.map((product) => (
            <TR key={product.id}>
              <TD>
                <div className="flex min-w-0 items-center gap-3">
                  <Img src={product.images[0]} alt="" className="size-12 shrink-0 rounded-md border border-border" sizes="48px" />
                  <div className="min-w-0">
                    <p className="max-w-[260px] truncate font-semibold text-foreground">{product.name}</p>
                    <p className="max-w-[260px] truncate text-caption font-normal text-foreground-muted">{product.slug}</p>
                  </div>
                </div>
              </TD>
              <TD className="text-foreground-muted">{categoryLabel(product)}</TD>
              <TD>
                <Price price={product.price} salePrice={product.salePrice} size="sm" />
              </TD>
              <TD>
                <StockCell product={product} />
              </TD>
              <TD>
                <ProductStatusBadge status={product.status} />
              </TD>
              <TD>
                <ProductFlags product={product} />
              </TD>
              {canEdit ? (
                <TD>
                  <div className="flex justify-end gap-1">
                    <LinkButton
                      href={`/admin/products/${product.id}`}
                      variant="ghost"
                      size="sm"
                      leadingIcon={<Pencil className="size-4" aria-hidden />}
                      aria-label={`Edit ${product.name}`}
                    >
                      Edit
                    </LinkButton>
                    <Button
                      variant="danger-ghost"
                      size="sm"
                      onClick={() => onDelete(product)}
                      leadingIcon={<Trash2 className="size-4" aria-hidden />}
                      aria-label={`Delete ${product.name}`}
                    >
                      Delete
                    </Button>
                  </div>
                </TD>
              ) : null}
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
