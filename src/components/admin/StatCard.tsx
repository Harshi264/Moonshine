import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: ReactNode;
  tone?: "default" | "brand" | "mint" | "warning" | "danger";
}

const tones = {
  default: "bg-surface-subtle text-foreground-muted",
  brand: "bg-coral-soft text-coral",
  mint: "bg-mint-soft text-mint-fg dark:text-mint",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
};

export function StatCard({ label, value, hint, icon, tone = "default" }: StatCardProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 shadow-card-soft">
      <div className="flex items-start justify-between gap-3">
        <p className="text-body-sm font-medium text-foreground-muted">{label}</p>
        {icon ? <span className={cn("flex size-8 items-center justify-center rounded-lg", tones[tone])}>{icon}</span> : null}
      </div>
      <p className="mt-2 font-display text-h1 text-foreground tabular-nums">{value}</p>
      {hint ? <p className="mt-1 text-caption text-foreground-muted">{hint}</p> : null}
    </div>
  );
}
