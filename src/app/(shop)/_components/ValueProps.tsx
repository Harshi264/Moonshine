"use client";

import type { LucideIcon } from "lucide-react";
import { Flame, Layers, PenLine, Truck } from "lucide-react";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { formatPrice } from "@/lib/format";

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ValueProps() {
  const { freeShippingThreshold } = useStoreSettings();
  const items: ValueProp[] = [
    { icon: Flame, title: "Hand-poured soy wax", description: "100% natural soy wax, cotton wicks and phthalate-free fragrance oils." },
    { icon: Layers, title: "Small batches", description: "Poured, set and finished by hand in small runs, so every piece is a little unique." },
    { icon: PenLine, title: "Custom orders", description: "Names, colours, messages and hampers made to order for your occasion." },
    { icon: Truck, title: `Free delivery over ${formatPrice(freeShippingThreshold)}`, description: "Packed with care and shipped across India." },
  ];

  return (
    <section aria-label="Why shop with us">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-4 rounded-lg border border-border bg-surface p-5 shadow-card-soft">
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-coral-soft text-coral">
              <Icon className="size-5" />
            </span>
            <div className="space-y-1">
              <h3 className="text-h4 text-foreground">{title}</h3>
              <p className="text-body-sm text-foreground-muted">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
