import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { FaqItem } from "./FaqItem";

export interface FaqEntry {
  question: string;
  answer: ReactNode;
}

export interface FaqCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  entries: FaqEntry[];
}

export function FaqGroup({ category }: { category: FaqCategory }) {
  const Icon = category.icon;
  const headingId = `${category.id}-heading`;
  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h2 id={headingId} className="flex items-center gap-2.5 font-display text-h3 text-foreground">
        <span className="flex size-8 items-center justify-center rounded-md bg-coral-soft text-coral" aria-hidden>
          <Icon className="size-4" />
        </span>
        {category.title}
      </h2>
      <div className="space-y-3">
        {category.entries.map((entry) => (
          <FaqItem key={entry.question} question={entry.question} answer={entry.answer} />
        ))}
      </div>
    </section>
  );
}
