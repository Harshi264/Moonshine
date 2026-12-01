import type { Metadata } from "next";
import { BulletList } from "../_content/BulletList";
import { ContentPage } from "../_content/ContentPage";
import { PolicySections, type PolicySection } from "../_content/PolicySections";
import { StudioContactDetails } from "../_content/StudioContactDetails";
import { TextLink } from "../_content/TextLink";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that govern buying handcrafted soy candles, resin crafts and custom hampers from The Little Cozy Moonshine.",
};

const sections: PolicySection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: (
      <p>
        By browsing, using or buying from this website (thelittlecozymoonshine.in or affiliated domains), you agree to these Terms and
        Conditions, our <TextLink href="/privacy">Privacy Policy</TextLink>, and our <TextLink href="/shipping">Shipping</TextLink> and{" "}
        <TextLink href="/returns">Refund</TextLink> policies.
      </p>
    ),
  },
  {
    id: "handmade",
    title: "Handmade nature of our products",
    body: (
      <>
        <p>
          Every candle is hand-poured with natural soy wax and lead-free cotton wicks. Every resin bookmark, coaster and vanity tray is
          made individually with dried botanicals and gold or silver flakes.
        </p>
        <p>
          Because each piece is made by hand rather than mass-produced, small variations in petal placement, colour or surface frosting on
          pure soy wax are natural characteristics of handmade work and are not defects.
        </p>
      </>
    ),
  },
  {
    id: "pricing",
    title: "Pricing, orders and payment",
    body: (
      <BulletList
        items={[
          "All prices are in Indian Rupees (INR) and include all applicable taxes.",
          "We may change prices or discontinue products at any time without prior notice.",
          "Online payments are processed securely through Razorpay. Your transaction is also subject to the rules of the payment gateway and your issuing bank.",
          "If an order is placed at a price shown in error, we may cancel it and issue a full refund.",
        ]}
      />
    ),
  },
  {
    id: "safety",
    title: "Product use and candle safety",
    body: (
      <>
        <p>Candles involve an open flame. By buying from us you accept responsibility for using them safely:</p>
        <BulletList
          items={[
            "Never leave a burning candle unattended. Keep candles out of reach of children and pets.",
            "Trim the wick to 1/4 inch before each burn to prevent soot and flickering.",
            "Burn on a stable, heat-resistant surface away from curtains, drafts and anything flammable.",
            "Resin items such as coasters and vanity trays are for decorative and home use. Do not expose them to temperatures above 60°C or put them in a dishwasher or microwave.",
          ]}
        />
        <p>
          See our <TextLink href="/candle-care">candle care guide</TextLink> for more.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <p>
        All website designs, branding, logos, product photographs, text and graphics belong to The Little Cozy Moonshine. Reproducing,
        copying or using them commercially without our written consent is prohibited.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and jurisdiction",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute arising from or related to them is subject to the exclusive jurisdiction
        of the competent courts in Hyderabad, Telangana, India.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact information",
    body: <StudioContactDetails addressLabel="Registered address" />,
  },
];

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Terms and Conditions"
      description="The agreement between you and our studio when you shop with us."
      meta="Effective October 2026"
    >
      <PolicySections sections={sections} numbered />
    </ContentPage>
  );
}
