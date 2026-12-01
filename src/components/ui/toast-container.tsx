"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useToast, type Toast, type ToastTone } from "@/context/ToastContext";
import { cn } from "@/lib/cn";

const tones: Record<ToastTone, { accent: string; label: string; icon: ReactNode }> = {
  success: { accent: "bg-mint", label: "text-mint-fg dark:text-mint", icon: <CheckCircle2 className="size-4" aria-hidden /> },
  error: { accent: "bg-danger", label: "text-danger", icon: <AlertCircle className="size-4" aria-hidden /> },
  info: { accent: "bg-info", label: "text-info", icon: <Info className="size-4" aria-hidden /> },
  warning: { accent: "bg-warning", label: "text-warning", icon: <AlertTriangle className="size-4" aria-hidden /> },
};

function ToastCard({ toast }: { toast: Toast }) {
  const { dismiss, pause, resume } = useToast();
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const tone = tones[toast.tone];

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const hold = () => {
    setPaused(true);
    pause(toast.id);
  };
  const release = () => {
    setPaused(false);
    resume(toast.id);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocusCapture={hold}
      onBlurCapture={release}
      className={cn(
        "relative w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-panel transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
      )}
    >
      <span aria-hidden className={cn("absolute inset-y-0 left-0 w-[3px]", tone.accent)} />
      <div className="flex items-start gap-3 py-3 pl-5 pr-3">
        <span className={cn("mt-0.5 shrink-0", tone.label)}>{tone.icon}</span>
        <p className="flex-1 text-body-sm font-medium leading-5">{toast.message}</p>
        <button
          type="button"
          onClick={() => dismiss(toast.id)}
          aria-label="Dismiss notification"
          className="-mr-0.5 -mt-0.5 shrink-0 rounded p-1 text-foreground-muted transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
      <div
        aria-hidden
        className={cn("h-[2px] opacity-50", tone.accent)}
        style={{ animation: `hk-toast-progress ${toast.duration}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
      />
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useToast();
  return (
    <div aria-label="Notifications" className="pointer-events-none fixed inset-x-0 top-4 z-[9999] flex flex-col items-center gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastCard toast={toast} />
        </div>
      ))}
    </div>
  );
}
