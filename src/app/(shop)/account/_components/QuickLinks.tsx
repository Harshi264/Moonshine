import Link from "next/link";
import { ChevronRight, Heart, ShoppingBag, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

const LINKS: { href: string; icon: LucideIcon; label: string; description: string }[] = [
  { href: "/catalogue", icon: ShoppingBag, label: "Browse all products", description: "Explore the full collection" },
  { href: "/wishlist", icon: Heart, label: "My wishlist", description: "Pieces saved for later" },
  { href: "/review", icon: Star, label: "Write a review", description: "Share your experience" },
];

export function QuickLinks() {
  return (
    <Card padding="none" className="overflow-hidden">
      <nav aria-label="Quick links">
        <ul className="divide-y divide-border">
          {LINKS.map(({ href, icon: Icon, label, description }) => (
            <li key={href}>
              <Link
                href={href}
                className="spotlight group flex items-center gap-3 p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-foreground-muted">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-medium text-foreground">{label}</span>
                  <span className="block text-caption font-normal text-foreground-muted">{description}</span>
                </span>
                <ChevronRight className="size-4 text-foreground-subtle transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Card>
  );
}
