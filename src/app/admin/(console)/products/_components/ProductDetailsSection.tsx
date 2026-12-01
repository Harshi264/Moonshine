"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormSection } from "@/components/admin/FormSection";
import type { FormErrors } from "@/lib/form-rules";
import { DETAIL_FIELDS, type ProductFormValues, type UpdateField } from "./productForm";

interface ProductDetailsSectionProps {
  values: ProductFormValues;
  errors: FormErrors;
  onChange: UpdateField;
}

export function ProductDetailsSection({ values, errors, onChange }: ProductDetailsSectionProps) {
  const singleLine = DETAIL_FIELDS.filter((field) => !field.multiline);
  const multiLine = DETAIL_FIELDS.filter((field) => field.multiline);

  return (
    <FormSection id="details" title="Details" description="Shown on the product page. Leave any of these empty.">
      <div className="grid gap-5 sm:grid-cols-2">
        {singleLine.map((field) => (
          <Input
            key={field.key}
            label={field.label}
            value={values[field.key]}
            onChange={(event) => onChange(field.key, event.target.value)}
            maxLength={field.max}
            placeholder={field.placeholder}
            error={errors[field.key]}
          />
        ))}
      </div>
      {multiLine.map((field) => (
        <Textarea
          key={field.key}
          label={field.label}
          value={values[field.key]}
          onChange={(event) => onChange(field.key, event.target.value)}
          rows={3}
          counterMax={field.max}
          placeholder={field.placeholder}
          error={errors[field.key]}
        />
      ))}
    </FormSection>
  );
}
