import { ShieldCheck } from "lucide-react";

export interface SafetyRule {
  title: string;
  detail: string;
}

export function SafetyRules({ rules }: { rules: SafetyRule[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {rules.map((rule) => (
        <li key={rule.title} className="flex gap-3 rounded-md border border-border bg-surface-tint p-4">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-coral" aria-hidden />
          <p className="text-body text-foreground-muted">
            <span className="font-semibold text-foreground">{rule.title}.</span> {rule.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}
