"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { errorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/cn";
import { Banner } from "./banner";
import { Button, type ButtonVariant } from "./button";
import { Input } from "./input";
import { Modal } from "./modal";

export type ConfirmTone = "success" | "caution" | "danger";

const toneStyles: Record<ConfirmTone, { accent: string; chip: string; button: ButtonVariant }> = {
  success: { accent: "bg-tone-success-solid", chip: "bg-tone-success-soft text-tone-success-ink", button: "success" },
  caution: { accent: "bg-tone-caution-ink", chip: "bg-tone-caution-soft text-tone-caution-ink", button: "caution" },
  danger: { accent: "bg-tone-danger-solid", chip: "bg-tone-danger-soft text-tone-danger-ink", button: "danger" },
};

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  tone: ConfirmTone;
  icon?: LucideIcon;
  title: string;
  description?: string;
  consequences?: string[];
  confirmText?: { value: string; label: string };
  confirmLabel: string;
  cancelLabel?: string;
  children?: ReactNode;
}

export function ConfirmDialog(props: ConfirmDialogProps) {
  return props.open ? <OpenConfirmDialog {...props} /> : null;
}

function OpenConfirmDialog({
  onClose,
  onConfirm,
  tone,
  icon: Icon,
  title,
  description,
  consequences = [],
  confirmText,
  confirmLabel,
  cancelLabel = "Cancel",
  children,
}: ConfirmDialogProps) {
  const [typed, setTyped] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const styles = toneStyles[tone];
  const matches = !confirmText || typed.trim().toLowerCase() === confirmText.value.trim().toLowerCase();

  const confirm = async () => {
    if (!matches || pending) return;
    setPending(true);
    setError(null);
    try {
      await onConfirm();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      role="alertdialog"
      busy={pending}
      closeOnBackdrop={tone !== "danger" && !confirmText}
      accentClassName={styles.accent}
      headerIcon={
        Icon ? (
          <span className={cn("flex size-8 items-center justify-center rounded-full", styles.chip)}>
            <Icon className="size-4" aria-hidden />
          </span>
        ) : undefined
      }
      title={title}
      description={description}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={pending} data-autofocus={confirmText ? undefined : true}>
            {cancelLabel}
          </Button>
          <Button
            variant={styles.button}
            onClick={() => void confirm()}
            disabled={!matches && !pending}
            loading={pending}
            leadingIcon={Icon ? <Icon className="size-4" aria-hidden /> : undefined}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {consequences.length || children || confirmText || error ? (
        <div className="space-y-4">
          {consequences.length ? (
            <ul className="space-y-1.5 text-body text-foreground">
              {consequences.map((line) => (
                <li key={line} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground-subtle" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {children}
          {confirmText ? (
            <Input
              label={confirmText.label}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={confirmText.value}
              autoComplete="off"
              disabled={pending}
              data-autofocus
            />
          ) : null}
          {error ? <Banner tone="danger" title={error} /> : null}
        </div>
      ) : null}
    </Modal>
  );
}
