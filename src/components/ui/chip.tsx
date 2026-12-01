"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ChipProps {
  children: ReactNode;
  onRemove?: () => void;
  onToggle?: () => void;
  selected?: boolean;
  size?: "sm" | "md";
  leadingIcon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Chip({ children, onRemove, onToggle, selected = false, size = "md", leadingIcon, disabled = false, className }: ChipProps) {
  const base = cn(
    "inline-flex items-center rounded-full border font-medium transition-all",
    size === "sm" ? "h-7 gap-1 px-2.5 text-caption" : "h-9 gap-1.5 px-3.5 text-body-sm",
    className,
  );
  const selectedClasses = "border-coral/40 bg-coral-soft text-coral-fg dark:text-coral";

  if (onRemove) {
    return (
      <span className={cn(base, "border-border bg-surface-subtle text-foreground")}>
        {leadingIcon}
        <span className="truncate">{children}</span>
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label={typeof children === "string" ? `Remove ${children}` : "Remove"}
          className="-mr-1 rounded-full p-0.5 opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </span>
    );
  }

  if (onToggle) {
    return (
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        aria-pressed={selected}
        className={cn(
          base,
          selected ? cn(selectedClasses, "shadow-glow-coral") : "spotlight border-border bg-surface text-foreground hover:border-border-strong",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        {leadingIcon}
        {children}
      </button>
    );
  }

  return (
    <span className={cn(base, selected ? selectedClasses : "border-border bg-surface-subtle text-foreground")}>
      {leadingIcon}
      {children}
    </span>
  );
}
