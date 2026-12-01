import { CONTACT_SUBJECTS, type ContactSubjectSlug } from "@/lib/contact-subjects";
import type { ContactInput } from "@/types/api";

export { CONTACT_SUBJECTS, type ContactSubjectSlug };

export const MESSAGE_MIN_LENGTH = 5;
export const MESSAGE_MAX_LENGTH = 3000;
const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 100;
const PHONE_MIN_LENGTH = 8;
const PHONE_MAX_LENGTH = 20;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]+$/;

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  subject: ContactSubjectSlug;
  message: string;
  company_website: string;
}

export type ContactField = "name" | "phone" | "email" | "message";

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export const CONTACT_FIELDS: ContactField[] = ["name", "phone", "email", "message"];

export function isContactSubject(value: string): value is ContactSubjectSlug {
  return CONTACT_SUBJECTS.some((subject) => subject.slug === value);
}

export function parseContactSubject(value: string | string[] | undefined): ContactSubjectSlug {
  const candidate = Array.isArray(value) ? value[0] : value;
  return candidate && isContactSubject(candidate) ? candidate : "general";
}

export function subjectLabel(slug: ContactSubjectSlug): string {
  return CONTACT_SUBJECTS.find((subject) => subject.slug === slug)?.label ?? CONTACT_SUBJECTS[0].label;
}

export function emptyContactForm(subject: ContactSubjectSlug): ContactFormValues {
  return { name: "", phone: "", email: "", subject, message: "", company_website: "" };
}

function validateName(value: string): string | undefined {
  const name = value.trim();
  if (!name) return "Please enter your name.";
  if (name.length < NAME_MIN_LENGTH || name.length > NAME_MAX_LENGTH) return `Your name should be ${NAME_MIN_LENGTH} to ${NAME_MAX_LENGTH} characters.`;
  return undefined;
}

function validatePhone(value: string): string | undefined {
  const phone = value.trim();
  if (!phone) return "Please enter a phone or WhatsApp number.";
  if (!PHONE_PATTERN.test(phone)) return "Use digits, spaces, +, - or brackets only.";
  if (phone.length < PHONE_MIN_LENGTH || phone.length > PHONE_MAX_LENGTH) return `Phone numbers should be ${PHONE_MIN_LENGTH} to ${PHONE_MAX_LENGTH} characters.`;
  return undefined;
}

function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (!EMAIL_PATTERN.test(email)) return "Please enter a valid email address.";
  return undefined;
}

function validateMessage(value: string): string | undefined {
  const message = value.trim();
  if (message.length < MESSAGE_MIN_LENGTH) return `Please write at least ${MESSAGE_MIN_LENGTH} characters.`;
  if (message.length > MESSAGE_MAX_LENGTH) return `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`;
  return undefined;
}

export function validateContactForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {
    name: validateName(values.name),
    phone: validatePhone(values.phone),
    email: validateEmail(values.email),
    message: validateMessage(values.message),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as ContactFieldErrors;
}

export function pickContactFieldErrors(errors: Record<string, string>): ContactFieldErrors {
  return Object.fromEntries(CONTACT_FIELDS.filter((field) => errors[field]).map((field) => [field, errors[field]]));
}

export function toContactInput(values: ContactFormValues, imageUrl: string | undefined): ContactInput {
  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    subject: subjectLabel(values.subject),
    message: values.message.trim(),
    company_website: values.company_website || undefined,
    imageUrl,
  };
}
