export interface PasswordRule {
  label: string;
  test: (password: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  { label: "At least 10 characters", test: (password) => password.length >= 10 },
  { label: "An upper case letter", test: (password) => /[A-Z]/.test(password) },
  { label: "A lower case letter", test: (password) => /[a-z]/.test(password) },
  { label: "A digit", test: (password) => /\d/.test(password) },
];

export const PASSWORD_MAX_LENGTH = 128;

export function isStrongPassword(password: string): boolean {
  return password.length <= PASSWORD_MAX_LENGTH && PASSWORD_RULES.every((rule) => rule.test(password));
}
