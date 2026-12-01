"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonClasses } from "@/components/ui/button-styles";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";
import type { ContactAccepted } from "@/types/api";

interface ContactSuccessProps {
  result: ContactAccepted;
  name: string;
  subject: string;
  onReset: () => void;
}

function followUpMessage(result: ContactAccepted, subject: string): string {
  const reference = result.id ? ` (reference ${result.id})` : "";
  return `Hi! I just sent a message on your website${reference} about: ${subject}.`;
}

export function ContactSuccess({ result, name, subject, onReset }: ContactSuccessProps) {
  const settings = useStoreSettings();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <Card padding="lg" className="space-y-6 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-mint-soft text-mint-fg dark:text-mint" aria-hidden>
        <CheckCircle2 className="size-7" />
      </span>
      <div className="space-y-2">
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-h2 text-foreground focus:outline-none">
          Thank you, {name}
        </h2>
        <p className="mx-auto max-w-md text-body text-foreground-muted">{result.message}</p>
      </div>

      {result.id ? (
        <dl className="mx-auto inline-flex flex-col gap-0.5 rounded-md border border-border bg-surface-tint px-5 py-3">
          <dt className="text-caption font-semibold uppercase tracking-[0.14em] text-foreground-subtle">Reference</dt>
          <dd className="font-mono text-body-sm font-semibold text-foreground">{result.id}</dd>
        </dl>
      ) : null}

      <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <LinkButton href="/catalogue" size="lg" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Continue shopping
        </LinkButton>
        <a
          href={whatsappLink(settings.whatsapp, followUpMessage(result, subject))}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("secondary", "lg")}
        >
          <MessageCircle className="size-4 text-mint" aria-hidden />
          Follow up on WhatsApp
        </a>
        <Button variant="ghost" size="lg" onClick={onReset} leadingIcon={<RotateCcw className="size-4" aria-hidden />}>
          Send another message
        </Button>
      </div>
    </Card>
  );
}
