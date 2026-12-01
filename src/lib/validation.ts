const INDIAN_MOBILE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PINCODE = /^\d{6}$/;
const INSTAGRAM_HANDLE = /^@?[A-Za-z0-9._]{1,30}$/;

export const isIndianMobile = (value: string): boolean => INDIAN_MOBILE.test(value.trim());

export const isEmail = (value: string): boolean => EMAIL.test(value.trim());

export const isPincode = (value: string): boolean => PINCODE.test(value.trim());

export const isInstagramHandle = (value: string): boolean => INSTAGRAM_HANDLE.test(value.trim());

export const isPhoneOrEmail = (value: string): boolean => isIndianMobile(value) || isEmail(value);

export function lengthError(value: string, label: string, min: number, max: number): string | undefined {
  const length = value.trim().length;
  if (length === 0) return `Enter ${label}.`;
  if (length < min) return `Use at least ${min} characters.`;
  if (length > max) return `Use at most ${max} characters.`;
  return undefined;
}

export function maxLengthError(value: string, max: number): string | undefined {
  return value.trim().length > max ? `Use at most ${max} characters.` : undefined;
}

export function toLocalMobile(phone: string | null | undefined): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export function withoutKeys(source: Record<string, string>, keys: string[]): Record<string, string> {
  return Object.fromEntries(Object.entries(source).filter(([key]) => !keys.includes(key)));
}
