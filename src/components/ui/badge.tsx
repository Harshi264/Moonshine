import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "default" | "success" | "info" | "warning" | "danger" | "muted" | "brand";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  dot?: boolean;
  shape?: "square" | "pill";
  children?: ReactNode;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-surface-subtle text-foreground-muted",
  muted: "bg-surface-muted text-foreground-muted",
  success: "bg-mint-soft text-mint-fg dark:text-mint",
  info: "bg-info-soft text-info",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  brand: "bg-coral-soft text-coral-fg dark:text-coral",
};

const dots: Record<BadgeVariant, string> = {
  default: "bg-foreground-subtle",
  muted: "bg-foreground-subtle",
  success: "bg-mint",
  info: "bg-info",
  warning: "bg-warning",
  danger: "bg-danger",
  brand: "bg-coral",
};

export function Badge({ variant = "default", size = "sm", dot = false, shape = "square", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap font-medium",
        shape === "square" ? "rounded-sm" : "rounded-full",
        size === "sm" ? "h-[22px] px-2 text-[11px]" : "h-6 px-2 text-xs",
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot ? <span aria-hidden className={cn("size-1.5 rounded-full", dots[variant])} /> : null}
      {children}
    </span>
  );
}
