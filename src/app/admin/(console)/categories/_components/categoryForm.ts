import type { Category, CategoryInput } from "@/types/api";
import { checkMaxLength, checkSlug, isWholeNumber, type FormErrors } from "@/lib/form-rules";

export interface CategoryFormValues {
  name: string;
  slug: string;
  description: string;
  images: string[];
  sortOrder: string;
  isActive: boolean;
}

export function initialCategoryValues(category: Category | null, nextSortOrder: number): CategoryFormValues {
  return {
    name: category?.name ?? "",
    slug: category?.slug ?? "",
    description: category?.description ?? "",
    images: category?.image ? [category.image] : [],
    sortOrder: String(category?.sortOrder ?? nextSortOrder),
    isActive: category?.isActive ?? true,
  };
}

export function validateCategory(values: CategoryFormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 80) errors.name = "Enter a name between 2 and 80 characters.";
  checkSlug(errors, values.slug, 80);
  checkMaxLength(errors, "description", values.description, 500, "The description");
  if (!isWholeNumber(values.sortOrder) || Number(values.sortOrder) > 10_000) errors.sortOrder = "Enter a whole number from 0 to 10,000.";
  return errors;
}

export function toCategoryInput(values: CategoryFormValues, category: Category | null): CategoryInput {
  const slug = values.slug.trim();
  const image = values.images[0];
  return {
    name: values.name.trim(),
    ...(slug ? { slug } : {}),
    description: values.description.trim(),
    ...(image ? { image } : category?.image ? { image: null } : {}),
    sortOrder: Number(values.sortOrder),
    isActive: values.isActive,
  };
}
