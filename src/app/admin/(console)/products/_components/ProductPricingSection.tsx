"use client";

import { Banner } from "@/components/ui/banner";
import { Input } from "@/components/ui/input";
import { Price } from "@/components/ui/price";
import { formatPrice } from "@/lib/format";
import type { AdminProduct } from "@/types/api";
import { FormSection } from "@/components/admin/FormSection";
import type { FormErrors } from "@/lib/form-rules";
import type { ProductFormValues, UpdateField } from "./productForm";

interface ProductPricingSectionProps {
  values: ProductFormValues;
  errors: FormErrors;
  onChange: UpdateField;
  product?: AdminProduct;
}

function AutomaticDiscountNotice({ product }: { product: AdminProduct }) {
  if (product.salePrice === null || product.salePrice === product.manualSalePrice) return null;
  const manual = product.manualSalePrice === null ? "" : ` Your own sale price is ${formatPrice(product.manualSalePrice)}.`;
  return (
    <Banner
      tone="info"
      title={`An automatic sale is lowering the price to ${formatPrice(product.salePrice)}`}
      description={`That's ${product.discountPercent}% off the list price.${manual} Customers always pay the lower of the two.`}
    />
  );
}

export function ProductPricingSection({ values, errors, onChange, product }: ProductPricingSectionProps) {
  return (
    <FormSection
      id="pricing"
      title="Pricing"
      description="Amounts are in rupees."
      actions={
        product ? (
          <div className="text-right">
            <p className="text-caption text-foreground-muted">Shown in the shop</p>
            <Price price={product.price} salePrice={product.salePrice} size="sm" />
          </div>
        ) : undefined
      }
    >
      {product ? <AutomaticDiscountNotice product={product} /> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Price"
          type="number"
          inputMode="decimal"
          min={1}
          step="0.01"
          value={values.price}
          onChange={(event) => onChange("price", event.target.value)}
          leadingIcon={<span className="text-body-sm">₹</span>}
          error={errors.price}
        />
        <Input
          label="Sale price (optional)"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          value={values.salePrice}
          onChange={(event) => onChange("salePrice", event.target.value)}
          leadingIcon={<span className="text-body-sm">₹</span>}
          error={errors.salePrice}
          hint="Must be lower than the price. Automatic sales from Discounts can lower the shown price further."
        />
      </div>
    </FormSection>
  );
}
