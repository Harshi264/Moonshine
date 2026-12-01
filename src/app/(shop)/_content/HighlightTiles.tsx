import type { ReactNode } from "react";

export interface Highlight {
  label: string;
  value: ReactNode;
  note: ReactNode;
}

export function HighlightTiles({ items, label }: { items: Highlight[]; label: string }) {
  return (
    <ul aria-label={label} className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item.label} className="space-y-1.5 rounded-lg border border-border bg-surface-tint p-5">
          <p className="text-caption font-semibold uppercase tracking-[0.14em] text-coral">{item.label}</p>
          <p className="font-display text-h3 text-foreground">{item.value}</p>
          <p className="text-body-sm text-foreground-muted">{item.note}</p>
        </li>
      ))}
    </ul>
  );
}
