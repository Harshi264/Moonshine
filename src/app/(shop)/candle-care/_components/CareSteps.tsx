export interface CareStep {
  title: string;
  description: string;
}

export function CareSteps({ steps, label }: { steps: CareStep[]; label: string }) {
  return (
    <ol aria-label={label} className="space-y-4">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4 rounded-lg border border-border bg-surface p-5 shadow-card-soft sm:gap-5 sm:p-6">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-coral-soft font-display text-h4 tabular-nums text-coral-fg dark:text-coral"
            aria-hidden
          >
            {index + 1}
          </span>
          <div className="space-y-1.5">
            <h3 className="font-display text-h3 text-foreground">{step.title}</h3>
            <p className="text-body text-foreground-muted sm:leading-7">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
