import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { BulletList } from "../_content/BulletList";
import { ContentPage } from "../_content/ContentPage";
import { PolicySections, type PolicySection } from "../_content/PolicySections";
import { StudioContactDetails } from "../_content/StudioContactDetails";
import { Strong } from "../_content/Strong";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Little Cozy Moonshine collects, uses and protects your personal information, and how online payments stay secure.",
};

const sections: PolicySection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <p>
        The Little Cozy Moonshine (&ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;) makes handcrafted soy wax candles, resin art
        and personalised gift hampers in Hyderabad, Telangana, India. We respect your privacy and are committed to protecting the personal
        information you share with us through this website.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>When you browse the shop, place an order or use our contact form, we collect:</p>
        <BulletList
          items={[
            <>
              <Strong>Contact details:</Strong> your name, phone or WhatsApp number and email
              address.
            </>,
            <>
              <Strong>Delivery information:</Strong> street address, city, state and pincode.
            </>,
            <>
              <Strong>Custom order details:</Strong> names, initials, quotes and reference photos
              you send for personalised bookmarks, coasters or gift hampers.
            </>,
            <>
              <Strong>Technical data:</Strong> browser type, IP address and cookie identifiers,
              used only to keep your cart and to protect the site with rate limiting.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "payment-security",
    title: "Payment security",
    icon: Lock,
    body: (
      <>
        <p>
          All online payments (UPI, credit and debit cards, net banking and wallets) are processed by Razorpay Software Private Limited, an
          RBI-authorised, PCI-DSS Level 1 compliant payment gateway.
        </p>
        <p>
          <Strong>
            We never store or see your card numbers, CVV codes or UPI PINs.
          </Strong>{" "}
          Razorpay protects your financial data with 256-bit AES encryption and tokenisation.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <BulletList
        items={[
          "To make, pack and deliver your candle and resin orders.",
          "To send order receipts, shipping confirmations and courier tracking links by email or WhatsApp.",
          "To answer your contact form messages and custom order requests.",
          "To protect the website from spam, bots and fraudulent transactions.",
        ]}
      />
    ),
  },
  {
    id: "sharing",
    title: "Data sharing and third parties",
    body: (
      <>
        <p>
          We never sell, rent or trade your personal information. We share details only with partners who need them to complete your
          order:
        </p>
        <BulletList
          items={[
            <>
              <Strong>Logistics partners:</Strong> courier companies such as Shiprocket, Delhivery
              and India Post, to deliver your parcel.
            </>,
            <>
              <Strong>Payment gateway:</Strong> Razorpay, to process your payment securely.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: "contact",
    title: "Questions and data requests",
    body: (
      <>
        <p>To ask about this policy, or to have your data corrected or deleted, contact our studio:</p>
        <StudioContactDetails />
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="What we collect, why we collect it, and how we keep it safe."
      meta="Last updated October 2026"
    >
      <PolicySections sections={sections} numbered />
    </ContentPage>
  );
}
