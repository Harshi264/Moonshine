"use client";

import type { LucideIcon } from "lucide-react";
import { CreditCard, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PaymentMethod } from "@/types/api";

interface PaymentOption {
  value: PaymentMethod;
  title: string;
  description: string;
  icon: LucideIcon;
}

const OPTIONS: PaymentOption[] = [
  {
    value: "RAZORPAY",
    title: "Pay online now",
    description: "UPI, cards or netbanking through Razorpay. Your order is confirmed as soon as the payment goes through.",
    icon: CreditCard,
  },
  {
    value: "PAY_LATER",
    title: "Pay after we contact you",
    description: "Place your order now. The studio contacts you on your preferred channel to confirm details and payment.",
    icon: MessageCircle,
  },
];

interface PaymentMethodPickerProps {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
  disabled?: boolean;
}

export function PaymentMethodPicker({ value, onChange, disabled }: PaymentMethodPickerProps) {
  return (
    <fieldset className="grid gap-3 sm:grid-cols-2" disabled={disabled}>
      <legend className="sr-only">Payment method</legend>
      {OPTIONS.map((option) => {
        const selected = option.value === value;
        const Icon = option.icon;
        return (
          <label
            key={option.value}
            className={cn(
              "spotlight flex cursor-pointer gap-3 rounded-lg border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral",
              selected ? "border-coral bg-coral-soft" : "border-border bg-surface hover:border-border-strong",
              disabled && "cursor-not-allowed opacity-60",
            )}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full",
                selected ? "bg-surface text-coral" : "bg-surface-subtle text-foreground-muted",
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <span className="space-y-1">
              <span className="block text-body font-medium text-foreground">{option.title}</span>
              <span className="block text-body-sm text-foreground-muted">{option.description}</span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
