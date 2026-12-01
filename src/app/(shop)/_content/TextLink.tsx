import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const textLinkClasses =
  "rounded-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn(textLinkClasses, className)}>
      {children}
    </Link>
  );
}
