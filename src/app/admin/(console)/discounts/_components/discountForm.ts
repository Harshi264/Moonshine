import type { Discount, DiscountInput, DiscountTarget } from "@/types/api";
import { checkMaxLength, isAmount, isWholeNumber, type FormErrors } from "@/lib/form-rules";

export type DiscountKind = Discount["kind"];

export const COUPON_CODE_PATTERN = /^[A-Z0-9_-]{3,30}$/;

export interface DiscountFormValues {
  title: string;
  percent: string;
  kind: DiscountKind;
  code: string;
  targetType: DiscountTarget;
  categoryId: string;
  productId: string;
  startDate: string;
  endDate: string;
  minOrderAmount: string;
  maxRedemptions: string;
  isActive: boolean;
}

const pad = (value: number): string => String(value).padStart(2, "0");

export function toDateInput(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const todayInput = (): string => toDateInput(new Date().toISOString());

const startOfDay = (date: string): string => new Date(`${date}T00:00:00`).toISOString();
const endOfDay = (date: string): string => new Date(`${date}T23:59:59`).toISOString();

export function initialDiscountValues(discount: Discount | null): DiscountFormValues {
  return {
    title: discount?.title ?? "",
    percent: discount ? String(discount.discountPercent) : "10",
    kind: discount?.kind ?? "automatic",
    code: discount?.code ?? "",
    targetType: discount?.targetType ?? "all",
    categoryId: discount?.targetType === "category" ? (discount.targetId ?? "") : "",
    productId: discount?.targetType === "product" ? (discount.targetId ?? "") : "",
    startDate: toDateInput(discount?.startDate ?? null),
    endDate: toDateInput(discount?.endDate ?? null),
    minOrderAmount: discount?.minOrderAmount === null || discount?.minOrderAmount === undefined ? "" : String(discount.minOrderAmount),
    maxRedemptions: discount?.maxRedemptions === null || discount?.maxRedemptions === undefined ? "" : String(discount.maxRedemptions),
    isActive: discount?.isActive ?? true,
  };
}

function validateCouponLimits(errors: FormErrors, values: DiscountFormValues): void {
  const code = values.code.trim().toUpperCase();
  if (!COUPON_CODE_PATTERN.test(code)) errors.code = "Use 3–30 letters, digits, hyphens or underscores, like DIWALI20.";
  const minimum = values.minOrderAmount.trim();
  if (minimum && !isAmount(minimum)) errors.minOrderAmount = "Enter an amount with up to 2 decimals.";
  const redemptions = values.maxRedemptions.trim();
  if (redemptions && (!isWholeNumber(redemptions) || Number(redemptions) < 1)) {
    errors.maxRedemptions = "Enter a whole number of at least 1.";
  }
}

export function validateDiscount(values: DiscountFormValues, original: Discount | null): FormErrors {
  const errors: FormErrors = {};
  const title = values.title.trim();
  if (title.length < 2) errors.title = "Enter a title of at least 2 characters.";
  checkMaxLength(errors, "title", title, 150, "The title");
  if (!isWholeNumber(values.percent) || Number(values.percent) < 1 || Number(values.percent) > 90) {
    errors.discountPercent = "Enter a whole number from 1 to 90.";
  }
  if (values.kind === "coupon") validateCouponLimits(errors, values);
  if (values.targetType === "category" && !values.categoryId) errors.targetId = "Choose a category.";
  if (values.targetType === "product" && !values.productId) errors.targetId = "Choose a product.";
  const start = values.startDate || toDateInput(original?.startDate ?? null) || todayInput();
  if (values.endDate && values.endDate < start) errors.endDate = "The end date must be on or after the start date.";
  return errors;
}

function targetId(values: DiscountFormValues): string | undefined {
  if (values.targetType === "category") return values.categoryId;
  if (values.targetType === "product") return values.productId;
  return undefined;
}

function couponFields(values: DiscountFormValues, original: Discount | null): Partial<DiscountInput> {
  if (values.kind !== "coupon") return {};
  const minimum = values.minOrderAmount.trim();
  const redemptions = values.maxRedemptions.trim();
  return {
    code: values.code.trim().toUpperCase(),
    ...(minimum ? { minOrderAmount: Number(minimum) } : original?.minOrderAmount !== null && original ? { minOrderAmount: null } : {}),
    ...(redemptions ? { maxRedemptions: Number(redemptions) } : original?.maxRedemptions !== null && original ? { maxRedemptions: null } : {}),
  };
}

export function toDiscountInput(values: DiscountFormValues, original: Discount | null): DiscountInput {
  const target = targetId(values);
  const startChanged = values.startDate !== toDateInput(original?.startDate ?? null);
  return {
    title: values.title.trim(),
    discountPercent: Number(values.percent),
    targetType: values.targetType,
    ...(target ? { targetId: target } : {}),
    ...couponFields(values, original),
    ...(values.startDate && startChanged ? { startDate: startOfDay(values.startDate) } : {}),
    ...(values.endDate ? { endDate: endOfDay(values.endDate) } : original?.endDate ? { endDate: null } : {}),
    isActive: values.isActive,
  };
}
