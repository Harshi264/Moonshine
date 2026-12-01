"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { SegmentedControl } from "@/components/ui/segmented";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { adminApi } from "@/lib/api/admin";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { Category, Discount, DiscountMutation, DiscountTarget } from "@/types/api";
import { hasErrors, withoutPrefix, type FormErrors } from "@/lib/form-rules";
import { initialDiscountValues, toDiscountInput, validateDiscount, type DiscountFormValues, type DiscountKind } from "./discountForm";
import { ProductTargetPicker } from "./ProductTargetPicker";

const KIND_OPTIONS: { value: DiscountKind; label: string }[] = [
  { value: "automatic", label: "Automatic sale" },
  { value: "coupon", label: "Coupon code" },
];

const TARGET_OPTIONS: { value: DiscountTarget; label: string }[] = [
  { value: "all", label: "All products" },
  { value: "category", label: "A category" },
  { value: "product", label: "One product" },
];

const FIELD_FOR_KEY: Partial<Record<keyof DiscountFormValues, string>> = {
  percent: "discountPercent",
  categoryId: "targetId",
  productId: "targetId",
};

interface DiscountFormModalProps {
  discount: Discount | null;
  categories: Category[];
  onClose: () => void;
  onSaved: (result: DiscountMutation) => void;
}

function FieldGroup({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  const titleId = useId();
  return (
    <div role="group" aria-labelledby={titleId} className="space-y-3 border-t border-border pt-5 first:border-t-0 first:pt-0">
      <div className="space-y-0.5">
        <p id={titleId} className="text-body font-semibold text-foreground">
          {title}
        </p>
        {hint ? <p className="text-caption text-foreground-muted">{hint}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function DiscountFormModal({ discount, categories, onClose, onSaved }: DiscountFormModalProps) {
  const formId = useId();
  const [initial] = useState(() => initialDiscountValues(discount));
  const [values, setValues] = useState<DiscountFormValues>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [apiErrors, setApiErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dirty = JSON.stringify(values) !== JSON.stringify(initial);
  const errors: FormErrors = { ...apiErrors, ...(submitted ? validateDiscount(values, discount) : {}) };
  const isCoupon = values.kind === "coupon";

  const update = <K extends keyof DiscountFormValues>(key: K, value: DiscountFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setApiErrors((current) => withoutPrefix(current, FIELD_FOR_KEY[key] ?? key));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateDiscount(values, discount))) return;
    setSaving(true);
    try {
      const input = toDiscountInput(values, discount);
      const result = discount ? await adminApi.discounts.update(discount.id, input) : await adminApi.discounts.create(input);
      onSaved(result);
    } catch (error) {
      setApiErrors(fieldErrors(error));
      setSaveError(errorMessage(error, "We couldn't save the discount."));
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      size="lg"
      busy={saving}
      closeOnBackdrop={!dirty}
      title={discount ? `Edit ${discount.title}` : "New discount"}
      description="Automatic sales lower shop prices. Coupon codes take money off at checkout."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={saving} disabled={discount !== null && !dirty}>
            {discount ? "Save changes" : "Create discount"}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={(event) => void submit(event)} noValidate className="space-y-5">
        {saveError ? <Banner tone="danger" title="Couldn't save the discount" description={saveError} /> : null}
        {submitted && hasErrors(errors) && !saveError ? <Banner tone="danger" title="Fix the highlighted fields before saving." /> : null}

        <FieldGroup title="Basics">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px]">
            <Input label="Title" value={values.title} onChange={(event) => update("title", event.target.value)} maxLength={150} placeholder="Diwali sale" error={errors.title} data-autofocus />
            <Input
              label="Percent off"
              type="number"
              inputMode="numeric"
              min={1}
              max={90}
              value={values.percent}
              onChange={(event) => update("percent", event.target.value)}
              trailingIcon={<span className="text-body-sm">%</span>}
              error={errors.discountPercent}
            />
          </div>
        </FieldGroup>

        <FieldGroup title="Type" hint={discount ? "The type can't change after creation. Make a new discount instead." : undefined}>
          <SegmentedControl value={values.kind} onChange={(kind) => update("kind", kind)} options={KIND_OPTIONS} disabled={discount !== null} />
          {isCoupon ? (
            <Input
              label="Coupon code"
              value={values.code}
              onChange={(event) => update("code", event.target.value.toUpperCase())}
              maxLength={30}
              placeholder="DIWALI20"
              className="font-mono uppercase"
              error={errors.code}
              hint="3–30 letters, digits, hyphens or underscores."
            />
          ) : (
            <p className="text-body-sm text-foreground-muted">The sale price shows on product pages automatically while it runs.</p>
          )}
        </FieldGroup>

        <FieldGroup title="Applies to">
          <SegmentedControl value={values.targetType} onChange={(targetType) => update("targetType", targetType)} options={TARGET_OPTIONS} />
          {values.targetType === "category" ? (
            <Select label="Category" value={values.categoryId} onChange={(event) => update("categoryId", event.target.value)} error={errors.targetId}>
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          ) : null}
          {values.targetType === "product" ? (
            <ProductTargetPicker value={values.productId} onChange={(productId) => update("productId", productId)} error={errors.targetId} />
          ) : null}
        </FieldGroup>

        <FieldGroup title="Schedule" hint="Leave the start empty to begin now, and the end empty to run until you turn it off.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Starts" type="date" value={values.startDate} onChange={(event) => update("startDate", event.target.value)} error={errors.startDate} />
            <Input label="Ends (optional)" type="date" value={values.endDate} min={values.startDate || undefined} onChange={(event) => update("endDate", event.target.value)} error={errors.endDate} />
          </div>
        </FieldGroup>

        {isCoupon ? (
          <FieldGroup title="Limits" hint="Both are optional.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Minimum order"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                value={values.minOrderAmount}
                onChange={(event) => update("minOrderAmount", event.target.value)}
                leadingIcon={<span className="text-body-sm">₹</span>}
                error={errors.minOrderAmount}
              />
              <Input
                label="Max redemptions"
                type="number"
                inputMode="numeric"
                min={1}
                value={values.maxRedemptions}
                onChange={(event) => update("maxRedemptions", event.target.value)}
                error={errors.maxRedemptions}
                hint="Total uses across all customers."
              />
            </div>
          </FieldGroup>
        ) : null}

        <FieldGroup title="Status">
          <Toggle label="Active" hint="Turn off to pause it without deleting." checked={values.isActive} onChange={(event) => update("isActive", event.target.checked)} />
        </FieldGroup>
      </form>
    </Modal>
  );
}
