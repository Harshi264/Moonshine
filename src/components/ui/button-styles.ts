import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "danger-ghost" | "success" | "caution" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-md transition duration-150 enabled:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed select-none";

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-9 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
};

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-coral text-white hover:bg-coral-hover",
  secondary: "spotlight bg-surface text-foreground border border-border hover:border-border-strong",
  ghost: "spotlight bg-transparent text-foreground",
  danger: "bg-tone-danger-solid text-white hover:opacity-90",
  "danger-ghost": "bg-transparent text-danger hover:bg-danger-soft",
  success: "bg-tone-success-solid text-white hover:opacity-90",
  caution: "bg-tone-caution-soft text-tone-caution-ink border border-tone-caution-border hover:border-tone-caution-ink",
  dark: "bg-foreground text-background hover:opacity-90",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", fullWidth = false): string {
  return cn(base, sizes[size], buttonVariants[variant], fullWidth && "w-full");
}
