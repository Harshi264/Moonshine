import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ContentSectionProps {
  id: string;
  title: string;
  number?: number;
  icon?: LucideIcon;
  children: ReactNode;
}

export function ContentSection({ id, title, number, icon: Icon, children }: ContentSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <Card as="section" padding="lg" aria-labelledby={headingId} className="space-y-4">
      <h2 id={headingId} className="flex items-center gap-3 font-display text-h3 text-foreground sm:text-h2">
        {Icon ? (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-coral-soft text-coral" aria-hidden>
            <Icon className="size-4" />
          </span>
        ) : null}
        <span>
          {number !== undefined ? <span className="mr-2 tabular-nums text-coral">{number}.</span> : null}
          {title}
        </span>
      </h2>
      <div className="space-y-3 text-body text-foreground-muted sm:text-base sm:leading-7">{children}</div>
    </Card>
  );
}
