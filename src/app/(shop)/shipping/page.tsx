import type { Metadata } from "next";
import { Clock, MapPin, Package, Truck } from "lucide-react";
import { ContentPage } from "../_content/ContentPage";
import { HighlightTiles, type Highlight } from "../_content/HighlightTiles";
import { PolicySections, type PolicySection } from "../_content/PolicySections";
import { StoreFact } from "../_content/StoreFact";
import { TextLink } from "../_content/TextLink";

export const metadata: Metadata = {
  title: "Shipping and Delivery",
  description: "Where we ship in India, how long delivery takes, our free shipping threshold, and how we pack fragile handmade pieces.",
};

const highlights: Highlight[] = [
  {
    label: "Free shipping",
    value: (
      <>
        Above <StoreFact name="freeShippingThreshold" />
      </>
    ),
    note: (
      <>
        A flat <StoreFact name="defaultShippingFee" /> fee applies below that
      </>
    ),
  },
  { label: "Studio processing", value: "1 to 3 days", note: "Cured and inspected before dispatch" },
  { label: "Courier delivery", value: "2 to 5 days", note: "Shiprocket, Delhivery and Bluedart" },
];

interface DeliveryTimeline {
  region: string;
  time: string;
}

const timelines: DeliveryTimeline[] = [
  { region: "Hyderabad and Secunderabad", time: "1 to 2 business days" },
  { region: "South India metro cities", time: "2 to 4 business days" },
  { region: "Other metros and tier 2 cities", time: "3 to 5 business days" },
  { region: "Remote and North-East locations", time: "5 to 7 business days" },
];

const sections: PolicySection[] = [
  {
    id: "coverage",
    title: "Delivery coverage",
    icon: MapPin,
    body: (
      <p>
        We ship to every serviceable pincode in India, including Telangana, Andhra Pradesh, Maharashtra, Karnataka, Tamil Nadu, Delhi NCR
        and all other states and union territories.
      </p>
    ),
  },
  {
    id: "timelines",
    title: "Estimated delivery times",
    icon: Clock,
    body: (
      <>
        <dl className="grid gap-3 sm:grid-cols-2">
          {timelines.map((timeline) => (
            <div key={timeline.region} className="rounded-md border border-border bg-surface-tint px-4 py-3">
              <dt className="text-body-sm text-foreground-muted">{timeline.region}</dt>
              <dd className="text-body font-medium text-foreground">{timeline.time}</dd>
            </div>
          ))}
        </dl>
        <p className="text-body-sm">
          Custom resin bookmarks and personalised gift hampers need an extra 24 to 48 hours of curing time before dispatch.
        </p>
      </>
    ),
  },
  {
    id: "packaging",
    title: "Careful packaging for fragile pieces",
    icon: Package,
    body: (
      <p>
        Candles in glass jars and resin crafts are delicate. We pack them in layers of honeycomb cushioning and bubble padding inside rigid
        corrugated boxes, and label every parcel &ldquo;Fragile, handle with care&rdquo;.
      </p>
    ),
  },
  {
    id: "tracking",
    title: "Tracking your order",
    icon: Truck,
    body: (
      <p>
        As soon as your parcel leaves our studio, we send you an email and a WhatsApp message with your tracking link and courier AWB number.
        You can also check its status any time on the <TextLink href="/track">order tracking page</TextLink>.
      </p>
    ),
  },
];

export default function ShippingPage() {
  return (
    <ContentPage
      eyebrow="Delivery across India"
      title="Shipping and Delivery"
      description="Every candle, resin piece and gift hamper is made by hand and packed with care in our studio."
    >
      <HighlightTiles items={highlights} label="Shipping at a glance" />
      <PolicySections sections={sections} />
    </ContentPage>
  );
}
