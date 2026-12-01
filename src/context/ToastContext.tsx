"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type ToastTone = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
  duration: number;
}

interface TimerRecord {
  handle: ReturnType<typeof setTimeout>;
  remaining: number;
  startedAt: number | null;
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, tone?: ToastTone, duration?: number) => void;
  dismiss: (id: string) => void;
  pause: (id: string) => void;
  resume: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);
const MAX_VISIBLE = 3;
export const TOAST_DURATION_MS = 4000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, TimerRecord>>({});

  const clearTimer = useCallback((id: string) => {
    const record = timers.current[id];
    if (!record) return;
    clearTimeout(record.handle);
    delete timers.current[id];
  }, []);

  const dismiss = useCallback(
    (id: string) => {
      clearTimer(id);
      setToasts((prev) => prev.filter((t) => t.id !== id));
    },
    [clearTimer],
  );

  const arm = useCallback(
    (id: string, ms: number) => {
      const record = timers.current[id];
      if (record) clearTimeout(record.handle);
      timers.current[id] = { handle: setTimeout(() => dismiss(id), ms), remaining: ms, startedAt: performance.now() };
    },
    [dismiss],
  );

  const showToast = useCallback(
    (message: string, tone: ToastTone = "info", duration = TOAST_DURATION_MS) => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => {
        const next = [...prev, { id, message, tone, duration }];
        next.slice(0, Math.max(0, next.length - MAX_VISIBLE)).forEach((t) => clearTimer(t.id));
        return next.slice(-MAX_VISIBLE);
      });
      arm(id, duration);
    },
    [arm, clearTimer],
  );

  const pause = useCallback((id: string) => {
    const record = timers.current[id];
    if (!record || record.startedAt === null) return;
    clearTimeout(record.handle);
    record.remaining = Math.max(0, record.remaining - (performance.now() - record.startedAt));
    record.startedAt = null;
  }, []);

  const resume = useCallback(
    (id: string) => {
      const record = timers.current[id];
      if (!record || record.startedAt !== null) return;
      arm(id, record.remaining);
    },
    [arm],
  );

  useEffect(() => {
    const pending = timers.current;
    return () => Object.values(pending).forEach((record) => clearTimeout(record.handle));
  }, []);

  const value = useMemo(() => ({ toasts, showToast, dismiss, pause, resume }), [toasts, showToast, dismiss, pause, resume]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>");
  return context;
}
