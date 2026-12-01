"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/segmented";
import { authApi } from "@/lib/api/auth";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { OtpChannel, OtpRequested } from "@/types/api";
import { CHANNEL_OPTIONS, identifierError } from "./identifier";

interface IdentifierStepProps {
  channel: OtpChannel;
  identifier: string;
  onChannelChange: (channel: OtpChannel) => void;
  onIdentifierChange: (identifier: string) => void;
  onCodeSent: (result: OtpRequested) => void;
}

export function IdentifierStep({ channel, identifier, onChannelChange, onIdentifierChange, onCodeSent }: IdentifierStepProps) {
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const clientError = identifierError(channel, identifier);
  const inputError = (attempted ? clientError : undefined) ?? serverError;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setServerError(null);
    if (clientError) return;
    setSending(true);
    try {
      onCodeSent(await authApi.requestCode(channel, identifier.trim()));
    } catch (error) {
      setServerError(fieldErrors(error).identifier ?? errorMessage(error));
    } finally {
      setSending(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-h2 text-foreground">Sign in</h2>
        <p className="text-body-sm text-foreground-muted">We will send a 6-digit code. No password needed.</p>
      </div>

      <SegmentedControl
        value={channel}
        onChange={(next) => {
          onChannelChange(next);
          setAttempted(false);
          setServerError(null);
        }}
        options={CHANNEL_OPTIONS}
        disabled={sending}
        className="w-full *:flex-1"
      />

      {channel === "email" ? (
        <Input
          key="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          leadingIcon={<Mail className="size-4" aria-hidden />}
          value={identifier}
          onChange={(event) => {
            onIdentifierChange(event.target.value);
            setServerError(null);
          }}
          error={inputError}
          disabled={sending}
          autoFocus
        />
      ) : (
        <Input
          key="phone"
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="10-digit mobile number"
          leadingIcon={<Phone className="size-4" aria-hidden />}
          value={identifier}
          onChange={(event) => {
            onIdentifierChange(event.target.value);
            setServerError(null);
          }}
          error={inputError}
          disabled={sending}
          autoFocus
        />
      )}

      <Button type="submit" size="lg" fullWidth loading={sending} trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
        Send code
      </Button>
    </form>
  );
}
