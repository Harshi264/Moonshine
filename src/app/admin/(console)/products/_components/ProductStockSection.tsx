"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { plural } from "@/lib/format";
import { FormSection } from "@/components/admin/FormSection";
import type { FormErrors } from "@/lib/form-rules";
import { emptyVariant, MAX_VARIANTS, totalVariantStock, type ProductFormValues, type UpdateField } from "./productForm";
import { VariantsEditor } from "./VariantsEditor";

interface ProductStockSectionProps {
  values: ProductFormValues;
  errors: FormErrors;
  onChange: UpdateField;
}

export function ProductStockSection({ values, errors, onChange }: ProductStockSectionProps) {
  const hasVariants = values.variants.length > 0;
  const canAdd = values.variants.length < MAX_VARIANTS;

  return (
    <FormSection
      id="stock"
      title="Stock and variants"
      description="Add variants for sizes or scents that have their own price and stock. Products go out of stock automatically at 0."
      actions={
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onChange("variants", [...values.variants, emptyVariant()])}
          disabled={!canAdd}
          leadingIcon={<Plus className="size-4" aria-hidden />}
        >
          Add variant
        </Button>
      }
    >
      {hasVariants ? (
        <>
          <VariantsEditor variants={values.variants} errors={errors} onChange={(variants) => onChange("variants", variants)} />
          <p className="text-body-sm text-foreground-muted" aria-live="polite">
            Product stock is the sum of its variants:{" "}
            <span className="font-semibold text-foreground tabular-nums">{plural(totalVariantStock(values.variants), "unit")}</span>
            {canAdd ? null : ` · Limit of ${MAX_VARIANTS} variants reached`}
          </p>
        </>
      ) : (
        <div className="max-w-xs">
          <Input
            label="Stock"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={values.stock}
            onChange={(event) => onChange("stock", event.target.value)}
            error={errors.stock}
            hint="Units ready to sell."
          />
        </div>
      )}
    </FormSection>
  );
}
