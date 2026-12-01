"use client";

import { useId, useState, type FormEvent } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { adminApi } from "@/lib/api/admin";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { AdminRole, AdminUser, AdminUserInput } from "@/types/api";
import { EMAIL_PATTERN, hasErrors, withoutPrefix, type FormErrors } from "@/lib/form-rules";
import { ROLE_OPTIONS, roleDescription } from "./roles";

const STRONG_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,128}$/;
const EMPTY_INVITE: AdminUserInput = { email: "", name: "", password: "", role: "STAFF" };

function validateInvite(values: AdminUserInput): FormErrors {
  const errors: FormErrors = {};
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address.";
  const name = values.name.trim();
  if (name.length < 2 || name.length > 100) errors.name = "Enter a name between 2 and 100 characters.";
  if (!STRONG_PASSWORD.test(values.password)) errors.password = "Use at least 10 characters with an uppercase letter, a lowercase letter and a digit.";
  return errors;
}

interface InviteAdminModalProps {
  onClose: () => void;
  onInvited: (user: AdminUser) => void;
}

export function InviteAdminModal({ onClose, onInvited }: InviteAdminModalProps) {
  const formId = useId();
  const [values, setValues] = useState<AdminUserInput>(EMPTY_INVITE);
  const [submitted, setSubmitted] = useState(false);
  const [apiErrors, setApiErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dirty = JSON.stringify(values) !== JSON.stringify(EMPTY_INVITE);
  const errors: FormErrors = { ...apiErrors, ...(submitted ? validateInvite(values) : {}) };

  const update = <K extends keyof AdminUserInput>(key: K, value: AdminUserInput[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setApiErrors((current) => withoutPrefix(current, key));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateInvite(values))) return;
    setSaving(true);
    try {
      const user = await adminApi.users.create({ ...values, email: values.email.trim().toLowerCase(), name: values.name.trim() });
      onInvited(user);
    } catch (error) {
      setApiErrors(fieldErrors(error));
      setSaveError(errorMessage(error, "We couldn't add this admin."));
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      busy={saving}
      closeOnBackdrop={!dirty}
      title="Invite an admin"
      description="They sign in at /admin/login with this email and the temporary password, then change it from their account page."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={saving}>
            Add admin
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={(event) => void submit(event)} noValidate className="space-y-4">
        {saveError ? <Banner tone="danger" title="Couldn't add this admin" description={saveError} /> : null}
        <Input label="Name" value={values.name} onChange={(event) => update("name", event.target.value)} maxLength={100} autoComplete="off" error={errors.name} data-autofocus />
        <Input label="Email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} autoComplete="off" error={errors.email} />
        <Input
          label="Temporary password"
          type="text"
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          autoComplete="new-password"
          spellCheck={false}
          maxLength={128}
          error={errors.password}
          hint="10+ characters with upper and lower case letters and a digit. Share it privately."
        />
        <Select label="Role" value={values.role} onChange={(event) => update("role", event.target.value as AdminRole)} hint={roleDescription(values.role)}>
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </form>
    </Modal>
  );
}
