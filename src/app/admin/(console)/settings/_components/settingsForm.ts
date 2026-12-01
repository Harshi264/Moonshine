import type { StoreSettings, StoreSettingsInput } from "@/types/api";
import { checkMaxLength, EMAIL_PATTERN, isAmount, isHttpUrl, type FormErrors } from "@/lib/form-rules";

export type SettingsKey = keyof Required<StoreSettingsInput>;
export type SettingsFormValues = Record<SettingsKey, string>;

const AMOUNT_KEYS: SettingsKey[] = ["freeShippingThreshold", "defaultShippingFee"];

export function initialSettingsValues(settings: StoreSettings): SettingsFormValues {
  return {
    businessName: settings.businessName,
    tagline: settings.tagline,
    email: settings.email,
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    instagram: settings.instagram,
    address: settings.address,
    freeShippingThreshold: String(settings.freeShippingThreshold),
    defaultShippingFee: String(settings.defaultShippingFee),
  };
}

const changedKeys = (values: SettingsFormValues, initial: SettingsFormValues): SettingsKey[] =>
  (Object.keys(values) as SettingsKey[]).filter((key) => values[key].trim() !== initial[key].trim());

function checkPhone(errors: FormErrors, key: SettingsKey, value: string, label: string): void {
  const length = value.trim().length;
  if (length < 8 || length > 20) errors[key] = `${label} must be 8 to 20 characters.`;
}

function checkAmount(errors: FormErrors, key: SettingsKey, value: string, max: number): void {
  if (!isAmount(value) || Number(value) > max) errors[key] = `Enter an amount from 0 to ${max.toLocaleString("en-IN")}, with up to 2 decimals.`;
}

export function validateSettings(values: SettingsFormValues, initial: SettingsFormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.businessName.trim();
  if (name.length < 2 || name.length > 120) errors.businessName = "Enter a name between 2 and 120 characters.";
  checkMaxLength(errors, "tagline", values.tagline, 200, "The tagline");
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address.";
  checkPhone(errors, "phone", values.phone, "The phone number");
  checkPhone(errors, "whatsapp", values.whatsapp, "The WhatsApp number");
  if (changedKeys(values, initial).includes("instagram") && values.instagram.trim() && !isHttpUrl(values.instagram)) {
    errors.instagram = "Enter the full link, starting with https://";
  }
  checkMaxLength(errors, "address", values.address, 300, "The address");
  checkAmount(errors, "freeShippingThreshold", values.freeShippingThreshold, 1_000_000);
  checkAmount(errors, "defaultShippingFee", values.defaultShippingFee, 100_000);
  return errors;
}

export function toSettingsPatch(values: SettingsFormValues, initial: SettingsFormValues): StoreSettingsInput {
  return Object.fromEntries(
    changedKeys(values, initial).map((key) => [key, AMOUNT_KEYS.includes(key) ? Number(values[key]) : values[key].trim()]),
  );
}

export const isSettingsDirty = (values: SettingsFormValues, initial: SettingsFormValues): boolean => changedKeys(values, initial).length > 0;
