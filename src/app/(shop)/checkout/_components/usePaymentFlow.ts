"use client";

import { useState } from "react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { shopApi } from "@/lib/api/shop";
import { errorMessage } from "@/lib/api/errors";
import type { CheckoutPayment, Order, VerifyPaymentInput, VerifyPaymentResult } from "@/types/api";
import { openRazorpayCheckout, PaymentDismissedError } from "./razorpay";

export interface PaymentNotice {
  tone: "warning" | "danger";
  title: string;
  description?: string;
}

export function usePaymentFlow(onVerified: (order: Order, result: VerifyPaymentResult) => void) {
  const settings = useStoreSettings();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<PaymentNotice | null>(null);

  const run = async (order: Order, task: () => Promise<VerifyPaymentInput>) => {
    setBusy(true);
    setNotice(null);
    try {
      const input = await task();
      const result = await shopApi.verifyPayment(input);
      onVerified(order, result);
    } catch (error) {
      setNotice(
        error instanceof PaymentDismissedError
          ? { tone: "warning", title: "Payment not finished", description: "Your order is saved. Pay whenever you are ready." }
          : { tone: "danger", title: "Payment didn't go through", description: errorMessage(error) },
      );
    } finally {
      setBusy(false);
    }
  };

  const completeTestPayment = (order: Order, payment: CheckoutPayment) =>
    run(order, async () => ({
      orderId: order.id,
      razorpay_order_id: payment.razorpayOrderId,
      razorpay_payment_id: `pay_test_${Date.now()}`,
      razorpay_signature: "simulated",
    }));

  const payOnline = (order: Order, payment: CheckoutPayment) =>
    run(order, async () => {
      const response = await openRazorpayCheckout({
        keyId: payment.keyId,
        razorpayOrderId: payment.razorpayOrderId,
        amount: payment.amount,
        currency: payment.currency,
        businessName: settings.businessName,
        description: `Order ${order.id}`,
        prefill: { name: order.customerName, email: order.email, contact: order.phone },
      });
      return {
        orderId: order.id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
      };
    });

  return { busy, notice, completeTestPayment, payOnline };
}
