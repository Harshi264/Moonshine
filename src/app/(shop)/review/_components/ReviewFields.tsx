"use client";

import { ImageUploader } from "@/components/ui/image-uploader";
import { Input } from "@/components/ui/input";
import { RatingStars } from "@/components/ui/rating-stars";
import { Textarea } from "@/components/ui/textarea";
import { shopApi } from "@/lib/api/shop";
import { COMMENT_MAX_LENGTH, COMMENT_MIN_LENGTH, MAX_REVIEW_PHOTOS, type ReviewDraft, type ReviewDraftErrors } from "./reviewDraft";

const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Loved it"];

interface ReviewFieldsProps {
  draft: ReviewDraft;
  errors: ReviewDraftErrors;
  onChange: (patch: Partial<ReviewDraft>) => void;
  disabled?: boolean;
}

export function ReviewFields({ draft, errors, onChange, disabled }: ReviewFieldsProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <p className="text-[13px] font-medium text-foreground">
          Your rating
        </p>
        <div className="flex items-center gap-3">
          <RatingStars value={draft.rating} size="lg" onChange={(rating) => onChange({ rating })} />
          <span className="text-body-sm text-foreground-muted">{RATING_WORDS[draft.rating] ?? ""}</span>
        </div>
        {errors.rating ? <p className="text-xs font-medium text-danger">{errors.rating}</p> : null}
      </div>

      <Textarea
        label="Your review"
        rows={5}
        counterMax={COMMENT_MAX_LENGTH}
        placeholder="Tell us about the scent, the throw, the resin finish, the packaging..."
        hint={`At least ${COMMENT_MIN_LENGTH} characters.`}
        value={draft.comment}
        onChange={(event) => onChange({ comment: event.target.value })}
        error={errors.comment}
        disabled={disabled}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Your name"
          autoComplete="name"
          placeholder="e.g. Ananya Roy"
          hint="Shown with your review."
          value={draft.customerName}
          onChange={(event) => onChange({ customerName: event.target.value })}
          error={errors.customerName}
          disabled={disabled}
        />
        <Input
          label="Email (optional)"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          hint="Never shown publicly."
          value={draft.customerEmail}
          onChange={(event) => onChange({ customerEmail: event.target.value })}
          error={errors.customerEmail}
          disabled={disabled}
        />
      </div>

      <div className="space-y-1.5">
        <ImageUploader
          label="Photos (optional)"
          hint={`Up to ${MAX_REVIEW_PHOTOS} photos. JPEG, PNG, WebP or GIF under 5 MB each.`}
          value={draft.images}
          onChange={(images) => onChange({ images })}
          upload={shopApi.uploadImage}
          maxFiles={MAX_REVIEW_PHOTOS}
        />
        {errors.images ? <p className="text-xs font-medium text-danger">{errors.images}</p> : null}
      </div>
    </div>
  );
}
