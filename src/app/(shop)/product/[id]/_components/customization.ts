import type { CustomizationField } from "@/types/api";

export type CustomizationValues = Record<string, string>;
export type CustomizationErrors = Record<string, string>;

export function maxLengthFor(field: CustomizationField): number {
  return field.maxLength ?? (field.type === "textarea" ? 500 : 100);
}

export function hasChoices(field: CustomizationField): field is CustomizationField & { options: string[] } {
  return (field.type === "select" || field.type === "color") && Boolean(field.options?.length);
}

function fieldError(field: CustomizationField, rawValue: string | undefined): string | null {
  const value = (rawValue ?? "").trim();
  if (!value) return field.required ? `${field.label} is required.` : null;
  const max = maxLengthFor(field);
  if (value.length > max) return `Keep ${field.label.toLowerCase()} to ${max} characters or fewer.`;
  if (hasChoices(field) && !field.options.includes(value)) return `Choose one of the options for ${field.label.toLowerCase()}.`;
  return null;
}

export function validateCustomization(fields: CustomizationField[], values: CustomizationValues): CustomizationErrors {
  const errors: CustomizationErrors = {};
  for (const field of fields) {
    const error = fieldError(field, values[field.id]);
    if (error) errors[field.id] = error;
  }
  return errors;
}

export function toCartCustomization(fields: CustomizationField[], values: CustomizationValues): Record<string, string> {
  const customization: Record<string, string> = {};
  for (const field of fields) {
    const value = (values[field.id] ?? "").trim();
    if (value) customization[field.label] = value;
  }
  return customization;
}
