import type { OtpChannel } from "@/types/api";
import { isEmail, isIndianMobile } from "@/lib/validation";

export const CHANNEL_OPTIONS: { value: OtpChannel; label: string }[] = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
];

export function identifierError(channel: OtpChannel, identifier: string): string | undefined {
  const value = identifier.trim();
  if (channel === "email") {
    if (!value) return "Enter your email address.";
    return isEmail(value) ? undefined : "Enter a valid email address.";
  }
  if (!value) return "Enter your mobile number.";
  return isIndianMobile(value) ? undefined : "Enter a valid 10-digit Indian mobile number.";
}

export const channelNoun = (channel: OtpChannel): string => (channel === "email" ? "email address" : "mobile number");
