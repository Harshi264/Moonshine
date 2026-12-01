import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Droplets, Flower2, Info, Truck } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Product } from "@/types/api";
import { SectionHeader } from "@/components/shop/SectionHeader";

const DEFAULT_SHIPPING = "Every piece is handmade to order and dispatched within 2 to 3 business days.";

interface Spec {
  label: string;
  value: string;
}

function productSpecs(product: Product): Spec[] {
  const specs: { label: string; value: string | null }[] = [
    { label: "Materials", value: product.materials },
    { label: "Dimensions", value: product.dimensions },
    { label: "Weight", value: product.weight },
    { label: "Colours", value: product.colorOptions.length ? product.colorOptions.join(", ") : null },
  ];
  return specs.filter((spec): spec is Spec => Boolean(spec.value));
}

function fragranceNotes(fragranceInfo: string | null): string[] {
  return (fragranceInfo ?? "")
    .split("|")
    .map((note) => note.trim())
    .filter(Boolean);
}

export function ProductDetailsSections({ product }: { product: Product }) {
  const specs = productSpecs(product);
  const notes = fragranceNotes(product.fragranceInfo);

  return (
    <section aria-labelledby="product-details" className="space-y-6">
      <SectionHeader id="product-details" title="Details" />
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {specs.length > 0 ? (
          <DetailCard icon={Info} title="Product details">
            <dl className="divide-y divide-border">
              {specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-3 gap-3 py-2.5 first:pt-0 last:pb-0">
                  <dt className="text-body-sm text-foreground-muted">{spec.label}</dt>
                  <dd className="col-span-2 text-body text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </DetailCard>
        ) : null}
        {notes.length > 0 ? (
          <DetailCard icon={Flower2} title="Fragrance notes">
            <ul className="space-y-2">
              {notes.map((note) => (
                <li key={note} className="flex gap-2 text-body text-foreground">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />
                  {note}
                </li>
              ))}
            </ul>
          </DetailCard>
        ) : null}
        {product.careInstructions ? (
          <DetailCard icon={Droplets} title="Care">
            <p className="whitespace-pre-line text-body text-foreground">{product.careInstructions}</p>
          </DetailCard>
        ) : null}
        <DetailCard icon={Truck} title="Shipping">
          <p className="whitespace-pre-line text-body text-foreground">{product.shippingInfo ?? DEFAULT_SHIPPING}</p>
        </DetailCard>
      </div>
    </section>
  );
}

function DetailCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <Card as="section" padding="md" className="space-y-4">
      <h3 className="flex items-center gap-2 text-h4 text-foreground">
        <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-coral-soft text-coral">
          <Icon className="size-4" />
        </span>
        {title}
      </h3>
      {children}
    </Card>
  );
}
