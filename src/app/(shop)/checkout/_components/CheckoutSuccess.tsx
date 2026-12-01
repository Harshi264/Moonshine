"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { Check, MessageCircle, PackageCheck, ShoppingBag, Sparkles, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { buttonClasses } from "@/components/ui/button-styles";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { formatDateTime, formatPrice, whatsappLink } from "@/lib/format";
import type { Order } from "@/types/api";

interface CheckoutSuccessProps {
  order: Order;
  paid: boolean;
  message: string;
}

interface NextStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

function nextSteps(order: Order, paid: boolean): NextStep[] {
  return [
    paid
      ? { icon: PackageCheck, title: "Payment received", description: "Your order is confirmed and queued at the studio." }
      : {
          icon: MessageCircle,
          title: "We get in touch",
          description: `The studio contacts you on ${order.preferredContact} to confirm the details and arrange payment.`,
        },
    { icon: Sparkles, title: "Handcrafting", description: "Your candles and resin pieces are poured, cured, polished and packed with care." },
    { icon: Truck, title: "Dispatch", description: "Once ready, your parcel goes out with our courier partner and you get tracking updates." },
  ];
}

export function CheckoutSuccess({ order, paid, message }: CheckoutSuccessProps) {
  const settings = useStoreSettings();
  const celebrated = useRef(false);
  const firstName = order.customerName.split(" ")[0];
  const trackHref = `/track?orderId=${encodeURIComponent(order.id)}`;

  useEffect(() => {
    if (celebrated.current) return;
    celebrated.current = true;
    void confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, disableForReducedMotion: true });
  }, []);

  return (
    <Container className="max-w-2xl py-12 sm:py-16">
      <Card padding="lg" className="animate-fade-up space-y-8 text-center">
        <div className="space-y-4">
          <span className="animate-pop-in mx-auto flex size-16 items-center justify-center rounded-full bg-mint-soft text-mint">
            <Check className="size-8" aria-hidden />
          </span>
          <p className="text-caption font-semibold uppercase tracking-[0.18em] text-mint-fg dark:text-mint">
            {paid ? "Order confirmed" : "Order received"}
          </p>
          <h1 className="font-display text-h1 text-foreground sm:text-display">Thank you, {firstName}!</h1>
          <p className="mx-auto max-w-md text-body text-foreground-muted">
            {message} A receipt is on its way to <strong className="font-medium text-foreground">{order.email}</strong>.
          </p>
        </div>

        <dl className="grid gap-4 rounded-lg bg-surface-tint p-5 text-left sm:grid-cols-3">
          <div className="sm:col-span-1">
            <dt className="text-caption text-foreground-muted">Order number</dt>
            <dd className="font-mono text-h4 font-semibold text-foreground">{order.id}</dd>
          </div>
          <div>
            <dt className="text-caption text-foreground-muted">Placed</dt>
            <dd className="text-body font-medium text-foreground">{formatDateTime(order.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-caption text-foreground-muted">Total</dt>
            <dd className="text-body font-medium tabular-nums text-foreground">{formatPrice(order.totalAmount)}</dd>
          </div>
        </dl>

        <section aria-labelledby="next-steps-heading" className="space-y-4 text-left">
          <h2 id="next-steps-heading" className="font-display text-h3 text-foreground">
            What happens next
          </h2>
          <ol className="space-y-4">
            {nextSteps(order, paid).map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-foreground-muted">
                  <step.icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-body font-medium text-foreground">
                    {index + 1}. {step.title}
                  </p>
                  <p className="text-body-sm text-foreground-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <LinkButton href={trackHref} size="lg" leadingIcon={<Truck className="size-4" aria-hidden />}>
            Track your order
          </LinkButton>
          <LinkButton href="/catalogue" variant="secondary" size="lg" leadingIcon={<ShoppingBag className="size-4" aria-hidden />}>
            Continue shopping
          </LinkButton>
        </div>
        <a
          href={whatsappLink(settings.whatsapp, `Hi! I just placed order ${order.id} on your website.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("ghost", "sm")}
        >
          <MessageCircle className="size-4" aria-hidden />
          Questions? Message the studio on WhatsApp
        </a>
      </Card>
    </Container>
  );
}
