export type FormErrors = Record<string, string>;

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isAmount = (value: string): boolean => /^\d+(\.\d{1,2})?$/.test(value.trim());

export const isWholeNumber = (value: string): boolean => /^\d+$/.test(value.trim());

export const isHttpUrl = (value: string): boolean => {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export function checkMaxLength(errors: FormErrors, key: string, value: string, max: number, label: string): void {
  if (value.trim().length > max) errors[key] = `${label} can be up to ${max} characters.`;
}

export function checkSlug(errors: FormErrors, value: string, max: number): void {
  const slug = value.trim();
  if (!slug) return;
  if (slug.length < 2 || slug.length > max || !SLUG_PATTERN.test(slug)) {
    errors.slug = `Use 2–${max} lowercase letters or digits joined by single hyphens, like soy-candles.`;
  }
}

export function withoutPrefix(errors: FormErrors, prefix: string): FormErrors {
  return Object.fromEntries(Object.entries(errors).filter(([key]) => key !== prefix && !key.startsWith(`${prefix}.`)));
}

export const hasErrors = (errors: FormErrors): boolean => Object.keys(errors).length > 0;
