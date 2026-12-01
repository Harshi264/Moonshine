"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}

export function QuantityStepper({ value, onChange, min = 1, max = 50, size = "md", label = "Quantity" }: QuantityStepperProps) {
  const button = cn(
    "flex items-center justify-center text-foreground-muted transition-colors hover:bg-surface-subtle hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral",
    size === "sm" ? "size-8" : "size-10",
  );
  return (
    <div role="group" aria-label={label} className="inline-flex items-center overflow-hidden rounded-md border border-input-border bg-input-bg">
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span className={cn("min-w-8 text-center font-medium tabular-nums text-foreground", size === "sm" ? "text-body-sm" : "text-body")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
