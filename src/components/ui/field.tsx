import type { ReactNode } from "react";

export function FieldLabel({ htmlFor, children, trailing }: { htmlFor: string; children: ReactNode; trailing?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <label htmlFor={htmlFor} className="block text-[13px] font-medium text-foreground">
        {children}
      </label>
      {trailing}
    </div>
  );
}

export function FieldMessage({ id, error, hint }: { id: string; error?: string | null; hint?: ReactNode }) {
  if (error) {
    return (
      <p id={id} className="text-xs font-medium text-danger">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="text-xs text-foreground-muted">
        {hint}
      </p>
    );
  }
  return null;
}

export const controlClasses = (hasError: boolean) =>
  [
    "w-full rounded-md border bg-input-bg text-sm text-foreground placeholder:text-foreground-subtle transition-colors",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-1 focus-visible:ring-offset-background",
    "hover:border-border-strong disabled:opacity-50 disabled:cursor-not-allowed",
    hasError ? "border-danger focus:border-danger" : "border-input-border focus:border-coral",
  ].join(" ");
