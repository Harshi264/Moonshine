import { ArrowRight, Tag } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";

export function SalePromo() {
  return (
    <section aria-labelledby="home-sale" className="overflow-hidden rounded-lg border border-border bg-surface-tint shadow-card-soft">
      <div className="flex flex-col gap-6 p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.18em] text-coral">
            <Tag className="size-3.5" aria-hidden />
            Seasonal offers
          </p>
          <h2 id="home-sale" className="font-display text-h2 text-foreground sm:text-h1">
            Selected candles and crafts, now on sale
          </h2>
          <p className="text-body text-foreground-muted">
            Brighten your space or surprise someone you love with scented candles and gold leaf resin pieces at a gentler price.
          </p>
        </div>
        <LinkButton href="/catalogue?category=sale" variant="dark" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Shop the sale
        </LinkButton>
      </div>
    </section>
  );
}
