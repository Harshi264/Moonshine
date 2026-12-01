"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { instagramHandle, useStoreSettings } from "@/context/StoreSettingsContext";
import { whatsappLink } from "@/lib/format";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";
import { InstagramIcon } from "./InstagramIcon";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "All products", href: "/catalogue" },
      { label: "Candles", href: "/catalogue?category=candles" },
      { label: "Resin crafts", href: "/catalogue?category=resin-crafts" },
      { label: "Gift sets", href: "/catalogue?category=gift-sets" },
      { label: "New arrivals", href: "/catalogue?category=new-arrivals" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track your order", href: "/track" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/returns" },
      { label: "Candle care", href: "/candle-care" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About us", href: "/about" },
      { label: "Custom orders", href: "/contact" },
      { label: "Write a review", href: "/review" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  const settings = useStoreSettings();
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <BrandMark />
          <p className="max-w-sm text-body text-foreground-muted">{settings.tagline}. Every piece is made by hand in small batches.</p>
          <ul className="space-y-2 text-body-sm text-foreground-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              {settings.address}
            </li>
            <li>
              <a href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-foreground">
                <Phone className="size-4" aria-hidden />
                {settings.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-foreground">
                <Mail className="size-4" aria-hidden />
                {settings.email}
              </a>
            </li>
          </ul>
          <div className="flex gap-2">
            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-9 items-center justify-center rounded-full border border-border text-foreground hover:border-coral hover:text-coral">
              <InstagramIcon className="size-4" />
            </a>
            <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex size-9 items-center justify-center rounded-full border border-border text-foreground hover:border-mint hover:text-mint">
              <MessageCircle className="size-4" aria-hidden />
            </a>
          </div>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title} className="space-y-4">
            <h2 className="text-caption font-semibold uppercase tracking-[0.18em] text-foreground">{column.title}</h2>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-body text-foreground-muted transition-colors hover:text-coral">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-caption text-foreground-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. Made with love in Hyderabad.
          </p>
          <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            {instagramHandle(settings.instagram)}
          </a>
        </Container>
      </div>
    </footer>
  );
}
