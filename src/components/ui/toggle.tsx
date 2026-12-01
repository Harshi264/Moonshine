"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  hint?: ReactNode;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle({ label, hint, className, id, disabled, checked, ...props }, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label htmlFor={inputId} className={cn("group flex cursor-pointer items-center gap-3", disabled && "cursor-not-allowed opacity-60", className)}>
      <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
        <input ref={ref} id={inputId} type="checkbox" role="switch" checked={checked} disabled={disabled} className="peer sr-only" {...props} />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-surface-muted transition-colors peer-checked:bg-coral peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-coral"
        />
        <span
          aria-hidden
          className={cn("pointer-events-none absolute left-0.5 size-5 rounded-full bg-white shadow-card-soft transition-transform", checked && "translate-x-5")}
        />
      </span>
      {label ? (
        <span className="min-w-0 flex-1">
          <span className="block text-body-sm font-medium text-foreground">{label}</span>
          {hint ? <span className="block text-caption text-foreground-muted">{hint}</span> : null}
        </span>
      ) : null}
    </label>
  );
});
