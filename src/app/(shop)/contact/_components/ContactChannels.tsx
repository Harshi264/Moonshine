"use client";

import type { ComponentType } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/shop/InstagramIcon";
import { Card } from "@/components/ui/card";
import { instagramHandle, useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";
import { formatPhoneNumber, telHref } from "../../_content/store-facts";

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  note?: string;
  href?: string;
  external?: boolean;
  icon: ComponentType<{ className?: string }>;
}

function ChannelValue({ channel }: { channel: ContactChannel }) {
  if (!channel.href) return <p className="text-body font-medium text-foreground">{channel.value}</p>;
  return (
    <a
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      className="break-words rounded-sm text-body font-medium text-foreground underline-offset-4 hover:text-coral hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      {channel.value}
    </a>
  );
}

export function ContactChannels() {
  const settings = useStoreSettings();
  const channels: ContactChannel[] = [
    {
      id: "phone",
      label: "Phone",
      value: formatPhoneNumber(settings.phone),
      note: "Monday to Saturday, 10:00 AM to 7:30 PM IST",
      href: telHref(settings.phone),
      icon: Phone,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: formatPhoneNumber(settings.whatsapp),
      note: "Fastest replies for orders and hampers",
      href: whatsappLink(settings.whatsapp, `Hi! I have a question about ${settings.businessName}.`),
      external: true,
      icon: MessageCircle,
    },
    { id: "email", label: "Email", value: settings.email, href: `mailto:${settings.email}`, icon: Mail },
    {
      id: "instagram",
      label: "Instagram",
      value: instagramHandle(settings.instagram),
      note: "Daily pours and behind-the-scenes videos",
      href: settings.instagram,
      external: true,
      icon: InstagramIcon,
    },
    { id: "address", label: "Studio address", value: settings.address, note: "Every piece is handmade and shipped from our studio", icon: MapPin },
  ];

  return (
    <div className="space-y-4">
      <Card as="section" padding="none" aria-labelledby="contact-channels-heading">
        <h2 id="contact-channels-heading" className="border-b border-border px-5 py-4 font-display text-h3 text-foreground sm:px-6">
          Reach the studio
        </h2>
        <ul className="divide-y divide-border">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <li key={channel.id} className="flex gap-4 px-5 py-4 sm:px-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-coral-soft text-coral" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-caption font-semibold uppercase tracking-[0.14em] text-foreground-subtle">{channel.label}</p>
                  <ChannelValue channel={channel} />
                  {channel.note ? <p className="text-body-sm text-foreground-muted">{channel.note}</p> : null}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="flex gap-3 rounded-lg border border-border bg-surface-tint p-5">
        <Clock className="mt-0.5 size-4 shrink-0 text-coral" aria-hidden />
        <div className="space-y-1">
          <p className="text-body font-semibold text-foreground">We reply within 24 hours</p>
          <p className="text-body-sm text-foreground-muted">
            We read and answer every message personally. For urgent orders or wedding gifts, message us on WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
