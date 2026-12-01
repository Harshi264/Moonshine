import { instagramHandle } from "@/context/StoreSettingsContext";
import { formatPrice, whatsappLink } from "@/lib/format";
import type { StoreSettings } from "@/types/api";

export type StoreFactName =
  | "businessName"
  | "freeShippingThreshold"
  | "defaultShippingFee"
  | "phone"
  | "whatsapp"
  | "email"
  | "address"
  | "instagram";

export type LinkableStoreFact = "phone" | "whatsapp" | "email" | "instagram";

export function formatPhoneNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 ? `+91 ${digits}` : value;
}

export function telHref(value: string): string {
  const digits = value.replace(/\D/g, "");
  return `tel:${digits.length === 10 ? `+91${digits}` : digits}`;
}

export function formatStoreFact(settings: StoreSettings, name: StoreFactName): string {
  switch (name) {
    case "freeShippingThreshold":
      return formatPrice(settings.freeShippingThreshold);
    case "defaultShippingFee":
      return formatPrice(settings.defaultShippingFee);
    case "phone":
      return formatPhoneNumber(settings.phone);
    case "whatsapp":
      return formatPhoneNumber(settings.whatsapp);
    case "instagram":
      return instagramHandle(settings.instagram);
    default:
      return settings[name];
  }
}

export function storeFactHref(settings: StoreSettings, name: LinkableStoreFact, whatsappMessage?: string): string {
  switch (name) {
    case "phone":
      return telHref(settings.phone);
    case "whatsapp":
      return whatsappLink(settings.whatsapp, whatsappMessage);
    case "email":
      return `mailto:${settings.email}`;
    case "instagram":
      return settings.instagram;
  }
}

export function isExternalFact(name: LinkableStoreFact): boolean {
  return name === "whatsapp" || name === "instagram";
}
