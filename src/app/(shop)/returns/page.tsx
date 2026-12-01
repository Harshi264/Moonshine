import type { Metadata } from "next";
import { BulletList } from "../_content/BulletList";
import { ContentPage } from "../_content/ContentPage";
import { HelpCallout } from "../_content/HelpCallout";
import { HighlightTiles, type Highlight } from "../_content/HighlightTiles";
import { PolicySections, type PolicySection } from "../_content/PolicySections";
import { StoreFactLink } from "../_content/StoreFact";
import { Strong } from "../_content/Strong";

export const metadata: Metadata = {
  title: "Refunds, Returns and Cancellations",
  description: "How we handle transit damage, order cancellations, personalised orders and refunds for handmade candles and resin crafts.",
};

const highlights: Highlight[] = [
  { label: "Transit damage", value: "Free replacement", note: "Send an unboxing video within 48 hours" },
  { label: "Cancellation", value: "Before dispatch", note: "Full refund, started straight away" },
  { label: "Refund time", value: "5 to 7 business days", note: "Back to your bank account or UPI" },
];

const sections: PolicySection[] = [
  {
    id: "damage",
    title: "Items damaged in transit",
    body: (
      <>
        <p>
          Our candles come in delicate glass jars and our resin crafts are fragile, so every parcel is packed with layers of honeycomb foam,
          bubble padding and a rigid box.
        </p>
        <p>If your order still arrives cracked, broken or defective because of courier handling:</p>
        <BulletList
          items={[
            <>
              Record a continuous, unedited{" "}
              <Strong>unboxing video</Strong> while opening the parcel.
            </>,
            <>
              Within <Strong>48 hours</Strong> of delivery, send the video, photos of the damaged
              item and your order ID on WhatsApp to <StoreFactLink name="whatsapp" whatsappMessage="Hi! My order arrived damaged." /> or by
              email to <StoreFactLink name="email" />.
            </>,
            <>
              Once we verify it, we send a <Strong>brand-new replacement</Strong> at no extra
              cost, or a full refund if you prefer.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "cancellation",
    title: "Cancelling an order",
    body: (
      <>
        <p>
          <Strong>Before dispatch:</Strong> you can cancel any standard order free of charge by
          contacting us by phone or WhatsApp before its status changes to &ldquo;Shipped&rdquo;.
        </p>
        <p>
          <Strong>After dispatch:</Strong> once the courier has collected the parcel, the order
          can no longer be cancelled.
        </p>
      </>
    ),
  },
  {
    id: "personalised",
    title: "Personalised and custom orders",
    body: (
      <p>
        Items made to your specification, such as custom names, quotes or colour combinations, personalised resin bookmarks, etched candles
        and custom gift hampers, are made just for you. They cannot be cancelled or returned once we have started making them, except when
        they are damaged in transit.
      </p>
    ),
  },
  {
    id: "refunds",
    title: "Refund timelines",
    body: (
      <p>
        Approved refunds go back to the original payment method (UPI, debit card, credit card or net banking) through Razorpay. They usually
        take <Strong>5 to 7 business days</Strong> to appear, depending on your bank.
      </p>
    ),
  },
];

export default function ReturnsPage() {
  return (
    <ContentPage
      eyebrow="Order support"
      title="Refunds, Returns and Cancellations"
      description="We take great care with every piece we make. If something goes wrong with your delivery, we will put it right."
    >
      <HighlightTiles items={highlights} label="Returns at a glance" />
      <PolicySections sections={sections} numbered />
      <HelpCallout
        title="Need help with an order?"
        description="Tell us what happened and our studio team will sort it out."
        whatsappMessage="Hi! I have an issue with my order."
        contactLabel="Send us a message"
        contactHref="/contact?subject=order"
      />
    </ContentPage>
  );
}
