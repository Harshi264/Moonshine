import { ArrowRight, Flame, Gift, Sparkles } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { Badge } from "@/components/ui/badge";
import { Img } from "@/components/ui/image";
import { LinkButton } from "@/components/ui/link-button";

const HERO_IMAGE = "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1200&q=80";

export function HomeHero() {
  return (
    <section aria-labelledby="home-hero-title" className="bg-brand-wash">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="animate-fade-up space-y-6 text-center lg:text-left">
          <Badge variant="brand" shape="pill" size="md">
            <Sparkles className="size-3.5" aria-hidden />
            Handmade in Hyderabad
          </Badge>
          <h1 id="home-hero-title" className="font-display text-display text-foreground sm:text-5xl">
            Warm ambiance.
            <span className="block text-coral">Handcrafted magic.</span>
          </h1>
          <p className="mx-auto max-w-xl text-body text-foreground-muted sm:text-base lg:mx-0">
            Discover hand-poured soy wax candles and crystal-clear resin crafts, made in small batches to fill your home with calm
            fragrance, rich textures and cozy light.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <LinkButton
              href="/catalogue?category=candles"
              size="lg"
              leadingIcon={<Flame className="size-4" aria-hidden />}
              trailingIcon={<ArrowRight className="size-4" aria-hidden />}
            >
              Shop candles
            </LinkButton>
            <LinkButton href="/catalogue?category=resin-crafts" size="lg" variant="secondary" leadingIcon={<Sparkles className="size-4" aria-hidden />}>
              Shop resin crafts
            </LinkButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Img
            src={HERO_IMAGE}
            alt="Hand-poured soy candles glowing in amber jars"
            className="aspect-[4/5] rounded-lg border border-border shadow-panel"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute -bottom-5 left-4 hidden items-center gap-3 rounded-lg border border-border bg-surface p-4 shadow-panel sm:flex">
            <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow-coral">
              <Gift className="size-5" />
            </span>
            <div>
              <p className="text-body-sm font-semibold text-foreground">Gift hampers</p>
              <p className="text-caption text-foreground-muted">Curated and personalised for you</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
