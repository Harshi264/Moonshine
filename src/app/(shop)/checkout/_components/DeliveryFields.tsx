"use client";

import { AtSign, Mail, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { PreferredContact } from "@/types/api";
import { GIFT_MESSAGE_MAX, NOTES_MAX, PREFERRED_CONTACTS, type DeliveryErrors, type DeliveryField, type DeliveryValues } from "./delivery";

export interface DeliveryFieldsProps {
  values: DeliveryValues;
  errors: DeliveryErrors;
  onChange: (field: DeliveryField, value: string) => void;
  disabled?: boolean;
}

export function ContactFields({ values, errors, onChange, disabled }: DeliveryFieldsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input
        label="Full name"
        name="customerName"
        autoComplete="name"
        placeholder="e.g. Kavya Reddy"
        value={values.customerName}
        onChange={(event) => onChange("customerName", event.target.value)}
        error={errors.customerName}
        disabled={disabled}
      />
      <Input
        label="Mobile number"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="10-digit mobile number"
        hint="We use this for delivery updates and WhatsApp."
        leadingIcon={<Phone className="size-4" aria-hidden />}
        value={values.phone}
        onChange={(event) => onChange("phone", event.target.value)}
        error={errors.phone}
        disabled={disabled}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        hint="Your receipt is sent here."
        leadingIcon={<Mail className="size-4" aria-hidden />}
        value={values.email}
        onChange={(event) => onChange("email", event.target.value)}
        error={errors.email}
        disabled={disabled}
      />
      <Input
        label="Instagram handle (optional)"
        name="instagramUsername"
        autoComplete="off"
        placeholder="e.g. kavya_candles"
        leadingIcon={<AtSign className="size-4" aria-hidden />}
        value={values.instagramUsername}
        onChange={(event) => onChange("instagramUsername", event.target.value)}
        error={errors.instagramUsername}
        disabled={disabled}
      />
    </div>
  );
}

export function AddressFields({ values, errors, onChange, disabled }: DeliveryFieldsProps) {
  return (
    <div className="space-y-4">
      <Textarea
        label="Street address"
        name="deliveryAddress"
        autoComplete="street-address"
        rows={2}
        className="min-h-20"
        placeholder="Flat or house number, building, street, landmark"
        value={values.deliveryAddress}
        onChange={(event) => onChange("deliveryAddress", event.target.value)}
        error={errors.deliveryAddress}
        disabled={disabled}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Input
          label="City"
          name="city"
          autoComplete="address-level2"
          placeholder="e.g. Hyderabad"
          value={values.city}
          onChange={(event) => onChange("city", event.target.value)}
          error={errors.city}
          disabled={disabled}
        />
        <Input
          label="State"
          name="state"
          autoComplete="address-level1"
          placeholder="e.g. Telangana"
          value={values.state}
          onChange={(event) => onChange("state", event.target.value)}
          error={errors.state}
          disabled={disabled}
        />
        <Input
          label="PIN code"
          name="pincode"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="6 digits"
          value={values.pincode}
          onChange={(event) => onChange("pincode", event.target.value.replace(/\D/g, ""))}
          error={errors.pincode}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

export function PreferenceFields({ values, errors, onChange, disabled }: DeliveryFieldsProps) {
  return (
    <div className="space-y-4">
      <Select
        label="How should we contact you?"
        name="preferredContact"
        value={values.preferredContact}
        onChange={(event) => onChange("preferredContact", event.target.value as PreferredContact)}
        disabled={disabled}
      >
        {PREFERRED_CONTACTS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <Textarea
        label="Gift message (optional)"
        name="giftMessage"
        rows={2}
        className="min-h-20"
        counterMax={GIFT_MESSAGE_MAX}
        hint="We handwrite this on a card and tuck it into the parcel."
        placeholder="e.g. Happy birthday Priya! Wishing you a cozy year ahead."
        value={values.giftMessage}
        onChange={(event) => onChange("giftMessage", event.target.value)}
        error={errors.giftMessage}
        disabled={disabled}
      />
      <Textarea
        label="Order notes (optional)"
        name="customerNotes"
        rows={2}
        className="min-h-20"
        counterMax={NOTES_MAX}
        placeholder="Delivery instructions, ribbon colour or scent requests"
        value={values.customerNotes}
        onChange={(event) => onChange("customerNotes", event.target.value)}
        error={errors.customerNotes}
        disabled={disabled}
      />
    </div>
  );
}
