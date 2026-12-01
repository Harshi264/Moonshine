import type { Metadata } from "next";
import { CreditCard, Flame, Gift, RotateCcw, Truck } from "lucide-react";
import { ContentPage } from "../_content/ContentPage";
import { HelpCallout } from "../_content/HelpCallout";
import { StoreFact, StoreFactLink } from "../_content/StoreFact";
import { TextLink } from "../_content/TextLink";
import { FaqGroup, type FaqCategory } from "./_components/FaqGroup";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about our soy candles, resin decor, custom gift hampers, shipping, payments and damaged deliveries.",
};

const categories: FaqCategory[] = [
  {
    id: "candles",
    title: "Candles and wax",
    icon: Flame,
    entries: [
      {
        question: "What wax do you use in your candles?",
        answer:
          "We use 100% natural, biodegradable, sustainably sourced soy wax. Soy wax burns cleaner, produces no black soot and lasts 30 to 50% longer than commercial paraffin candles. Our wicks are lead-free, unbleached cotton.",
      },
      {
        question: "How long do your soy candles burn?",
        answer:
          "Our standard 180g amber jar candles burn for about 40 to 45 hours, and our 300g glass candles for up to 70 hours. To get the most from yours, trim the wick to 1/4 inch before each lighting.",
      },
      {
        question: "Why does my candle look frosted or bumpy after burning?",
        answer:
          "Frosting and an uneven surface after cooling are signs of pure soy wax with no synthetic paraffin additives. They do not affect the scent or how the candle burns.",
      },
    ],
  },
  {
    id: "custom-orders",
    title: "Custom orders",
    icon: Gift,
    entries: [
      {
        question: "Can I personalise a resin bookmark or coaster set with a name or quote?",
        answer: (
          <>
            Yes. Personalised resin bookmarks and custom coasters are among our bestsellers. Add a name, initials, a wedding date or a
            favourite quote in calligraphy or serif lettering, with gold or silver foil flakes. Send us the details through our{" "}
            <TextLink href="/contact?subject=custom">custom order form</TextLink>.
          </>
        ),
      },
      {
        question: "Do you make bulk hampers for weddings, baby showers or corporate events?",
        answer: (
          <>
            Yes. We put together hampers with custom scented candles, resin coasters, match jars and personalised greeting cards in wooden
            boxes or rigid kraft crates. Bulk discounts start at 15 units. Message us on WhatsApp at{" "}
            <StoreFactLink name="whatsapp" whatsappMessage="Hi! Could you share your bulk gifting catalogue?" /> for our bulk catalogue.
          </>
        ),
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping and delivery",
    icon: Truck,
    entries: [
      {
        question: "How long does delivery take in India?",
        answer: (
          <>
            Ready-to-ship products leave our studio within 1 to 2 business days. Our courier partners (Shiprocket, Delhivery and Bluedart)
            deliver in 1 to 2 days within Hyderabad, 2 to 4 days in South India and 3 to 5 days across the rest of India. You will get
            tracking updates by SMS or WhatsApp once your order ships. See our <TextLink href="/shipping">shipping policy</TextLink> for
            details.
          </>
        ),
      },
      {
        question: "Is shipping free?",
        answer: (
          <>
            Shipping is free on all orders above <StoreFact name="freeShippingThreshold" className="font-medium text-foreground" /> across
            India. Orders below that carry a flat <StoreFact name="defaultShippingFee" className="font-medium text-foreground" /> delivery
            fee.
          </>
        ),
      },
    ],
  },
  {
    id: "payments",
    title: "Payments and security",
    icon: CreditCard,
    entries: [
      {
        question: "Which payment methods do you accept?",
        answer:
          "We accept all major Indian payment options through the Razorpay secure gateway: Google Pay, PhonePe, Paytm, BHIM UPI, credit and debit cards (Visa, Mastercard and RuPay), net banking with 50+ banks, and wallets. You can also place an order request and confirm pay on delivery with us on WhatsApp.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns and damages",
    icon: RotateCcw,
    entries: [
      {
        question: "What if my candle or resin piece arrives broken?",
        answer: (
          <>
            We pack every parcel with layers of bubble wrap inside a rigid box. If something is still damaged in transit, record an unboxing
            video and send it to us on WhatsApp at{" "}
            <StoreFactLink name="whatsapp" whatsappMessage="Hi! My order arrived damaged." /> within 48 hours. We will send a free
            replacement straight away. Read our <TextLink href="/returns">returns policy</TextLink> for the full process.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <ContentPage
      eyebrow="Help centre"
      title="Frequently Asked Questions"
      description="Everything you need to know about our handmade soy candles, resin decor, custom gift hampers and delivery."
    >
      <div className="space-y-10">
        {categories.map((category) => (
          <FaqGroup key={category.id} category={category} />
        ))}
      </div>
      <HelpCallout
        title="Still have a question?"
        description="Looking for scent suggestions or a quote for corporate gifting? We are always happy to chat."
        whatsappMessage="Hi! I have a question about your candles and crafts."
        contactLabel="Send us a message"
      />
    </ContentPage>
  );
}
