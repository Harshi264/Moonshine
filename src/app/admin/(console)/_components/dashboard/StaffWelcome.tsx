import Link from "next/link";
import { ArrowRight, Boxes, Inbox, ShoppingBag, Star, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface QuickLink {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

const QUICK_LINKS: QuickLink[] = [
  { href: "/admin/orders", label: "Orders", description: "Confirm, prepare and ship what customers bought.", icon: ShoppingBag },
  { href: "/admin/messages", label: "Messages", description: "Answer questions and custom order requests.", icon: Inbox },
  { href: "/admin/reviews", label: "Reviews", description: "Approve or hide new customer reviews.", icon: Star },
  { href: "/admin/inventory", label: "Inventory", description: "Update stock after a pour or a restock.", icon: Boxes },
];

export function StaffWelcome() {
  return (
    <section aria-labelledby="quick-links-heading" className="space-y-4">
      <h2 id="quick-links-heading" className="font-display text-h3 text-foreground">
        Where to next?
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {QUICK_LINKS.map(({ href, label, description, icon: Icon }) => (
          <Link key={href} href={href} className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            <Card interactive className="flex h-full items-start gap-4">
              <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-coral-soft text-coral-fg dark:text-coral">
                <Icon className="size-[18px]" />
              </span>
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex items-center gap-1.5 font-display text-h4 text-foreground">
                  {label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="block text-body-sm text-foreground-muted">{description}</span>
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
