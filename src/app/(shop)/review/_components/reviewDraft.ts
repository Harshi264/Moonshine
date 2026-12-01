import type { CreateReviewInput } from "@/types/api";
import { isEmail, lengthError } from "@/lib/validation";

export const COMMENT_MIN_LENGTH = 10;
export const COMMENT_MAX_LENGTH = 2000;
export const MAX_REVIEW_PHOTOS = 5;

export interface ReviewDraft {
  rating: number;
  comment: string;
  customerName: string;
  customerEmail: string;
  images: string[];
}

export type ReviewDraftField = keyof ReviewDraft;
export type ReviewDraftErrors = Partial<Record<ReviewDraftField, string>>;

export interface ReviewDefaults {
  customerName: string;
  customerEmail: string;
}

export interface ReviewTarget {
  productId: string;
  orderId?: string;
  contact?: string;
}

export const EMPTY_DRAFT: ReviewDraft = { rating: 5, comment: "", customerName: "", customerEmail: "", images: [] };

export function validateReviewDraft(draft: ReviewDraft): ReviewDraftErrors {
  const commentLength = draft.comment.trim().length;
  const errors: ReviewDraftErrors = {
    rating: draft.rating >= 1 && draft.rating <= 5 ? undefined : "Choose a star rating.",
    comment:
      commentLength === 0
        ? "Tell us what you thought."
        : commentLength < COMMENT_MIN_LENGTH
          ? `Write at least ${COMMENT_MIN_LENGTH} characters.`
          : commentLength > COMMENT_MAX_LENGTH
            ? `Keep it under ${COMMENT_MAX_LENGTH} characters.`
            : undefined,
    customerName: lengthError(draft.customerName, "your name", 2, 100),
    customerEmail: draft.customerEmail.trim() && !isEmail(draft.customerEmail) ? "Enter a valid email address." : undefined,
    images: draft.images.length > MAX_REVIEW_PHOTOS ? `Add up to ${MAX_REVIEW_PHOTOS} photos.` : undefined,
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as ReviewDraftErrors;
}

export function toReviewInput(draft: ReviewDraft, target: ReviewTarget): CreateReviewInput {
  return {
    productId: target.productId,
    orderId: target.orderId?.trim().toUpperCase() || undefined,
    contact: target.contact?.trim() || undefined,
    customerName: draft.customerName.trim(),
    customerEmail: draft.customerEmail.trim() || undefined,
    rating: draft.rating,
    comment: draft.comment.trim(),
    images: draft.images.length ? draft.images : undefined,
  };
}
