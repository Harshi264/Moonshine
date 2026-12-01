"use client";

import { useId } from "react";
import { Chip } from "@/components/ui/chip";
import { FieldMessage } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { CustomizationField } from "@/types/api";
import { hasChoices, maxLengthFor } from "./customization";

interface CustomizationFieldInputProps {
  field: CustomizationField;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
}

function fieldLabel(field: CustomizationField): string {
  return field.required ? field.label : `${field.label} (optional)`;
}

export function CustomizationFieldInput({ field, value, error, onChange }: CustomizationFieldInputProps) {
  const label = fieldLabel(field);
  const maxLength = maxLengthFor(field);

  if (field.type === "color" && hasChoices(field)) {
    return <ChoiceChips label={label} options={field.options} value={value} error={error} hint={field.helpText} onChange={onChange} />;
  }

  if (field.type === "select" && hasChoices(field)) {
    return (
      <Select label={label} value={value} onChange={(event) => onChange(event.target.value)} error={error} hint={field.helpText} aria-required={field.required}>
        <option value="">Choose an option</option>
        {field.options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
    );
  }

  if (field.type === "textarea") {
    return (
      <Textarea
        label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        error={error}
        hint={field.helpText}
        maxLength={maxLength}
        counterMax={maxLength}
        rows={3}
        aria-required={field.required}
      />
    );
  }

  return (
    <Input
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      hint={field.helpText}
      maxLength={maxLength}
      placeholder={field.type === "color" ? "Describe the colour you would like" : undefined}
      aria-required={field.required}
    />
  );
}

interface ChoiceChipsProps {
  label: string;
  options: string[];
  value: string;
  error: string | undefined;
  hint: string | undefined;
  onChange: (value: string) => void;
}

function ChoiceChips({ label, options, value, error, hint, onChange }: ChoiceChipsProps) {
  const messageId = useId();
  return (
    <fieldset className="space-y-1.5" aria-describedby={error || hint ? messageId : undefined}>
      <legend className="text-[13px] font-medium text-foreground">{label}</legend>
      <div className="flex flex-wrap gap-2 pt-0.5">
        {options.map((option) => (
          <Chip key={option} size="sm" selected={value === option} onToggle={() => onChange(value === option ? "" : option)}>
            {option}
          </Chip>
        ))}
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </fieldset>
  );
}
