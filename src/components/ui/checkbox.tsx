"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { FieldMessage } from "./field";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: string | null;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, error, className, id, disabled, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className={cn("group flex cursor-pointer items-start gap-3", disabled && "cursor-not-allowed opacity-60", className)}>
        <span className="relative mt-0.5 flex size-5 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${inputId}-msg` : undefined}
            className="peer size-5 cursor-pointer appearance-none rounded-md border border-input-border bg-input-bg transition-colors checked:border-coral checked:bg-coral hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed"
            {...props}
          />
          <Check
            aria-hidden
            className="pointer-events-none absolute size-3.5 scale-75 text-white opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100"
          />
        </span>
        {label ? <span className="text-body-sm leading-relaxed text-foreground">{label}</span> : null}
      </label>
      <FieldMessage id={`${inputId}-msg`} error={error} hint={hint} />
    </div>
  );
});
