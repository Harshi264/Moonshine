"use client";

import { MessageCircle, PenLine } from "lucide-react";
import { InstagramIcon } from "@/components/shop/InstagramIcon";
import { buttonClasses } from "@/components/ui/button-styles";
import { LinkButton } from "@/components/ui/link-button";
import { instagramHandle, useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";

const CUSTOM_ORDER_MESSAGE = "Hi! I'd like to ask about a custom order.";

export function CustomOrderCta() {
  const settings = useStoreSettings();
  const handle = instagramHandle(settings.instagram);

  return (
    <section aria-label="Custom orders and Instagram" className="grid gap-4 sm:gap-6 lg:grid-cols-5">
      <div className="space-y-5 rounded-lg border border-border bg-surface p-6 shadow-card-soft sm:p-8 lg:col-span-3">
        <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow-coral">
          <PenLine className="size-5" />
        </span>
        <div className="space-y-2">
          <h2 className="font-display text-h2 text-foreground">Have something special in mind?</h2>
          <p className="max-w-xl text-body text-foreground-muted">
            Personalised names, wedding favours, corporate gifting or a hamper built around a theme. Tell us what you are dreaming
            of and we will make it by hand.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(settings.whatsapp, CUSTOM_ORDER_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("dark", "lg")}
          >
            <MessageCircle className="size-4" aria-hidden />
            Chat on WhatsApp
          </a>
          <LinkButton href="/contact" variant="secondary" size="lg">
            Send us a message
          </LinkButton>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 rounded-lg border border-border bg-surface-tint p-6 shadow-card-soft sm:p-8 lg:col-span-2">
        <div className="space-y-2">
          <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-coral-soft text-coral">
            <InstagramIcon className="size-5" />
          </span>
          <h2 className="font-display text-h2 text-foreground">Follow along on Instagram</h2>
          <p className="text-body text-foreground-muted">Behind-the-scenes pours, resin reveals and first looks at new releases.</p>
        </div>
        <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "lg")}>
          <InstagramIcon className="size-4" />
          {handle || "Instagram"}
        </a>
      </div>
    </section>
  );
}
