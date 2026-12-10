"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Img } from "@/components/ui/image";
import { TBody, TD, TR } from "@/components/ui/table";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import { errorMessage } from "@/lib/api/errors";
import { categoryLabel, plural } from "@/lib/format";
import type { AdminProduct, StockInput as StockUpdate } from "@/types/api";
import { StockBadge } from "./StockBadge";
import { isStockValue, StockInput } from "./StockInput";

interface InventoryProductRowsProps {
  product: AdminProduct;
  onSaved: (product: AdminProduct) => void;
}

export function InventoryProductRows({ product, onSaved }: InventoryProductRowsProps) {
  const { showToast } = useToast();
  const [stock, setStock] = useState(String(product.stock));
  const [variantStock, setVariantStock] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.variants.map((variant) => [variant.id, String(variant.stock)])),
  );
  const [saving, setSaving] = useState(false);

  const hasVariants = product.variants.length > 0;
  const changedVariants = product.variants.filter((variant) => variantStock[variant.id] !== String(variant.stock));
  const dirty = hasVariants ? changedVariants.length > 0 : stock !== String(product.stock);
  const valid = hasVariants ? changedVariants.every((variant) => isStockValue(variantStock[variant.id])) : isStockValue(stock);

  const save = async () => {
    if (!dirty || !valid || saving) return;
    setSaving(true);
    const update: StockUpdate = hasVariants
      ? { variants: changedVariants.map((variant) => ({ id: variant.id, stock: Number(variantStock[variant.id]) })) }
      : { stock: Number(stock) };
    try {
      const updated = await adminApi.products.setStock(product.id, update);
      showToast(`Stock for ${updated.name} is now ${updated.stock}.`, "success");
      onSaved(updated);
    } catch (error) {
      showToast(errorMessage(error, `Couldn't update stock for ${product.name}.`), "error");
      setSaving(false);
    }
  };

  return (
    <TBody className="border-t border-border first:border-t-0">
      <TR>
        <TD>
          <div className="flex min-w-0 items-center gap-3">
            <Img src={product.images[0]} alt="" className="size-10 shrink-0 rounded-md border border-border" sizes="40px" />
            <div className="min-w-0">
              <p className="max-w-[280px] truncate font-semibold text-foreground">{product.name}</p>
              <p className="text-caption text-foreground-muted">
                {categoryLabel(product)}
                {hasVariants ? ` · ${plural(product.variants.length, "variant")}` : ""}
              </p>
            </div>
          </div>
        </TD>
        <TD>
          <StockBadge stock={product.stock} />
        </TD>
        <TD>
          {hasVariants ? (
            <span className="text-caption text-foreground-muted">Set per variant below</span>
          ) : (
            <StockInput label={`New stock for ${product.name}`} value={stock} onChange={setStock} onSubmit={() => void save()} disabled={saving} />
          )}
        </TD>
        <TD className="text-right">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void save()}
            disabled={!dirty || !valid}
            loading={saving}
            leadingIcon={<Save className="size-4" aria-hidden />}
            aria-label={`Save stock for ${product.name}`}
          >
            Save
          </Button>
        </TD>
      </TR>
      {product.variants.map((variant) => (
        <TR key={variant.id} className="bg-surface-subtle/40">
          <TD className="pl-16">
            <p className="text-body-sm font-medium text-foreground">{variant.name}</p>
            {variant.sku ? <p className="font-mono text-caption text-foreground-muted">{variant.sku}</p> : null}
          </TD>
          <TD>
            <StockBadge stock={variant.stock} />
          </TD>
          <TD>
            <StockInput
              label={`New stock for ${product.name}, ${variant.name}`}
              value={variantStock[variant.id]}
              onChange={(value) => setVariantStock((current) => ({ ...current, [variant.id]: value }))}
              onSubmit={() => void save()}
              disabled={saving}
            />
          </TD>
          <TD />
        </TR>
      ))}
    </TBody>
  );
}
