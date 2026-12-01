"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";

interface HelpCalloutProps {
  title: string;
  description: string;
  whatsappMessage: string;
  contactLabel: string;
  contactHref?: string;
}

export function HelpCallout({ title, description, whatsappMessage, contactLabel, contactHref = "/contact" }: HelpCalloutProps) {
  const settings = useStoreSettings();
  return (
    <Card as="section" padding="lg" aria-labelledby="help-callout-heading" className="space-y-5 bg-surface-tint">
      <div className="space-y-2">
        <h2 id="help-callout-heading" className="font-display text-h3 text-foreground sm:text-h2">
          {title}
        </h2>
        <p className="text-body text-foreground-muted">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <LinkButton href={contactHref} size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          {contactLabel}
        </LinkButton>
        <a
          href={whatsappLink(settings.whatsapp, whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("secondary", "lg")}
        >
          <MessageCircle className="size-4 text-mint" aria-hidden />
          Chat on WhatsApp
        </a>
      </div>
    </Card>
  );
}
