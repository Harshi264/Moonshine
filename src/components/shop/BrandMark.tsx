import Link from "next/link";
import { Flame } from "lucide-react";
import { cn } from "@/lib/cn";

export function BrandMark({ href = "/", subtitle = "Handmade studio", compact = false }: { href?: string; subtitle?: string; compact?: boolean }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 transition-opacity hover:opacity-90">
      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow-coral">
        <Flame className="size-5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className={cn("font-display font-semibold text-foreground", compact ? "text-h4" : "text-lg sm:text-xl")}>The Little Cozy Moonshine</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground-muted">{subtitle}</span>
      </span>
    </Link>
  );
}
