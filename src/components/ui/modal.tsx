"use client";

import { useCallback, useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import { cn } from "@/lib/cn";

interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  dismissable?: boolean;
  role?: "dialog" | "alertdialog";
  busy?: boolean;
  closeOnBackdrop?: boolean;
  headerIcon?: ReactNode;
  accentClassName?: string;
}

const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  dismissable = true,
  role = "dialog",
  busy = false,
  closeOnBackdrop,
  headerIcon,
  accentClassName,
}: ModalProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const canClose = dismissable && !busy;
  const backdropCloses = (closeOnBackdrop ?? dismissable) && !busy;

  const requestClose = useCallback(() => {
    if (canClose) onClose?.();
  }, [canClose, onClose]);
  useDialogFocus(ref, open, requestClose);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => backdropCloses && onClose?.()} aria-hidden />
      <div
        ref={ref}
        role={role}
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        aria-busy={busy || undefined}
        className={cn(
          "animate-scale-in relative z-10 flex max-h-[calc(100dvh-3rem)] w-full flex-col rounded-xl border border-border bg-surface shadow-xl",
          sizes[size],
        )}
      >
        {accentClassName ? <div aria-hidden className={cn("h-1 shrink-0 rounded-t-xl", accentClassName)} /> : null}
        {(title || description || headerIcon || dismissable) && (
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-6 pb-4 pt-6">
            <div className="flex items-start gap-3">
              {headerIcon ? <div className="shrink-0">{headerIcon}</div> : null}
              <div className="space-y-1">
                {title ? (
                  <h2 id={titleId} className="text-lg font-semibold text-foreground">
                    {title}
                  </h2>
                ) : null}
                {description ? (
                  <p id={descriptionId} className="text-[13px] text-foreground-muted">
                    {description}
                  </p>
                ) : null}
              </div>
            </div>
            {canClose ? (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded p-1 text-foreground-muted transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
              >
                <X className="size-4" aria-hidden />
              </button>
            ) : null}
          </div>
        )}
        {children ? <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-5">{children}</div> : null}
        {footer ? (
          <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-border px-6 py-4 *:w-full sm:flex-row sm:items-center sm:justify-end sm:*:w-auto">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
