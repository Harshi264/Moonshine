"use client";

import { useState, type FormEvent } from "react";
import { CalendarDays, LogOut, Mail, Pencil, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/context/ToastContext";
import { accountApi } from "@/lib/api/account";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import { formatDate } from "@/lib/format";
import type { Customer } from "@/types/api";
import { lengthError } from "@/lib/validation";

interface ProfileCardProps {
  customer: Customer;
  onUpdated: (customer: Customer) => void;
  onSignOut: () => void;
  signingOut: boolean;
}

function initialsOf(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return initials || "M";
}

function NameEditor({ customer, onSaved, onCancel }: { customer: Customer; onSaved: (customer: Customer) => void; onCancel: () => void }) {
  const [name, setName] = useState(customer.name);
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const clientError = lengthError(name, "your name", 2, 100);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setServerError(null);
    if (clientError) return;
    setSaving(true);
    try {
      onSaved(await accountApi.updateName(name.trim()));
    } catch (error) {
      setServerError(fieldErrors(error).name ?? errorMessage(error));
      setSaving(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-3">
      <Input
        label="Your name"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={(attempted ? clientError : undefined) ?? serverError}
        disabled={saving}
        autoFocus
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm" loading={saving}>
          Save name
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function ProfileCard({ customer, onUpdated, onSignOut, signingOut }: ProfileCardProps) {
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);

  return (
    <Card as="section" aria-label="Your profile" className="space-y-5">
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-h3 text-white">
          {initialsOf(customer.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-caption text-foreground-muted">Signed in as</p>
          <p className="truncate font-display text-h3 text-foreground">{customer.name || "Valued customer"}</p>
        </div>
        {!editing ? (
          <Button variant="ghost" size="sm" leadingIcon={<Pencil className="size-4" aria-hidden />} onClick={() => setEditing(true)}>
            Edit
          </Button>
        ) : null}
      </div>

      {editing ? (
        <NameEditor
          customer={customer}
          onCancel={() => setEditing(false)}
          onSaved={(updated) => {
            onUpdated(updated);
            setEditing(false);
            showToast("Your name has been updated.", "success");
          }}
        />
      ) : null}

      <dl className="space-y-3 border-t border-border pt-4 text-body">
        {customer.phone ? (
          <div className="flex items-center gap-3">
            <Phone className="size-4 text-foreground-muted" aria-hidden />
            <dt className="sr-only">Phone</dt>
            <dd className="text-foreground">{customer.phone}</dd>
          </div>
        ) : null}
        {customer.email ? (
          <div className="flex items-center gap-3">
            <Mail className="size-4 text-foreground-muted" aria-hidden />
            <dt className="sr-only">Email</dt>
            <dd className="min-w-0 break-words text-foreground">{customer.email}</dd>
          </div>
        ) : null}
        <div className="flex items-center gap-3">
          <CalendarDays className="size-4 text-foreground-muted" aria-hidden />
          <dt className="sr-only">Member since</dt>
          <dd className="text-foreground-muted">Member since {formatDate(customer.createdAt)}</dd>
        </div>
      </dl>

      <Button variant="secondary" fullWidth loading={signingOut} leadingIcon={<LogOut className="size-4" aria-hidden />} onClick={onSignOut}>
        Sign out
      </Button>
    </Card>
  );
}
