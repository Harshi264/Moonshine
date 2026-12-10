"use client";

import { Input } from "@/components/ui/input";
import { Chip } from "@/components/ui/chip";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/types/api";
import { FormSection } from "@/components/admin/FormSection";
import type { FormErrors } from "@/lib/form-rules";
import type { ProductFormValues, UpdateField } from "./productForm";

interface ProductBasicsSectionProps {
  values: ProductFormValues;
  errors: FormErrors;
  onChange: UpdateField;
  categories: Category[] | undefined;
  categoriesError: string | null;
  isEditing: boolean;
}

export function ProductBasicsSection({ values, errors, onChange, categories, categoriesError, isEditing }: ProductBasicsSectionProps) {
  const toggleCategory = (id: string) =>
    onChange("categories", values.categories.includes(id) ? values.categories.filter((c) => c !== id) : [...values.categories, id]);

  return (
    <FormSection id="basics" title="Basics" description="What the product is called and where it sits in the shop.">
      <Input label="Name" value={values.name} onChange={(event) => onChange("name", event.target.value)} maxLength={200} error={errors.name} />
      <Input
        label="URL slug (optional)"
        value={values.slug}
        onChange={(event) => onChange("slug", event.target.value.toLowerCase())}
        maxLength={120}
        placeholder="lavender-soy-candle"
        error={errors.slug}
        hint={isEditing ? "Changing it breaks links people already saved." : "Leave empty to create one from the name."}
      />
      <fieldset aria-describedby="categories-hint" className="space-y-2">
        <legend className="text-body-sm font-medium text-foreground">Categories</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {categories
            ? categories.map((category) => (
                <Chip key={category.id} selected={values.categories.includes(category.id)} onToggle={() => toggleCategory(category.id)}>
                  {category.name}
                  {category.isActive ? "" : " (hidden)"}
                </Chip>
              ))
            : <span className="text-body-sm text-foreground-muted">Loading categories…</span>}
        </div>
        <p id="categories-hint" className="text-caption text-foreground-muted">
          Pick every category this product belongs to. It shows up in each one.
        </p>
        {errors.categories ?? categoriesError ? (
          <p role="alert" className="text-caption text-danger">
            {errors.categories ?? categoriesError}
          </p>
        ) : null}
      </fieldset>
      <Input
        label="Subcategory (optional)"
        value={values.subcategory}
        onChange={(event) => onChange("subcategory", event.target.value)}
        maxLength={100}
        placeholder="Festive hampers"
        error={errors.subcategory}
      />
      <Textarea
        label="Description"
        value={values.description}
        onChange={(event) => onChange("description", event.target.value)}
        rows={5}
        counterMax={5000}
        error={errors.description}
        placeholder="Hand-poured soy wax with lavender essential oil…"
      />
    </FormSection>
  );
}
