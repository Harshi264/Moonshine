import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)} {...props} />;
}

export function PageHeading({ eyebrow, title, description, className }: { eyebrow?: string; title: string; description?: string; className?: string }) {
  return (
    <div className={cn("space-y-3", className)}>
      {eyebrow ? <p className="text-caption font-semibold uppercase tracking-[0.18em] text-coral">{eyebrow}</p> : null}
      <h1 className="font-display text-h1 text-foreground sm:text-display">{title}</h1>
      {description ? <p className="max-w-2xl text-body text-foreground-muted sm:text-base">{description}</p> : null}
    </div>
  );
}
