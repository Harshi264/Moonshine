import type { Address, CartItemInput, CreateOrderInput, Customer, PaymentMethod, PreferredContact } from "@/types/api";
import { isEmail, isIndianMobile, isInstagramHandle, isPincode, lengthError, maxLengthError, toLocalMobile } from "@/lib/validation";

export interface DeliveryValues {
  customerName: string;
  phone: string;
  email: string;
  instagramUsername: string;
  deliveryAddress: string;
  city: string;
  state: string;
  pincode: string;
  preferredContact: PreferredContact;
  giftMessage: string;
  customerNotes: string;
}

export type DeliveryField = keyof DeliveryValues;
export type DeliveryErrors = Partial<Record<DeliveryField, string>>;

export const GIFT_MESSAGE_MAX = 300;
export const NOTES_MAX = 500;

export const PREFERRED_CONTACTS: { value: PreferredContact; label: string }[] = [
  { value: "WhatsApp", label: "WhatsApp message" },
  { value: "Phone", label: "Phone call" },
  { value: "Email", label: "Email" },
  { value: "Instagram", label: "Instagram direct message" },
];

export function pickDefaultAddress(addresses: Address[] | undefined): Address | null {
  if (!addresses?.length) return null;
  return addresses.find((address) => address.isDefault) ?? addresses[0];
}

export function addressValues(address: Address): Pick<DeliveryValues, "deliveryAddress" | "city" | "state" | "pincode"> {
  return { deliveryAddress: address.line, city: address.city, state: address.state, pincode: address.pincode };
}

export function deliveryDefaults(customer: Customer | null, address: Address | null): DeliveryValues {
  return {
    customerName: customer?.name ?? "",
    phone: toLocalMobile(customer?.phone),
    email: customer?.email ?? "",
    instagramUsername: "",
    deliveryAddress: "",
    city: "",
    state: "",
    pincode: "",
    preferredContact: "WhatsApp",
    giftMessage: "",
    customerNotes: "",
    ...(address ? addressValues(address) : {}),
  };
}

export function validateDelivery(values: DeliveryValues): DeliveryErrors {
  const errors: DeliveryErrors = {
    customerName: lengthError(values.customerName, "your full name", 2, 100),
    phone: !values.phone.trim()
      ? "Enter your mobile number."
      : !isIndianMobile(values.phone)
        ? "Enter a valid 10-digit Indian mobile number."
        : undefined,
    email: !values.email.trim() ? "Enter your email address." : !isEmail(values.email) ? "Enter a valid email address." : undefined,
    instagramUsername:
      values.instagramUsername.trim() && !isInstagramHandle(values.instagramUsername)
        ? "Use letters, numbers, dots or underscores (up to 30)."
        : undefined,
    deliveryAddress: lengthError(values.deliveryAddress, "your street address", 5, 300),
    city: lengthError(values.city, "your city", 2, 100),
    state: lengthError(values.state, "your state", 2, 100),
    pincode: !values.pincode.trim() ? "Enter your PIN code." : !isPincode(values.pincode) ? "PIN code must be 6 digits." : undefined,
    giftMessage: maxLengthError(values.giftMessage, GIFT_MESSAGE_MAX),
    customerNotes: maxLengthError(values.customerNotes, NOTES_MAX),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as DeliveryErrors;
}

const optional = (value: string): string | undefined => value.trim() || undefined;

export function toOrderInput(
  values: DeliveryValues,
  items: CartItemInput[],
  couponCode: string | undefined,
  paymentMethod: PaymentMethod,
): CreateOrderInput {
  return {
    customerName: values.customerName.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    instagramUsername: optional(values.instagramUsername),
    deliveryAddress: values.deliveryAddress.trim(),
    city: values.city.trim(),
    state: values.state.trim(),
    pincode: values.pincode.trim(),
    items,
    couponCode,
    paymentMethod,
    preferredContact: values.preferredContact,
    giftMessage: optional(values.giftMessage),
    customerNotes: optional(values.customerNotes),
  };
}
