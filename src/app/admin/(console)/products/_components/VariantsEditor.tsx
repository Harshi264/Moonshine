"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FormErrors } from "@/lib/form-rules";
import type { VariantRow } from "./productForm";

interface VariantsEditorProps {
  variants: VariantRow[];
  errors: FormErrors;
  onChange: (variants: VariantRow[]) => void;
}

interface VariantFieldsProps {
  variant: VariantRow;
  index: number;
  errors: FormErrors;
  onChange: (variant: VariantRow) => void;
  onRemove: () => void;
}

function VariantFields({ variant, index, errors, onChange, onRemove }: VariantFieldsProps) {
  const path = `variants.${index}`;
  const set = (key: keyof Omit<VariantRow, "key" | "id">, value: string) => onChange({ ...variant, [key]: value });
  const title = variant.name.trim() || `Variant ${index + 1}`;

  return (
    <li className="rounded-md border border-border bg-surface-subtle/50 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="truncate text-body-sm font-semibold text-foreground">{title}</p>
        <Button variant="danger-ghost" size="sm" onClick={onRemove} leadingIcon={<Trash2 className="size-4" aria-hidden />} aria-label={`Remove ${title}`}>
          Remove
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_minmax(0,1.3fr)]">
        <Input label="Name" value={variant.name} onChange={(event) => set("name", event.target.value)} maxLength={100} placeholder="200g jar" error={errors[`${path}.name`]} />
        <Input
          label="Price"
          type="number"
          inputMode="decimal"
          min={1}
          step="0.01"
          value={variant.price}
          onChange={(event) => set("price", event.target.value)}
          error={errors[`${path}.price`]}
        />
        <Input
          label="Sale price"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          value={variant.salePrice}
          onChange={(event) => set("salePrice", event.target.value)}
          error={errors[`${path}.salePrice`]}
        />
        <Input
          label="Stock"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          value={variant.stock}
          onChange={(event) => set("stock", event.target.value)}
          error={errors[`${path}.stock`]}
        />
        <Input label="SKU (optional)" value={variant.sku} onChange={(event) => set("sku", event.target.value)} maxLength={60} error={errors[`${path}.sku`]} />
      </div>
    </li>
  );
}

export function VariantsEditor({ variants, errors, onChange }: VariantsEditorProps) {
  return (
    <ul className="space-y-3" aria-label="Variants">
      {variants.map((variant, index) => (
        <VariantFields
          key={variant.key}
          variant={variant}
          index={index}
          errors={errors}
          onChange={(next) => onChange(variants.map((row) => (row.key === variant.key ? next : row)))}
          onRemove={() => onChange(variants.filter((row) => row.key !== variant.key))}
        />
      ))}
    </ul>
  );
}
