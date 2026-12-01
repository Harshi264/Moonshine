"use client";

import { useState, type FormEvent } from "react";
import { Send, ShieldCheck } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ui/image-uploader";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/context/ToastContext";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import type { ContactAccepted } from "@/types/api";
import {
  CONTACT_FIELDS,
  CONTACT_SUBJECTS,
  MESSAGE_MAX_LENGTH,
  emptyContactForm,
  parseContactSubject,
  pickContactFieldErrors,
  subjectLabel,
  toContactInput,
  validateContactForm,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
  type ContactSubjectSlug,
} from "./contact-form-model";
import { HoneypotField } from "./HoneypotField";

export interface ContactSent {
  result: ContactAccepted;
  name: string;
  subject: string;
}

interface ContactFormProps {
  initialSubject: ContactSubjectSlug;
  onSent: (sent: ContactSent) => void;
}

const fieldId = (field: ContactField) => `contact-${field}`;

const MESSAGE_PLACEHOLDERS: Partial<Record<ContactSubjectSlug, string>> = {
  custom: "Names to personalise, colours, scents such as vanilla or lavender, quantities and the date you need it by.",
  bulk: "The occasion, how many pieces you need, your budget per piece and your delivery date.",
  order: "Your order ID and what you need help with.",
};

const DEFAULT_PLACEHOLDER = "How can we help? Ask about scents, delivery times or stock.";

export function ContactForm({ initialSubject, onSent }: ContactFormProps) {
  const { showToast } = useToast();
  const [values, setValues] = useState<ContactFormValues>(() => emptyContactForm(initialSubject));
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<ContactFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const clientErrors = attempted ? validateContactForm(values) : {};
  const errorFor = (field: ContactField) => clientErrors[field] ?? serverErrors[field] ?? null;

  const updateField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    const errors = validateContactForm(values);
    const firstInvalid = CONTACT_FIELDS.find((field) => errors[field]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setSending(true);
    setSubmitError(null);
    try {
      const result = await shopApi.sendContactMessage(toContactInput(values, imageUrls[0]));
      showToast("Message sent. We will be in touch soon.", "success");
      onSent({ result, name: values.name.trim(), subject: subjectLabel(values.subject) });
    } catch (error) {
      const message = errorMessage(error, "We couldn't send your message. Please try again or reach us on WhatsApp.");
      setServerErrors(pickContactFieldErrors(fieldErrors(error)));
      setSubmitError(message);
      showToast(message, "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-labelledby="contact-form-heading">
      <div className="space-y-1">
        <h2 id="contact-form-heading" className="font-display text-h3 text-foreground sm:text-h2">
          Send us a message
        </h2>
        <p className="text-body-sm text-foreground-muted">All fields are required unless marked optional.</p>
      </div>

      {submitError ? (
        <Banner tone="danger" title="Your message wasn't sent" description={submitError} onDismiss={() => setSubmitError(null)} />
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id={fieldId("name")}
          label="Name"
          autoComplete="name"
          placeholder="Priya Sharma"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          error={errorFor("name")}
          aria-required
        />
        <Input
          id={fieldId("phone")}
          label="Phone or WhatsApp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          value={values.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          error={errorFor("phone")}
          aria-required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id={fieldId("email")}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="priya@example.com"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          error={errorFor("email")}
          aria-required
        />
        <Select
          id="contact-subject"
          label="Subject"
          value={values.subject}
          onChange={(event) => setValues((current) => ({ ...current, subject: parseContactSubject(event.target.value) }))}
        >
          {CONTACT_SUBJECTS.map((subject) => (
            <option key={subject.slug} value={subject.slug}>
              {subject.label}
            </option>
          ))}
        </Select>
      </div>

      <Textarea
        id={fieldId("message")}
        label="Message"
        rows={6}
        counterMax={MESSAGE_MAX_LENGTH}
        placeholder={MESSAGE_PLACEHOLDERS[values.subject] ?? DEFAULT_PLACEHOLDER}
        value={values.message}
        onChange={(event) => updateField("message", event.target.value)}
        error={errorFor("message")}
        aria-required
      />

      <ImageUploader
        label="Reference image (optional)"
        hint="A sketch, photo or inspiration for a custom piece. JPEG, PNG, WebP or GIF up to 5 MB."
        value={imageUrls}
        onChange={setImageUrls}
        upload={shopApi.uploadImage}
        maxFiles={1}
        onError={(message) => showToast(message, "error")}
      />

      <HoneypotField value={values.company_website} onChange={(value) => setValues((current) => ({ ...current, company_website: value }))} />

      <div className="space-y-3 pt-1">
        <Button type="submit" size="lg" fullWidth loading={sending} leadingIcon={<Send className="size-4" aria-hidden />}>
          {sending ? "Sending" : "Send message"}
        </Button>
        <p className="flex items-center justify-center gap-2 text-body-sm text-foreground-muted">
          <ShieldCheck className="size-4 shrink-0" aria-hidden />
          Spam protected. Your email and phone number stay private.
        </p>
      </div>
    </form>
  );
}
