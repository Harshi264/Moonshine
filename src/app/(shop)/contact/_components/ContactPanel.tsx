"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import type { ContactSubjectSlug } from "./contact-form-model";
import { ContactForm, type ContactSent } from "./ContactForm";
import { ContactSuccess } from "./ContactSuccess";

export function ContactPanel({ initialSubject }: { initialSubject: ContactSubjectSlug }) {
  const [sent, setSent] = useState<ContactSent | null>(null);

  if (sent) {
    return <ContactSuccess result={sent.result} name={sent.name} subject={sent.subject} onReset={() => setSent(null)} />;
  }

  return (
    <Card padding="lg">
      <ContactForm initialSubject={initialSubject} onSent={setSent} />
    </Card>
  );
}
