"use client";

import { useId, useState, type FormEvent } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { adminApi } from "@/lib/api/admin";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { Category } from "@/types/api";
import { hasErrors, withoutPrefix, type FormErrors } from "@/lib/form-rules";
import { initialCategoryValues, toCategoryInput, validateCategory, type CategoryFormValues } from "./categoryForm";

interface CategoryFormModalProps {
  category: Category | null;
  nextSortOrder: number;
  onClose: () => void;
  onSaved: (category: Category) => void;
}

export function CategoryFormModal({ category, nextSortOrder, onClose, onSaved }: CategoryFormModalProps) {
  const formId = useId();
  const [initial] = useState(() => initialCategoryValues(category, nextSortOrder));
  const [values, setValues] = useState<CategoryFormValues>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [apiErrors, setApiErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dirty = JSON.stringify(values) !== JSON.stringify(initial);
  const errors: FormErrors = { ...apiErrors, ...(submitted ? validateCategory(values) : {}) };

  const update = <K extends keyof CategoryFormValues>(key: K, value: CategoryFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setApiErrors((current) => withoutPrefix(current, key === "images" ? "image" : key));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateCategory(values))) return;
    setSaving(true);
    try {
      const input = toCategoryInput(values, category);
      const saved = category ? await adminApi.categories.update(category.id, input) : await adminApi.categories.create(input);
      onSaved(saved);
    } catch (error) {
      setApiErrors(fieldErrors(error));
      setSaveError(errorMessage(error, "We couldn't save the category."));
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
      title={category ? `Edit ${category.name}` : "New category"}
      description="Categories group products in the shop menu."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={saving} disabled={category !== null && !dirty}>
            {category ? "Save changes" : "Create category"}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={(event) => void submit(event)} noValidate className="space-y-5">
        {saveError ? <Banner tone="danger" title="Couldn't save the category" description={saveError} /> : null}
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Name" value={values.name} onChange={(event) => update("name", event.target.value)} maxLength={80} error={errors.name} data-autofocus />
          <Input
            label="URL slug (optional)"
            value={values.slug}
            onChange={(event) => update("slug", event.target.value.toLowerCase())}
            maxLength={80}
            placeholder="soy-candles"
            error={errors.slug}
            hint={category ? "Changing it breaks saved links." : "Made from the name when empty."}
          />
        </div>
        <Textarea
          label="Description (optional)"
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          rows={3}
          counterMax={500}
          error={errors.description}
        />
        <div className="space-y-1.5">
          <ImageUploader
            label="Image"
            value={values.images}
            onChange={(images) => update("images", images)}
            upload={adminApi.uploadImage}
            maxFiles={1}
            hint="Shown on the category tile. JPEG, PNG, WebP or GIF under 5 MB."
          />
          {errors.image ? <p className="text-xs font-medium text-danger">{errors.image}</p> : null}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
          <Input
            label="Sort order"
            type="number"
            inputMode="numeric"
            min={0}
            max={10000}
            value={values.sortOrder}
            onChange={(event) => update("sortOrder", event.target.value)}
            error={errors.sortOrder}
            hint="Lower numbers come first."
          />
          <Toggle label="Show in the shop" hint="Turn off to hide it without deleting." checked={values.isActive} onChange={(event) => update("isActive", event.target.checked)} />
        </div>
      </form>
    </Modal>
  );
}
