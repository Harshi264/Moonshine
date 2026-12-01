import type { ReactNode } from "react";

interface FormSectionProps {
  id: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}

export function FormSection({ id, title, description, actions, children }: FormSectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-24 rounded-lg border border-border bg-surface p-5 shadow-card-soft sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 id={titleId} className="font-display text-h3 text-foreground">
            {title}
          </h2>
          {description ? <p className="text-body-sm text-foreground-muted">{description}</p> : null}
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}
