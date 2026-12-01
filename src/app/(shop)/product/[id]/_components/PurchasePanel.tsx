"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { ProductDetail, Variant } from "@/types/api";
import { toCartCustomization, validateCustomization, type CustomizationErrors, type CustomizationValues } from "./customization";
import { ColourPicker } from "./ColourPicker";
import { CustomizationForm } from "./CustomizationForm";
import { PriceBlock } from "./PriceBlock";
import { ProductSummary } from "./ProductSummary";
import { PurchaseActions } from "./PurchaseActions";
import { PurchaseAssurances } from "./PurchaseAssurances";
import { VariantPicker } from "./VariantPicker";

const MAX_LINE_QUANTITY = 50;
const COLOUR_KEY = "Colour";

function defaultVariantId(variants: Variant[]): string | null {
  return (variants.find((variant) => variant.stock > 0) ?? variants[0])?.id ?? null;
}

export function PurchasePanel({ detail }: { detail: ProductDetail }) {
  const { product, ratingSummary } = detail;
  const { addItem, lines } = useCart();
  const { showToast } = useToast();
  const router = useRouter();
  const [variantId, setVariantId] = useState(() => defaultVariantId(product.variants));
  const [requestedQuantity, setRequestedQuantity] = useState(1);
  const [values, setValues] = useState<CustomizationValues>({});
  const [colour, setColour] = useState(product.colorOptions[0] ?? "");
  const [errors, setErrors] = useState<CustomizationErrors>({});

  const variant = product.variants.find((option) => option.id === variantId) ?? null;
  const stock = variant ? variant.stock : product.stock;
  const inCart = lines
    .filter((line) => line.productId === product.id && line.variantId === (variant?.id ?? null))
    .reduce((sum, line) => sum + line.quantity, 0);
  const soldOut = product.status === "out_of_stock" || stock <= 0;
  const available = Math.max(0, stock - inCart);
  const maxQuantity = Math.max(1, Math.min(available, MAX_LINE_QUANTITY));
  const quantity = Math.min(requestedQuantity, maxQuantity);

  const changeValue = (fieldId: string, value: string) => {
    setValues((current) => ({ ...current, [fieldId]: value }));
    setErrors((current) => (current[fieldId] ? Object.fromEntries(Object.entries(current).filter(([key]) => key !== fieldId)) : current));
  };

  const addToCart = (): boolean => {
    const nextErrors = validateCustomization(product.customizationFields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast("Please complete the highlighted personalisation fields", "error");
      return false;
    }
    const customization = toCartCustomization(product.customizationFields, values);
    if (colour) customization[COLOUR_KEY] = colour;
    addItem(product, { variant, quantity, customization });
    showToast(`${product.name} added to your cart`, "success");
    setRequestedQuantity(1);
    return true;
  };

  const buyNow = () => {
    if (addToCart()) router.push("/checkout");
  };

  return (
    <div className="space-y-6">
      <ProductSummary product={product} ratingSummary={ratingSummary} />
      <PriceBlock
        price={variant ? variant.price : product.price}
        salePrice={variant ? variant.salePrice : product.salePrice}
        stock={stock}
        soldOut={soldOut}
      />
      {product.description ? <p className="whitespace-pre-line text-body text-foreground-muted">{product.description}</p> : null}
      {product.variants.length > 0 ? <VariantPicker variants={product.variants} selectedId={variantId} onSelect={setVariantId} /> : null}
      {product.colorOptions.length > 0 ? <ColourPicker options={product.colorOptions} selected={colour} onSelect={setColour} /> : null}
      {product.customizationFields.length > 0 ? (
        <CustomizationForm fields={product.customizationFields} values={values} errors={errors} onChange={changeValue} />
      ) : null}
      <PurchaseActions
        productId={product.id}
        productName={product.name}
        soldOut={soldOut}
        available={available}
        maxQuantity={maxQuantity}
        quantity={quantity}
        onQuantityChange={setRequestedQuantity}
        onAddToCart={addToCart}
        onBuyNow={buyNow}
      />
      <PurchaseAssurances productName={product.name} />
    </div>
  );
}
