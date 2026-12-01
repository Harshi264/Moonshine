import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function FaqItem({ question, answer }: { question: string; answer: ReactNode }) {
  return (
    <details className="group rounded-lg border border-border bg-surface shadow-card-soft transition-colors open:border-border-strong">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="text-h4 text-foreground">{question}</span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-foreground-muted" aria-hidden>
          <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <div className="border-t border-border px-4 pb-5 pt-4 text-body text-foreground-muted sm:px-5 sm:leading-7">{answer}</div>
    </details>
  );
}
