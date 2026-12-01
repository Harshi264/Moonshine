import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import { RatingStars } from "@/components/ui/rating-stars";
import { formatDate } from "@/lib/format";
import type { Review } from "@/types/api";

interface ReviewCardProps {
  review: Review;
  showProduct?: boolean;
}

export function ReviewCard({ review, showProduct = false }: ReviewCardProps) {
  return (
    <Card as="article" padding="sm" className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <RatingStars value={review.rating} size="sm" />
        {review.verifiedPurchase ? (
          <Badge variant="success" shape="pill">
            <BadgeCheck className="size-3" aria-hidden />
            Verified order
          </Badge>
        ) : null}
      </div>
      <p className="text-body text-foreground">{review.comment}</p>
      {review.images.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {review.images.slice(0, 3).map((src, index) => (
            <Img
              key={`${index}-${src}`}
              src={src}
              alt={`Photo ${index + 1} shared by ${review.customerName}`}
              className="size-16 rounded-md border border-border"
              sizes="64px"
            />
          ))}
        </div>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-body-sm">
        <span className="font-medium text-foreground">{review.customerName}</span>
        {showProduct ? (
          <Link
            href={`/product/${review.productSlug}`}
            className="max-w-full truncate rounded-sm text-foreground-muted transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {review.productName}
          </Link>
        ) : (
          <time dateTime={review.createdAt} className="text-foreground-muted">
            {formatDate(review.createdAt)}
          </time>
        )}
      </div>
    </Card>
  );
}
