"use client";

import { useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { PageSpinner } from "@/components/ui/skeleton";
import { useCart } from "@/context/CartContext";
import type { CheckoutPayment, CreateOrderResult, Order, VerifyPaymentResult } from "@/types/api";
import { useHydrated } from "@/hooks/useHydrated";
import { CheckoutSuccess } from "./CheckoutSuccess";
import { DetailsStep } from "./DetailsStep";
import { PaymentStep } from "./PaymentStep";
import { usePaymentFlow } from "./usePaymentFlow";

type Stage =
  | { kind: "details" }
  | { kind: "payment"; order: Order; payment: CheckoutPayment }
  | { kind: "done"; order: Order; paid: boolean; message: string };

function EmptyCheckout() {
  return (
    <Container className="py-16">
      <EmptyState
        icon={<ShoppingBag className="size-6" />}
        title="Your cart is empty"
        description="Add a few handcrafted pieces to your cart, then come back here to check out."
        action={
          <LinkButton href="/catalogue" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
            Explore the shop
          </LinkButton>
        }
      />
    </Container>
  );
}

export function CheckoutView({ initialCoupon }: { initialCoupon: string }) {
  const hydrated = useHydrated();
  const cart = useCart();
  const [stage, setStage] = useState<Stage>({ kind: "details" });

  const finish = (order: Order, paid: boolean, message: string) => {
    cart.clear();
    setStage({ kind: "done", order, paid, message });
  };

  const payment = usePaymentFlow((order: Order, result: VerifyPaymentResult) => finish(order, true, result.message));

  const handlePlaced = (result: CreateOrderResult) => {
    if (!result.payment) {
      finish(result.order, false, result.message);
      return;
    }
    setStage({ kind: "payment", order: result.order, payment: result.payment });
    if (!result.payment.simulated) void payment.payOnline(result.order, result.payment);
  };

  if (stage.kind === "done") return <CheckoutSuccess order={stage.order} paid={stage.paid} message={stage.message} />;

  if (stage.kind === "payment") {
    return (
      <PaymentStep
        order={stage.order}
        payment={stage.payment}
        busy={payment.busy}
        notice={payment.notice}
        onCompleteTestPayment={() => void payment.completeTestPayment(stage.order, stage.payment)}
        onPayOnline={() => void payment.payOnline(stage.order, stage.payment)}
      />
    );
  }

  if (!hydrated) return <PageSpinner label="Loading checkout" />;
  if (!cart.lines.length) return <EmptyCheckout />;

  return <DetailsStep initialCoupon={initialCoupon} onPlaced={handlePlaced} />;
}
