"use client";

import { CreditCard, FlaskConical, Lock } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { Badge } from "@/components/ui/badge";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { CheckoutPayment, Order } from "@/types/api";
import type { PaymentNotice } from "./usePaymentFlow";

interface PaymentStepProps {
  order: Order;
  payment: CheckoutPayment;
  busy: boolean;
  notice: PaymentNotice | null;
  onCompleteTestPayment: () => void;
  onPayOnline: () => void;
}

export function PaymentStep({ order, payment, busy, notice, onCompleteTestPayment, onPayOnline }: PaymentStepProps) {
  const amount = formatPrice(payment.amount / 100);

  return (
    <Container className="max-w-xl py-12 sm:py-16">
      <Card padding="lg" className="animate-fade-up space-y-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-caption font-semibold uppercase tracking-[0.18em] text-coral">Almost done</p>
            {payment.simulated ? (
              <Badge variant="warning" size="md" shape="pill">
                <FlaskConical className="size-3.5" aria-hidden />
                Test mode
              </Badge>
            ) : null}
          </div>
          <h1 className="font-display text-h1 text-foreground">Complete your payment</h1>
          <p className="text-body text-foreground-muted">
            Order <span className="font-mono font-semibold text-foreground">{order.id}</span> is saved. Pay {amount} to confirm it.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-4 rounded-lg bg-surface-tint p-4 text-body">
          <div>
            <dt className="text-caption text-foreground-muted">Amount</dt>
            <dd className="font-display text-h2 tabular-nums text-foreground">{amount}</dd>
          </div>
          {payment.expiresAt ? (
            <div>
              <dt className="text-caption text-foreground-muted">Pay before</dt>
              <dd className="font-medium text-foreground">{formatDateTime(payment.expiresAt)}</dd>
            </div>
          ) : null}
        </dl>

        {payment.simulated ? (
          <Banner
            tone="info"
            title="Test mode: no real money is charged"
            description="The store is running without live Razorpay keys, so this step simulates a successful payment."
          />
        ) : null}

        {notice ? <Banner tone={notice.tone} title={notice.title} description={notice.description} /> : null}

        {payment.simulated ? (
          <Button size="lg" fullWidth loading={busy} leadingIcon={<FlaskConical className="size-4" aria-hidden />} onClick={onCompleteTestPayment}>
            Complete test payment
          </Button>
        ) : (
          <Button size="lg" fullWidth loading={busy} leadingIcon={<CreditCard className="size-4" aria-hidden />} onClick={onPayOnline}>
            Pay {amount}
          </Button>
        )}

        <div className="flex flex-col items-center gap-3 text-center">
          <p className="flex items-center gap-1.5 text-caption text-foreground-muted">
            <Lock className="size-3.5" aria-hidden />
            Payments are processed securely by Razorpay.
          </p>
          <LinkButton href={`/track?orderId=${encodeURIComponent(order.id)}`} variant="ghost" size="sm">
            View order status
          </LinkButton>
        </div>
      </Card>
    </Container>
  );
}
