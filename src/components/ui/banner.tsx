"use client";

import type { ReactNode } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type BannerTone = "info" | "success" | "warning" | "danger";

interface BannerProps {
  tone?: BannerTone;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const tones: Record<BannerTone, { classes: string; icon: ReactNode }> = {
  info: { classes: "bg-info-soft text-info", icon: <Info className="size-4" aria-hidden /> },
  success: { classes: "bg-mint-soft text-mint-fg dark:text-mint", icon: <CheckCircle2 className="size-4" aria-hidden /> },
  warning: { classes: "bg-warning-soft text-warning", icon: <AlertTriangle className="size-4" aria-hidden /> },
  danger: { classes: "bg-danger-soft text-danger", icon: <AlertCircle className="size-4" aria-hidden /> },
};

export function Banner({ tone = "info", title, description, children, onDismiss, className }: BannerProps) {
  const { classes, icon } = tones[tone];
  return (
    <div role={tone === "danger" || tone === "warning" ? "alert" : "status"} className={cn("flex items-start gap-3 rounded-md p-4", classes, className)}>
      <span className="mt-0.5">{icon}</span>
      <div className="flex-1 space-y-1">
        <p className="text-sm font-medium leading-5">{title}</p>
        {description ? <p className="text-[13px] leading-5 opacity-90">{description}</p> : null}
        {children ? <div className="pt-1">{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="rounded p-0.5 opacity-70 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
