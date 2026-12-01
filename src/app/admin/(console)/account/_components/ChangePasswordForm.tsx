"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, Circle } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import { ApiError, errorMessage, fieldErrors } from "@/lib/api/errors";
import { cn } from "@/lib/cn";
import { PASSWORD_MAX_LENGTH, PASSWORD_RULES, isStrongPassword } from "./passwordRules";

interface PasswordErrors {
  current?: string;
  next?: string;
  confirm?: string;
}

function validate(current: string, next: string, confirm: string): PasswordErrors {
  const errors: PasswordErrors = {};
  if (!current) errors.current = "Enter your current password.";
  if (!isStrongPassword(next)) errors.next = "Use at least 10 characters with an upper case letter, a lower case letter and a digit.";
  else if (next === current) errors.next = "Choose a different password from your current one.";
  if (confirm !== next) errors.confirm = "The passwords don't match.";
  return errors;
}

function RuleChecklist({ password }: { password: string }) {
  return (
    <ul className="grid gap-1 sm:grid-cols-2" aria-label="Password requirements">
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password);
        const Icon = met ? Check : Circle;
        return (
          <li key={rule.label} className={cn("flex items-center gap-2 text-body-sm", met ? "text-mint-fg dark:text-mint" : "text-foreground-muted")}>
            <Icon className="size-3.5 shrink-0" aria-hidden />
            {rule.label}
            <span className="sr-only">{met ? "(done)" : "(missing)"}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function ChangePasswordForm() {
  const router = useRouter();
  const { signOut } = useAdminAuth();
  const { showToast } = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const inputType = showPasswords ? "text" : "password";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(current, next, confirm);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await adminApi.users.changeOwnPassword(current, next);
      showToast("Password changed. Sign in again with your new password.", "success");
      await signOut();
      router.replace("/admin/login");
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 401) {
        setErrors({ current: "Your current password is incorrect." });
        showToast("Your current password is incorrect.", "error");
        return;
      }
      const fields = fieldErrors(error);
      if (fields.currentPassword || fields.newPassword) {
        setErrors({ current: fields.currentPassword, next: fields.newPassword });
        return;
      }
      setFormError(errorMessage(error));
    }
  };

  return (
    <SectionCard title="Change password" description="Changing it signs you out on every device, including this one.">
      <form onSubmit={(event) => void submit(event)} className="space-y-4" noValidate>
        {formError ? <Banner tone="danger" title="We couldn't change your password" description={formError} /> : null}
        <Input
          label="Current password"
          type={inputType}
          autoComplete="current-password"
          value={current}
          error={errors.current}
          maxLength={PASSWORD_MAX_LENGTH}
          onChange={(event) => setCurrent(event.target.value)}
        />
        <div className="space-y-2">
          <Input
            label="New password"
            type={inputType}
            autoComplete="new-password"
            value={next}
            error={errors.next}
            maxLength={PASSWORD_MAX_LENGTH}
            onChange={(event) => setNext(event.target.value)}
          />
          <RuleChecklist password={next} />
        </div>
        <Input
          label="Confirm new password"
          type={inputType}
          autoComplete="new-password"
          value={confirm}
          error={errors.confirm}
          maxLength={PASSWORD_MAX_LENGTH}
          onChange={(event) => setConfirm(event.target.value)}
        />
        <Checkbox label="Show passwords" checked={showPasswords} onChange={(event) => setShowPasswords(event.target.checked)} />
        <div className="flex justify-end">
          <Button type="submit" loading={submitting}>
            Change password
          </Button>
        </div>
      </form>
    </SectionCard>
  );
}
