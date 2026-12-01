"use client";

import { useState } from "react";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import { withoutKeys } from "@/lib/validation";
import {
  EMPTY_DRAFT,
  toReviewInput,
  validateReviewDraft,
  type ReviewDefaults,
  type ReviewDraft,
  type ReviewDraftErrors,
  type ReviewDraftField,
  type ReviewTarget,
} from "./reviewDraft";

export function useReviewForm(defaults: ReviewDefaults) {
  const [edits, setEdits] = useState<Partial<ReviewDraft>>({});
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const draft: ReviewDraft = { ...EMPTY_DRAFT, ...defaults, ...edits };
  const clientErrors = validateReviewDraft(draft);
  const errors = Object.fromEntries(
    (Object.keys(EMPTY_DRAFT) as ReviewDraftField[]).map((field) => [field, (attempted ? clientErrors[field] : undefined) ?? serverErrors[field]]),
  ) as ReviewDraftErrors;

  const update = (patch: Partial<ReviewDraft>) => {
    setEdits((current) => ({ ...current, ...patch }));
    setServerErrors((current) => withoutKeys(current, Object.keys(patch)));
  };

  const clearServerError = (field: string) => setServerErrors((current) => withoutKeys(current, [field]));

  const submit = async (target: ReviewTarget | null) => {
    setAttempted(true);
    setFailure(null);
    if (!target || Object.keys(clientErrors).length) return;
    setSubmitting(true);
    try {
      const result = await shopApi.submitReview(toReviewInput(draft, target));
      setSuccessMessage(result.message);
    } catch (error) {
      setServerErrors(fieldErrors(error));
      setFailure(errorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setEdits({});
    setAttempted(false);
    setServerErrors({});
    setFailure(null);
    setSuccessMessage(null);
  };

  return { draft, errors, attempted, serverErrors, submitting, failure, successMessage, update, clearServerError, submit, reset };
}
