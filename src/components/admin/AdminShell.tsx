"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, Flame, LogOut, Menu, X } from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { cn } from "@/lib/cn";
import { ADMIN_NAV } from "./nav";

const ROLE_LABELS = { OWNER: "Owner", MANAGER: "Manager", STAFF: "Staff" } as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, signOut, can } = useAdminAuth();
  const [navOpen, setNavOpen] = useState(false);

  const logOut = async () => {
    await signOut();
    router.replace("/admin/login");
  };

  const brand = (
    <Link href="/admin" className="flex items-center gap-2.5 px-1 transition-opacity hover:opacity-80">
      <span aria-hidden className="flex size-9 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow-coral">
        <Flame className="size-[18px]" />
      </span>
      <span className="font-display text-h4 font-semibold text-foreground">
        Moonshine <span className="font-sans text-body font-normal text-foreground-muted">studio</span>
      </span>
    </Link>
  );

  const nav = (
    <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto" aria-label="Admin sections">
      {ADMIN_NAV.filter((item) => can(...item.roles)).map(({ label, href, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setNavOpen(false)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-body font-semibold transition-colors",
              active ? "bg-coral-soft text-coral" : "spotlight text-foreground-muted hover:text-foreground",
            )}
          >
            <Icon className="size-[18px] shrink-0" aria-hidden />
            <span className="flex-1 truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );

  const accountCard = (
    <div className="space-y-2">
      <Link href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-body-sm text-foreground-muted hover:text-foreground">
        <ExternalLink className="size-4" aria-hidden />
        View storefront
      </Link>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-surface p-2 shadow-card-soft">
        <Link
          href="/admin/account"
          onClick={() => setNavOpen(false)}
          className="flex min-w-0 flex-1 items-center gap-2 rounded-lg p-0.5 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-gradient text-body-sm font-semibold text-white">
            {admin?.name.slice(0, 1).toUpperCase() ?? "A"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-body-sm font-semibold text-foreground">{admin?.name}</span>
            <span className="block truncate text-caption text-foreground-muted">{admin ? ROLE_LABELS[admin.role] : "Account"}</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => void logOut()}
          aria-label="Log out"
          className="rounded-md p-1.5 text-foreground-subtle transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <LogOut className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-tint/40">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col gap-5 border-r border-border bg-surface px-4 py-5 lg:flex">
        {brand}
        {nav}
        {accountCard}
      </aside>

      {navOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={() => setNavOpen(false)} className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
          <aside className="animate-reveal absolute inset-y-0 left-0 flex w-[260px] flex-col gap-5 border-r border-border bg-surface px-4 py-5">
            <div className="flex items-center justify-between">
              {brand}
              <button type="button" onClick={() => setNavOpen(false)} aria-label="Close menu" className="rounded-md p-1.5 text-foreground-muted hover:bg-surface-subtle">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {nav}
            {accountCard}
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setNavOpen(true)} aria-label="Open menu" className="rounded-md p-1.5 text-foreground hover:bg-surface-subtle">
            <Menu className="size-5" aria-hidden />
          </button>
          {brand}
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
