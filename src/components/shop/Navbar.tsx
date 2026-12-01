"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Heart, Menu, MessageCircle, Phone, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { instagramHandle, useStoreSettings } from "@/context/StoreSettingsContext";
import { useWishlist } from "@/context/WishlistContext";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/cn";
import { formatPrice, whatsappLink } from "@/lib/format";
import { BrandMark } from "./BrandMark";
import { Container } from "./Container";
import { InstagramIcon } from "./InstagramIcon";

const NAV_LINKS = [
  { label: "Shop all", href: "/catalogue" },
  { label: "Candles", href: "/catalogue?category=candles" },
  { label: "Resin crafts", href: "/catalogue?category=resin-crafts" },
  { label: "Gift sets", href: "/catalogue?category=gift-sets" },
  { label: "Sale", href: "/catalogue?category=sale" },
  { label: "Track order", href: "/track" },
  { label: "Custom orders", href: "/contact" },
];

function IconLink({ href, label, count, children }: { href: string; label: string; count?: number; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={count ? `${label} (${count})` : label}
      className="spotlight relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
    >
      {children}
      {count ? (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-coral px-1 text-[10px] font-bold text-white ring-2 ring-surface">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const settings = useStoreSettings();
  const hydrated = useHydrated();
  const cart = useCart();
  const wishlist = useWishlist();
  const auth = useCustomerAuth();
  const itemCount = hydrated ? cart.itemCount : 0;
  const wishlistCount = hydrated ? wishlist.count : 0;
  const customer = hydrated ? auth.customer : null;
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const currentHref = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
  const isActive = (href: string) => (href.includes("?") ? currentHref === href : pathname === href && !searchParams.get("category"));

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    router.push(`/catalogue?search=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="bg-foreground text-background">
        <Container className="flex h-9 items-center justify-center gap-6 text-caption lg:justify-between">
          <p className="flex items-center gap-2">
            <Sparkles className="size-3.5 text-coral" aria-hidden />
            Hand-poured in Hyderabad · Free shipping over {formatPrice(settings.freeShippingThreshold)}
          </p>
          <div className="hidden items-center gap-5 lg:flex">
            <a href={`tel:${settings.phone}`} className="flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100">
              <Phone className="size-3" aria-hidden />
              {settings.phone}
            </a>
            <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100">
              <MessageCircle className="size-3" aria-hidden />
              WhatsApp
            </a>
            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100">
              <InstagramIcon className="size-3" />
              {instagramHandle(settings.instagram)}
            </a>
          </div>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex size-10 items-center justify-center rounded-full text-foreground hover:bg-surface-subtle lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
          <BrandMark />
        </div>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-2 text-body font-medium transition-colors",
                isActive(link.href) ? "bg-coral-soft text-coral" : "text-foreground-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label="Search products"
            aria-expanded={searchOpen}
            className="spotlight flex size-10 items-center justify-center rounded-full text-foreground hover:bg-surface-subtle"
          >
            <Search className="size-5" aria-hidden />
          </button>
          <IconLink href={customer ? "/account" : "/login"} label={customer ? `Account, ${customer.name}` : "Sign in"}>
            <User className={cn("size-5", customer && "text-coral")} aria-hidden />
          </IconLink>
          <IconLink href="/wishlist" label="Wishlist" count={wishlistCount}>
            <Heart className="size-5" aria-hidden />
          </IconLink>
          <IconLink href="/cart" label="Cart" count={itemCount}>
            <ShoppingBag className="size-5" aria-hidden />
          </IconLink>
        </div>
      </Container>

      {searchOpen ? (
        <div className="animate-reveal border-t border-border bg-surface">
          <Container className="py-3">
            <form onSubmit={submitSearch} role="search" className="relative mx-auto flex max-w-xl items-center">
              <Search className="pointer-events-none absolute left-3.5 size-4 text-foreground-muted" aria-hidden />
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search candles, coasters, gift hampers…"
                aria-label="Search products"
                className="h-11 w-full rounded-full border border-input-border bg-input-bg pl-10 pr-24 text-body text-foreground placeholder:text-foreground-subtle focus:border-coral focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              />
              <button type="submit" className="absolute right-1.5 h-8 rounded-full bg-coral px-4 text-body-sm font-medium text-white hover:bg-coral-hover">
                Search
              </button>
            </form>
          </Container>
        </div>
      ) : null}

      {menuOpen ? (
        <div className="animate-reveal border-t border-border bg-surface lg:hidden">
          <Container className="space-y-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-body font-medium",
                  isActive(link.href) ? "bg-coral-soft text-coral" : "text-foreground hover:bg-surface-subtle",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-border pt-3">
              <Link href={customer ? "/account" : "/login"} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-3 py-2 text-body font-medium text-coral">
                <User className="size-4" aria-hidden />
                {customer ? `My account (${customer.name})` : "Sign in"}
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
