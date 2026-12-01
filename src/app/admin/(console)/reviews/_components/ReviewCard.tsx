"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Award, Ban, CircleCheck, EyeOff, ShieldCheck, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { RatingStars } from "@/components/ui/rating-stars";
import { ReviewStatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/format";
import type { AdminReview, ReviewModerationInput } from "@/types/api";

export type ReviewAction = "approve" | "reject" | "hide" | "feature" | "unfeature";

export const ACTION_INPUT: Record<ReviewAction, ReviewModerationInput> = {
  approve: { status: "approved" },
  reject: { status: "rejected" },
  hide: { status: "hidden" },
  feature: { isFeatured: true },
  unfeature: { isFeatured: false },
};

interface ReviewCardProps {
  review: AdminReview;
  onModerate: (review: AdminReview, action: ReviewAction) => Promise<void>;
  onDelete: (review: AdminReview) => void;
}

interface ActionButton {
  action: ReviewAction;
  label: string;
  icon: ReactNode;
}

function availableActions(review: AdminReview): ActionButton[] {
  const actions: (ActionButton | null)[] = [
    review.status !== "approved" ? { action: "approve", label: "Approve", icon: <CircleCheck className="size-4" aria-hidden /> } : null,
    review.status !== "rejected" ? { action: "reject", label: "Reject", icon: <Ban className="size-4" aria-hidden /> } : null,
    review.status !== "hidden" ? { action: "hide", label: "Hide", icon: <EyeOff className="size-4" aria-hidden /> } : null,
    review.isFeatured
      ? { action: "unfeature", label: "Unfeature", icon: <Award className="size-4" aria-hidden /> }
      : { action: "feature", label: "Feature", icon: <Award className="size-4" aria-hidden /> },
  ];
  return actions.filter((action) => action !== null);
}

export function ReviewCard({ review, onModerate, onDelete }: ReviewCardProps) {
  const [pending, setPending] = useState<ReviewAction | null>(null);

  const run = async (action: ReviewAction) => {
    setPending(action);
    try {
      await onModerate(review, action);
    } finally {
      setPending(null);
    }
  };

  return (
    <Card as="article" padding="sm" className="space-y-3 sm:p-5" aria-label={`Review by ${review.customerName}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <Link
            href={`/product/${review.productSlug}`}
            target="_blank"
            className="block truncate text-body font-semibold text-foreground hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {review.productName}
          </Link>
          <p className="text-body-sm text-foreground-muted">
            {review.customerName}
            {review.customerEmail ? ` · ${review.customerEmail}` : ""} · {formatDate(review.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {review.verifiedPurchase ? (
            <Badge variant="success" title={review.orderId ? `Order ${review.orderId}` : undefined}>
              <ShieldCheck className="size-3" aria-hidden />
              Verified purchase
            </Badge>
          ) : null}
          {review.isFeatured ? <Badge variant="brand">Featured</Badge> : null}
          <ReviewStatusBadge status={review.status} />
        </div>
      </div>

      <RatingStars value={review.rating} size="sm" />
      <p className="whitespace-pre-line text-body text-foreground">{review.comment}</p>

      {review.images.length ? (
        <ul className="flex flex-wrap gap-2" aria-label="Customer photos">
          {review.images.map((url, index) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer" className="block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
                <Img src={url} alt={`Photo ${index + 1} from ${review.customerName}`} className="size-16 rounded-md border border-border" sizes="64px" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
        {availableActions(review).map(({ action, label, icon }) => (
          <Button key={action} variant="secondary" size="sm" onClick={() => void run(action)} loading={pending === action} disabled={pending !== null} leadingIcon={icon}>
            {label}
          </Button>
        ))}
        <Button
          variant="danger-ghost"
          size="sm"
          className="sm:ml-auto"
          onClick={() => onDelete(review)}
          disabled={pending !== null}
          leadingIcon={<Trash2 className="size-4" aria-hidden />}
        >
          Delete
        </Button>
      </div>
    </Card>
  );
}
