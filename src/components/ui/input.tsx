"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, FieldLabel, FieldMessage } from "./field";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: ReactNode;
  error?: string | null;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, leadingIcon, trailingIcon, className, id, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-msg`;

  return (
    <div className="space-y-1.5">
      {label ? <FieldLabel htmlFor={inputId}>{label}</FieldLabel> : null}
      <div className="relative">
        {leadingIcon ? (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted">{leadingIcon}</span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={cn("h-9 px-3", controlClasses(Boolean(error)), leadingIcon && "pl-9", trailingIcon && "pr-9", className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          {...props}
        />
        {trailingIcon ? (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted">{trailingIcon}</span>
        ) : null}
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
});
