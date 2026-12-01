"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem<T extends string> {
  value: T;
  label: ReactNode;
  count?: number;
}

interface TabsProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  items: TabItem<T>[];
  className?: string;
}

export function Tabs<T extends string>({ value, onChange, items, className }: TabsProps<T>) {
  return (
    <div role="tablist" className={cn("flex items-center gap-1 overflow-x-auto border-b border-border", className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral",
              active ? "text-foreground" : "text-foreground-muted hover:text-foreground",
            )}
          >
            {item.label}
            {item.count !== undefined ? (
              <span className={cn("rounded-full px-1.5 text-[11px] tabular-nums", active ? "bg-coral-soft text-coral" : "bg-surface-subtle text-foreground-muted")}>
                {item.count}
              </span>
            ) : null}
            {active ? <span aria-hidden className="pointer-events-none absolute inset-x-3 -bottom-px h-0.5 bg-coral" /> : null}
          </button>
        );
      })}
    </div>
  );
}
