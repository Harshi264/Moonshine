import type { PaymentMethod } from "@/types/api";

const LABELS: Record<PaymentMethod, string> = {
  RAZORPAY: "Online payment (Razorpay)",
  PAY_LATER: "Pay after the studio confirms",
};

export const paymentMethodLabel = (method: PaymentMethod): string => LABELS[method];
