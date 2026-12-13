import Link from "next/link";
import { cn } from "@/lib/cn";
import { BrandLogo } from "./BrandLogo";

export function BrandMark({ href = "/", subtitle = "Handmade studio", compact = false }: { href?: string; subtitle?: string; compact?: boolean }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 transition-opacity hover:opacity-90">
      <BrandLogo className={compact ? "size-10" : "size-11 sm:size-12"} />
      <span className="flex flex-col leading-tight">
        <span className={cn("font-display font-semibold text-foreground", compact ? "text-h4" : "text-lg sm:text-xl")}>The Little Cozy Moonshine</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground-muted">{subtitle}</span>
      </span>
    </Link>
  );
}
