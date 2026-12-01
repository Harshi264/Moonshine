"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { CustomizationType } from "@/types/api";
import { ChipInput } from "@/components/admin/ChipInput";
import { FormSection } from "@/components/admin/FormSection";
import type { FormErrors } from "@/lib/form-rules";
import {
  customizationKeys,
  emptyCustomizationField,
  MAX_CUSTOM_FIELDS,
  MAX_FIELD_OPTIONS,
  usesMaxLength,
  type CustomizationRow,
} from "./productForm";

const TYPE_OPTIONS: { value: CustomizationType; label: string }[] = [
  { value: "text", label: "Short text" },
  { value: "textarea", label: "Long text" },
  { value: "select", label: "Choice from a list" },
  { value: "color", label: "Colour" },
];

interface CustomizationFieldsEditorProps {
  fields: CustomizationRow[];
  errors: FormErrors;
  onChange: (fields: CustomizationRow[]) => void;
}

interface CustomizationFieldCardProps {
  field: CustomizationRow;
  fieldKey: string;
  index: number;
  errors: FormErrors;
  onChange: (field: CustomizationRow) => void;
  onRemove: () => void;
}

function CustomizationFieldCard({ field, fieldKey, index, errors, onChange, onRemove }: CustomizationFieldCardProps) {
  const path = `customizationFields.${index}`;
  const title = field.label.trim() || `Field ${index + 1}`;

  return (
    <li className="space-y-4 rounded-md border border-border bg-surface-subtle/50 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-body-sm font-semibold text-foreground">{title}</p>
          <p className="truncate font-mono text-caption text-foreground-muted">Key: {fieldKey}</p>
        </div>
        <Button variant="danger-ghost" size="sm" onClick={onRemove} leadingIcon={<Trash2 className="size-4" aria-hidden />} aria-label={`Remove ${title}`}>
          Remove
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Label"
          value={field.label}
          onChange={(event) => onChange({ ...field, label: event.target.value })}
          maxLength={80}
          placeholder="Name to engrave"
          error={errors[`${path}.label`]}
        />
        <Select label="Type" value={field.type} onChange={(event) => onChange({ ...field, type: event.target.value as CustomizationType })}>
          {TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>
      {field.type === "select" ? (
        <ChipInput
          label="Options"
          value={field.options}
          onChange={(options) => onChange({ ...field, options })}
          max={MAX_FIELD_OPTIONS}
          placeholder="Gold"
          error={errors[`${path}.options`]}
        />
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Help text (optional)"
          value={field.helpText}
          onChange={(event) => onChange({ ...field, helpText: event.target.value })}
          maxLength={200}
          placeholder="Up to 12 letters"
          error={errors[`${path}.helpText`]}
        />
        {usesMaxLength(field.type) ? (
          <Input
            label="Max length (optional)"
            type="number"
            inputMode="numeric"
            min={1}
            max={1000}
            value={field.maxLength}
            onChange={(event) => onChange({ ...field, maxLength: event.target.value })}
            error={errors[`${path}.maxLength`]}
          />
        ) : null}
      </div>
      <Checkbox label="Customers must fill this in" checked={field.required} onChange={(event) => onChange({ ...field, required: event.target.checked })} />
    </li>
  );
}

export function CustomizationFieldsEditor({ fields, errors, onChange }: CustomizationFieldsEditorProps) {
  const keys = customizationKeys(fields);
  const canAdd = fields.length < MAX_CUSTOM_FIELDS;

  return (
    <FormSection
      id="customization"
      title="Personalisation"
      description="Fields customers fill in when they order, like a name to engrave. The key is made from the label and stays the same once saved."
      actions={
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onChange([...fields, emptyCustomizationField()])}
          disabled={!canAdd}
          leadingIcon={<Plus className="size-4" aria-hidden />}
        >
          Add field
        </Button>
      }
    >
      {fields.length ? (
        <ul className="space-y-3" aria-label="Personalisation fields">
          {fields.map((field, index) => (
            <CustomizationFieldCard
              key={field.key}
              field={field}
              fieldKey={keys[index]}
              index={index}
              errors={errors}
              onChange={(next) => onChange(fields.map((row) => (row.key === field.key ? next : row)))}
              onRemove={() => onChange(fields.filter((row) => row.key !== field.key))}
            />
          ))}
        </ul>
      ) : (
        <p className="text-body-sm text-foreground-muted">No personalisation. Customers buy it as it is.</p>
      )}
      {canAdd ? null : <p className="text-caption text-foreground-muted">Limit of {MAX_CUSTOM_FIELDS} fields reached.</p>}
    </FormSection>
  );
}
