import type { Metadata } from "next";
import { Container, PageHeading } from "@/components/shop/Container";
import { ContactChannels } from "./_components/ContactChannels";
import { ContactPanel } from "./_components/ContactPanel";
import { parseContactSubject } from "./_components/contact-form-model";

export const metadata: Metadata = {
  title: "Contact and Custom Orders",
  description:
    "Ask about scents, custom resin bookmarks, wedding favours or corporate hampers. Message our Hyderabad studio by phone, WhatsApp, email or the contact form.",
};

interface ContactPageProps {
  searchParams: Promise<{ subject?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { subject } = await searchParams;
  const initialSubject = parseContactSubject(subject);

  return (
    <Container className="space-y-10 py-10 sm:py-14">
      <PageHeading
        eyebrow="Contact and custom orders"
        title="Get in touch with our studio"
        description="Have a question about scents, custom resin bookmarks, wedding favours or corporate hampers? We would love to make something special for you."
      />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        <ContactChannels />
        <ContactPanel key={initialSubject} initialSubject={initialSubject} />
      </div>
    </Container>
  );
}
