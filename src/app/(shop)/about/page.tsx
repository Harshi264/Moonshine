import type { Metadata } from "next";
import { ArrowRight, Flame, Heart, Leaf, Sparkles } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { LinkButton } from "@/components/ui/link-button";
import { InstagramFollowLink } from "./_components/InstagramFollowLink";
import { ValueCards, type StudioValue } from "./_components/ValueCards";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind The Little Cozy Moonshine, a small Hyderabad studio hand-pouring soy wax candles and casting botanical resin crafts.",
};

const STORY_IMAGE = "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80";

const storyParagraphs = [
  "What began as a love of quiet evenings and warm light grew into our small handmade brand. We believe home fragrance should be pure, eco-friendly and free from paraffin wax.",
  "Every candle is poured in small batches with 100% natural soy wax, cotton wicks and phthalate-free fragrance oils. Every resin coaster, tray and bookmark is cast by hand with real pressed botanicals and gold leaf accents.",
];

const studioValues: StudioValue[] = [
  {
    title: "Clean, eco-friendly burn",
    description: "Our candles burn without soot and last up to 50% longer than traditional candles, filling your room with a gentle, soothing scent.",
    icon: Flame,
  },
  {
    title: "Made by hand",
    description: "No two pieces are the same. Each resin craft features real dried flowers, gold leaf and its own flowing resin patterns.",
    icon: Sparkles,
  },
  {
    title: "A personal touch",
    description: "We love making custom pieces for birthdays, weddings, anniversaries and corporate hampers, personalised with names.",
    icon: Heart,
  },
];

export default function AboutPage() {
  return (
    <Container className="space-y-14 py-10 sm:space-y-20 sm:py-14">
      <PageHeading
        eyebrow="Our story"
        title="Handcrafted with love in Hyderabad"
        description="The Little Cozy Moonshine is a small studio making hand-poured soy wax candles and botanical resin crafts that bring warmth and calm to everyday homes."
      />

      <section aria-labelledby="why-we-started" className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <Img src={STORY_IMAGE} alt="Soy wax being poured into a candle jar" className="aspect-square rounded-lg border border-border shadow-card-soft" sizes="(max-width: 768px) 100vw, 50vw" priority />
        <div className="max-w-prose space-y-4">
          <h2 id="why-we-started" className="font-display text-h2 text-foreground sm:text-h1">
            Why we started
          </h2>
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-foreground-muted sm:text-base sm:leading-7">
              {paragraph}
            </p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2" aria-label="What we use">
            <li>
              <Badge variant="success" size="md" shape="pill">
                <Leaf className="size-3.5" aria-hidden />
                100% soy wax
              </Badge>
            </li>
            <li>
              <Badge variant="brand" size="md" shape="pill">
                <Sparkles className="size-3.5" aria-hidden />
                Hand-poured resin
              </Badge>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="our-promise" className="space-y-6">
        <h2 id="our-promise" className="font-display text-h2 text-foreground">
          What we promise
        </h2>
        <ValueCards values={studioValues} />
      </section>

      <Card as="section" padding="lg" aria-labelledby="visit-studio" className="space-y-5 bg-surface-tint text-center">
        <h2 id="visit-studio" className="font-display text-h2 text-foreground sm:text-h1">
          Follow along with the studio
        </h2>
        <p className="mx-auto max-w-md text-body text-foreground-muted">
          We share our daily pours and behind-the-scenes process videos on Instagram.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/catalogue" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
            Explore the shop
          </LinkButton>
          <InstagramFollowLink />
        </div>
      </Card>
    </Container>
  );
}
