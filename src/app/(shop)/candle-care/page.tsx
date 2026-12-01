import type { Metadata } from "next";
import { ArrowRight, Flame, Gem, TriangleAlert } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { ContentPage } from "../_content/ContentPage";
import { ContentSection } from "../_content/ContentSection";
import { CareSteps, type CareStep } from "./_components/CareSteps";
import { SafetyRules, type SafetyRule } from "./_components/SafetyRules";

export const metadata: Metadata = {
  title: "Candle Care and Safety",
  description: "How to burn soy wax candles for the best scent, a clean burn and a safe home, plus how to look after resin pieces.",
};

const candleSteps: CareStep[] = [
  {
    title: "Make the first burn count",
    description:
      "Burn a new candle for 2 to 3 hours, until the melted wax reaches the edge of the jar. Soy wax has a memory, so this first full melt prevents tunnelling and keeps every later burn even.",
  },
  {
    title: "Trim the wick to 1/4 inch",
    description:
      "Before every lighting, trim the cotton wick to about 1/4 inch (6 mm). This stops tall, flickering flames, mushrooming and soot, and gives a calm, clean, longer-lasting burn.",
  },
  {
    title: "Keep away from drafts",
    description:
      "Burn candles away from open windows, ceiling fans, air conditioners and busy walkways. Moving air makes the candle burn fast and unevenly, smoke, and spread less scent.",
  },
  {
    title: "Burn for no more than 4 hours",
    description:
      "Longer sessions can overheat the jar and burn off the fragrance oils too quickly. Put the candle out, let it cool for 2 hours, trim the wick and relight.",
  },
  {
    title: "Store somewhere cool and dark",
    description:
      "Natural soy wax is sensitive to heat and sunlight. Keep unused candles lidded in a cool, dark cupboard to protect their phthalate-free fragrance oils.",
  },
];

const safetyRules: SafetyRule[] = [
  { title: "Never leave a flame unattended", detail: "Always put the candle out when you leave the room or go to sleep." },
  { title: "Keep away from children and pets", detail: "Place candles on a high, sturdy surface out of reach of paws and curious hands." },
  { title: "Use a heat-resistant base", detail: "Stand the candle on a coaster, tray or plate to protect furniture from heat." },
  { title: "Stop at 1/2 inch of wax", detail: "Stop burning when 1/2 inch of wax is left so the jar does not crack from heat." },
];

export default function CandleCarePage() {
  return (
    <ContentPage
      eyebrow="Care guide"
      title="Candle Care and Safety"
      description="Simple habits that get the longest burn, the best scent and a safe glow from your soy candles and resin pieces."
    >
      <section aria-labelledby="candle-steps-heading" className="space-y-4">
        <h2 id="candle-steps-heading" className="flex items-center gap-2.5 font-display text-h2 text-foreground">
          <Flame className="size-5 text-coral" aria-hidden />
          Burning your candle
        </h2>
        <CareSteps steps={candleSteps} label="Candle care steps" />
      </section>

      <ContentSection id="safety" title="Candle safety rules" icon={TriangleAlert}>
        <SafetyRules rules={safetyRules} />
      </ContentSection>

      <ContentSection id="resin-care" title="Caring for resin pieces" icon={Gem}>
        <p>
          Wipe resin coasters, bookmarks and vanity trays gently with a soft, damp microfibre cloth. Avoid harsh chemicals, alcohol wipes,
          microwaves, dishwashers and temperatures above 60°C.
        </p>
      </ContentSection>

      <div className="flex justify-center">
        <LinkButton href="/catalogue?category=candles" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Shop soy candles
        </LinkButton>
      </div>
    </ContentPage>
  );
}
