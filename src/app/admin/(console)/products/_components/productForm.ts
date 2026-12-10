import type { AdminProduct, CustomizationField, CustomizationType, ProductInput, VariantInput } from "@/types/api";
import { checkMaxLength, checkSlug, isAmount, isWholeNumber, type FormErrors } from "@/lib/form-rules";

export const MAX_IMAGES = 8;
export const MAX_VARIANTS = 30;
export const MAX_TAGS = 20;
export const MAX_COLOURS = 20;
export const MAX_CUSTOM_FIELDS = 10;
export const MAX_FIELD_OPTIONS = 30;
const MAX_PRICE = 10_000_000;
const MAX_STOCK = 1_000_000;
const MAX_KEY_LENGTH = 40;

export type EditableStatus = "active" | "hidden";

export interface VariantRow {
  key: string;
  id?: string;
  name: string;
  price: string;
  salePrice: string;
  stock: string;
  sku: string;
}

export interface CustomizationRow {
  key: string;
  id: string | null;
  label: string;
  type: CustomizationType;
  options: string[];
  required: boolean;
  helpText: string;
  maxLength: string;
}

export interface ProductFormValues {
  name: string;
  slug: string;
  categories: string[];
  subcategory: string;
  description: string;
  price: string;
  salePrice: string;
  stock: string;
  variants: VariantRow[];
  images: string[];
  dimensions: string;
  weight: string;
  materials: string;
  fragranceInfo: string;
  careInstructions: string;
  shippingInfo: string;
  tags: string[];
  colorOptions: string[];
  customizationFields: CustomizationRow[];
  isFeatured: boolean;
  isBestseller: boolean;
  isNewArrival: boolean;
  status: EditableStatus;
}

export type UpdateField = <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => void;

export type DetailKey = "dimensions" | "weight" | "materials" | "fragranceInfo" | "careInstructions" | "shippingInfo";

export const DETAIL_FIELDS: { key: DetailKey; label: string; max: number; placeholder: string; multiline: boolean }[] = [
  { key: "dimensions", label: "Dimensions", max: 100, placeholder: "8cm x 10cm", multiline: false },
  { key: "weight", label: "Weight", max: 50, placeholder: "220g", multiline: false },
  { key: "materials", label: "Materials", max: 300, placeholder: "Soy wax, cotton wick, glass jar", multiline: false },
  { key: "fragranceInfo", label: "Fragrance", max: 300, placeholder: "Lavender, vanilla and a hint of cedar", multiline: false },
  { key: "careInstructions", label: "Care instructions", max: 1000, placeholder: "Trim the wick to 5mm before each burn.", multiline: true },
  { key: "shippingInfo", label: "Shipping information", max: 500, placeholder: "Ships within 2–3 business days.", multiline: true },
];

export const newRowKey = (): string => crypto.randomUUID();

const amountText = (value: number | null | undefined): string => (value === null || value === undefined ? "" : String(value));

export function emptyVariant(): VariantRow {
  return { key: newRowKey(), name: "", price: "", salePrice: "", stock: "0", sku: "" };
}

export function emptyCustomizationField(): CustomizationRow {
  return { key: newRowKey(), id: null, label: "", type: "text", options: [], required: false, helpText: "", maxLength: "" };
}

export function initialProductValues(product?: AdminProduct): ProductFormValues {
  return {
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    categories: product ? (product.categories?.length ? product.categories.map((c) => c.id) : [product.categoryId]) : [],
    subcategory: product?.subcategory ?? "",
    description: product?.description ?? "",
    price: amountText(product?.price),
    salePrice: amountText(product?.manualSalePrice),
    stock: String(product?.stock ?? 0),
    variants: (product?.variants ?? []).map((variant) => ({
      key: variant.id,
      id: variant.id,
      name: variant.name,
      price: String(variant.price),
      salePrice: amountText(variant.salePrice),
      stock: String(variant.stock),
      sku: variant.sku ?? "",
    })),
    images: product?.images ?? [],
    dimensions: product?.dimensions ?? "",
    weight: product?.weight ?? "",
    materials: product?.materials ?? "",
    fragranceInfo: product?.fragranceInfo ?? "",
    careInstructions: product?.careInstructions ?? "",
    shippingInfo: product?.shippingInfo ?? "",
    tags: product?.tags ?? [],
    colorOptions: product?.colorOptions ?? [],
    customizationFields: (product?.customizationFields ?? []).map((field, index) => ({
      key: `${field.id}-${index}`,
      id: field.id,
      label: field.label,
      type: field.type,
      options: field.options ?? [],
      required: field.required,
      helpText: field.helpText ?? "",
      maxLength: amountText(field.maxLength),
    })),
    isFeatured: product?.isFeatured ?? false,
    isBestseller: product?.isBestseller ?? false,
    isNewArrival: product?.isNewArrival ?? false,
    status: product?.status === "hidden" ? "hidden" : "active",
  };
}

export const totalVariantStock = (variants: VariantRow[]): number =>
  variants.reduce((sum, variant) => sum + (isWholeNumber(variant.stock) ? Number(variant.stock) : 0), 0);

export const usesMaxLength = (type: CustomizationType): boolean => type === "text" || type === "textarea";

function keyFromLabel(label: string): string {
  const base = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_KEY_LENGTH)
    .replace(/-+$/, "");
  return base || "field";
}

function uniqueKey(base: string, taken: Set<string>): string {
  let candidate = base;
  for (let n = 2; taken.has(candidate); n += 1) {
    const suffix = `-${n}`;
    candidate = `${base.slice(0, MAX_KEY_LENGTH - suffix.length)}${suffix}`;
  }
  return candidate;
}

export function customizationKeys(rows: CustomizationRow[]): string[] {
  const taken = new Set(rows.flatMap((row) => (row.id ? [row.id] : [])));
  return rows.map((row) => {
    if (row.id) return row.id;
    const key = uniqueKey(keyFromLabel(row.label), taken);
    taken.add(key);
    return key;
  });
}

function checkPrice(errors: FormErrors, key: string, value: string): boolean {
  if (!isAmount(value) || Number(value) < 1 || Number(value) > MAX_PRICE) {
    errors[key] = "Enter a price of at least ₹1, with up to 2 decimals.";
    return false;
  }
  return true;
}

function checkSalePrice(errors: FormErrors, key: string, value: string, price: string, priceValid: boolean): void {
  if (!value.trim()) return;
  if (!isAmount(value)) errors[key] = "Enter an amount with up to 2 decimals.";
  else if (priceValid && Number(value) >= Number(price)) errors[key] = "The sale price must be lower than the price.";
}

function checkStock(errors: FormErrors, key: string, value: string): void {
  if (!isWholeNumber(value) || Number(value) > MAX_STOCK) errors[key] = "Enter a whole number from 0 to 1,000,000.";
}

function validateVariants(errors: FormErrors, variants: VariantRow[]): void {
  variants.forEach((variant, index) => {
    const path = `variants.${index}`;
    const name = variant.name.trim();
    if (!name) errors[`${path}.name`] = "Name this variant.";
    checkMaxLength(errors, `${path}.name`, name, 100, "The variant name");
    const priceValid = checkPrice(errors, `${path}.price`, variant.price);
    checkSalePrice(errors, `${path}.salePrice`, variant.salePrice, variant.price, priceValid);
    checkStock(errors, `${path}.stock`, variant.stock);
    checkMaxLength(errors, `${path}.sku`, variant.sku, 60, "The SKU");
  });
}

function validateCustomization(errors: FormErrors, rows: CustomizationRow[]): void {
  rows.forEach((row, index) => {
    const path = `customizationFields.${index}`;
    if (!row.label.trim()) errors[`${path}.label`] = "Give this field a label.";
    checkMaxLength(errors, `${path}.label`, row.label, 80, "The label");
    if (row.type === "select" && row.options.length === 0) errors[`${path}.options`] = "Add at least one option.";
    checkMaxLength(errors, `${path}.helpText`, row.helpText, 200, "Help text");
    const maxLength = row.maxLength.trim();
    if (usesMaxLength(row.type) && maxLength && (!isWholeNumber(maxLength) || Number(maxLength) < 1 || Number(maxLength) > 1000)) {
      errors[`${path}.maxLength`] = "Enter a whole number from 1 to 1000.";
    }
  });
}

export function validateProduct(values: ProductFormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 200) errors.name = "Enter a name between 2 and 200 characters.";
  checkSlug(errors, values.slug, 120);
  if (!values.categories.length) errors.categories = "Choose at least one category.";
  checkMaxLength(errors, "subcategory", values.subcategory, 100, "The subcategory");
  checkMaxLength(errors, "description", values.description, 5000, "The description");
  const priceValid = checkPrice(errors, "price", values.price);
  checkSalePrice(errors, "salePrice", values.salePrice, values.price, priceValid);
  if (values.variants.length === 0) checkStock(errors, "stock", values.stock);
  validateVariants(errors, values.variants);
  DETAIL_FIELDS.forEach((field) => checkMaxLength(errors, field.key, values[field.key], field.max, field.label));
  validateCustomization(errors, values.customizationFields);
  return errors;
}

function toVariantInput(variant: VariantRow): VariantInput {
  const sku = variant.sku.trim();
  return {
    ...(variant.id ? { id: variant.id } : {}),
    name: variant.name.trim(),
    price: Number(variant.price),
    salePrice: variant.salePrice.trim() ? Number(variant.salePrice) : null,
    stock: Number(variant.stock),
    ...(sku ? { sku } : {}),
  };
}

function toCustomizationFields(rows: CustomizationRow[]): CustomizationField[] {
  const keys = customizationKeys(rows);
  return rows.map((row, index) => {
    const helpText = row.helpText.trim();
    const maxLength = row.maxLength.trim();
    return {
      id: keys[index],
      label: row.label.trim(),
      type: row.type,
      required: row.required,
      ...(row.type === "select" ? { options: row.options } : {}),
      ...(helpText ? { helpText } : {}),
      ...(usesMaxLength(row.type) && maxLength ? { maxLength: Number(maxLength) } : {}),
    };
  });
}

export function toProductInput(values: ProductFormValues): ProductInput {
  const slug = values.slug.trim();
  return {
    name: values.name.trim(),
    ...(slug ? { slug } : {}),
    categories: values.categories,
    subcategory: values.subcategory.trim(),
    description: values.description.trim(),
    price: Number(values.price),
    salePrice: values.salePrice.trim() ? Number(values.salePrice) : null,
    ...(values.variants.length === 0 ? { stock: Number(values.stock) } : {}),
    variants: values.variants.map(toVariantInput),
    images: values.images,
    dimensions: values.dimensions.trim(),
    weight: values.weight.trim(),
    materials: values.materials.trim(),
    fragranceInfo: values.fragranceInfo.trim(),
    careInstructions: values.careInstructions.trim(),
    shippingInfo: values.shippingInfo.trim(),
    tags: values.tags,
    colorOptions: values.colorOptions,
    customizationFields: toCustomizationFields(values.customizationFields),
    isFeatured: values.isFeatured,
    isBestseller: values.isBestseller,
    isNewArrival: values.isNewArrival,
    status: values.status,
  };
}
