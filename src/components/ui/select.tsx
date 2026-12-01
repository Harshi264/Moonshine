"use client";

import { forwardRef, useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { controlClasses, FieldLabel, FieldMessage } from "./field";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: ReactNode;
  error?: string | null;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, className, id, children, ...props },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const messageId = `${selectId}-msg`;

  return (
    <div className="space-y-1.5">
      {label ? <FieldLabel htmlFor={selectId}>{label}</FieldLabel> : null}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          className={cn("h-9 appearance-none pl-3 pr-9", controlClasses(Boolean(error)), className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-foreground-muted" aria-hidden />
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
});
