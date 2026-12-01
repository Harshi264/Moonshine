"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, KeyRound, RotateCw } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { useToast } from "@/context/ToastContext";
import { authApi } from "@/lib/api/auth";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { OtpChannel, OtpRequested } from "@/types/api";
import { channelNoun } from "./identifier";

const RESEND_COOLDOWN_MS = 30_000;

export interface SentCode {
  result: OtpRequested;
  sentAt: number;
}

interface CodeStepProps {
  channel: OtpChannel;
  identifier: string;
  sent: SentCode;
  onResent: (sent: SentCode) => void;
  onChangeIdentifier: () => void;
}

function useResendCountdown(sentAt: number): [number, () => void] {
  const [now, setNow] = useState(sentAt);
  const availableAt = sentAt + RESEND_COOLDOWN_MS;

  useEffect(() => {
    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= availableAt) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [availableAt]);

  return [Math.max(0, Math.ceil((availableAt - now) / 1000)), () => setNow(Date.now())];
}

function codeError(code: string): string | undefined {
  if (!code) return "Enter the 6-digit code.";
  return /^\d{6}$/.test(code) ? undefined : "The code has 6 digits.";
}

function nameError(name: string): string | undefined {
  const length = name.trim().length;
  if (length === 0) return undefined;
  if (length < 2) return "Use at least 2 characters.";
  return length > 100 ? "Use at most 100 characters." : undefined;
}

export function CodeStep({ channel, identifier, sent, onResent, onChangeIdentifier }: CodeStepProps) {
  const { verifyCode } = useCustomerAuth();
  const { showToast } = useToast();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [serverErrors, setServerErrors] = useState<{ code?: string; name?: string; form?: string }>({});
  const [secondsLeft, syncClock] = useResendCountdown(sent.sentAt);

  const clientErrors = { code: codeError(code), name: nameError(name) };
  const errors = {
    code: (attempted ? clientErrors.code : undefined) ?? serverErrors.code,
    name: (attempted ? clientErrors.name : undefined) ?? serverErrors.name,
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setServerErrors({});
    if (clientErrors.code || clientErrors.name) return;
    setVerifying(true);
    try {
      const result = await verifyCode({ channel, identifier: identifier.trim(), code, name: name.trim() || undefined });
      showToast(result.isNewCustomer ? "Welcome to The Little Cozy Moonshine!" : `Welcome back, ${result.customer.name.split(" ")[0]}!`, "success");
    } catch (error) {
      const fields = fieldErrors(error);
      setServerErrors(fields.code || fields.name ? { code: fields.code, name: fields.name } : { code: errorMessage(error) });
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setServerErrors({});
    try {
      const result = await authApi.requestCode(channel, identifier.trim());
      onResent({ result, sentAt: Date.now() });
      syncClock();
      setCode("");
      setAttempted(false);
      showToast("A new code is on its way.", "info");
    } catch (error) {
      setServerErrors({ form: errorMessage(error) });
    } finally {
      setResending(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-h2 text-foreground">Enter your code</h2>
        <p className="text-body-sm text-foreground-muted">{sent.result.message}</p>
      </div>

      {sent.result.devCode ? (
        <Banner tone="info" title={`Development code: ${sent.result.devCode}`} description="Shown only while the store runs in development mode." />
      ) : null}

      {serverErrors.form ? <Banner tone="danger" title={serverErrors.form} /> : null}

      <Input
        label="6-digit code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="000000"
        leadingIcon={<KeyRound className="size-4" aria-hidden />}
        className="h-12 text-h3 tracking-[0.4em]"
        value={code}
        onChange={(event) => {
          setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
          setServerErrors((current) => ({ ...current, code: undefined }));
        }}
        error={errors.code}
        disabled={verifying}
        autoFocus
      />

      <Input
        label="Your name (optional)"
        autoComplete="name"
        placeholder="e.g. Ananya Roy"
        hint="New here? Tell us what to call you."
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={errors.name}
        disabled={verifying}
      />

      <Button type="submit" size="lg" fullWidth loading={verifying}>
        Verify and sign in
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" size="sm" leadingIcon={<ArrowLeft className="size-4" aria-hidden />} onClick={onChangeIdentifier} disabled={verifying}>
          Use a different {channelNoun(channel)}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={<RotateCw className="size-4" aria-hidden />}
          onClick={() => void handleResend()}
          loading={resending}
          disabled={secondsLeft > 0 || verifying}
        >
          {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : "Resend code"}
        </Button>
      </div>
    </form>
  );
}
