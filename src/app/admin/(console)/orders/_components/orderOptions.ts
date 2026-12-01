import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/types/api";

export const ORDER_STATUSES: OrderStatus[] = ["New", "Contacted", "Confirmed", "Preparing", "Ready", "Shipped", "Delivered", "Cancelled"];

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  RAZORPAY: "Paid online",
  PAY_LATER: "Pay later",
};

export function startOfDayIso(date: string): string | undefined {
  return date ? new Date(`${date}T00:00:00`).toISOString() : undefined;
}

export function endOfDayIso(date: string): string | undefined {
  return date ? new Date(`${date}T23:59:59.999`).toISOString() : undefined;
}
