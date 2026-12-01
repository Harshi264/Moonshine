import type { ReactNode } from "react";

interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ id, eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        {eyebrow ? <p className="text-caption font-semibold uppercase tracking-[0.18em] text-coral">{eyebrow}</p> : null}
        <h2 id={id} className="font-display text-h2 text-foreground sm:text-h1">
          {title}
        </h2>
        {description ? <p className="max-w-2xl text-body text-foreground-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
