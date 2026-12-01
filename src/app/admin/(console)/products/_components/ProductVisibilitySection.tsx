"use client";

import { useId } from "react";
import { SegmentedControl } from "@/components/ui/segmented";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import { Toggle } from "@/components/ui/toggle";
import type { ProductStatus } from "@/types/api";
import { FormSection } from "@/components/admin/FormSection";
import type { EditableStatus, ProductFormValues, UpdateField } from "./productForm";

const STATUS_OPTIONS: { value: EditableStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "hidden", label: "Hidden" },
];

interface ProductVisibilitySectionProps {
  values: ProductFormValues;
  onChange: UpdateField;
  currentStatus?: ProductStatus;
}

export function ProductVisibilitySection({ values, onChange, currentStatus }: ProductVisibilitySectionProps) {
  const statusLabelId = useId();

  return (
    <FormSection id="visibility" title="Visibility" actions={currentStatus ? <ProductStatusBadge status={currentStatus} /> : undefined}>
      <div className="space-y-2">
        <p id={statusLabelId} className="text-[13px] font-medium text-foreground">
          Status
        </p>
        <div role="group" aria-labelledby={statusLabelId}>
          <SegmentedControl value={values.status} onChange={(status) => onChange("status", status)} options={STATUS_OPTIONS} className="w-full *:flex-1" />
        </div>
        <p className="text-caption text-foreground-muted">Hidden products don&apos;t show in the shop. Out of stock is set automatically when stock reaches 0.</p>
      </div>
      <div className="space-y-4 border-t border-border pt-5">
        <Toggle label="Featured" hint="Shown on the home page." checked={values.isFeatured} onChange={(event) => onChange("isFeatured", event.target.checked)} />
        <Toggle label="Bestseller" hint="Adds a bestseller label." checked={values.isBestseller} onChange={(event) => onChange("isBestseller", event.target.checked)} />
        <Toggle label="New arrival" hint="Listed under new arrivals." checked={values.isNewArrival} onChange={(event) => onChange("isNewArrival", event.target.checked)} />
      </div>
    </FormSection>
  );
}
