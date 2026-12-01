import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export interface StudioValue {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ValueCards({ values }: { values: StudioValue[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {values.map((value) => {
        const Icon = value.icon;
        return (
          <li key={value.title}>
            <Card as="article" className="h-full space-y-3">
              <span className="flex size-10 items-center justify-center rounded-md bg-coral-soft text-coral" aria-hidden>
                <Icon className="size-5" />
              </span>
              <h3 className="font-display text-h3 text-foreground">{value.title}</h3>
              <p className="text-body text-foreground-muted">{value.description}</p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
