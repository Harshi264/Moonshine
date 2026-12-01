"use client";

import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { CustomizationField } from "@/types/api";
import type { CustomizationErrors, CustomizationValues } from "./customization";
import { CustomizationFieldInput } from "./CustomizationFieldInput";

interface CustomizationFormProps {
  fields: CustomizationField[];
  values: CustomizationValues;
  errors: CustomizationErrors;
  onChange: (fieldId: string, value: string) => void;
}

export function CustomizationForm({ fields, values, errors, onChange }: CustomizationFormProps) {
  return (
    <Card as="section" padding="sm" aria-labelledby="personalise-heading" className="space-y-4">
      <h2 id="personalise-heading" className="flex items-center gap-2 text-h4 text-foreground">
        <Sparkles className="size-4 text-coral" aria-hidden />
        Personalise it
      </h2>
      {fields.map((field) => (
        <CustomizationFieldInput
          key={field.id}
          field={field}
          value={values[field.id] ?? ""}
          error={errors[field.id]}
          onChange={(value) => onChange(field.id, value)}
        />
      ))}
    </Card>
  );
}
