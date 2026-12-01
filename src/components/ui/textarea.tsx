"use client";

import { forwardRef, useId, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, FieldLabel, FieldMessage } from "./field";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: ReactNode;
  error?: string | null;
  counterMax?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, counterMax, className, id, value, ...props },
  ref,
) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-msg`;
  const used = typeof value === "string" ? value.length : 0;
  const counter =
    counterMax !== undefined ? (
      <span aria-live="polite" className={cn("text-xs tabular-nums", used > counterMax ? "font-medium text-danger" : "text-foreground-subtle")}>
        {used}/{counterMax}
      </span>
    ) : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <FieldLabel htmlFor={textareaId} trailing={counter}>
          {label}
        </FieldLabel>
      ) : null}
      <textarea
        ref={ref}
        id={textareaId}
        value={value}
        className={cn("min-h-24 resize-y px-3 py-2", controlClasses(Boolean(error)), className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? messageId : undefined}
        {...props}
      />
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  );
});
