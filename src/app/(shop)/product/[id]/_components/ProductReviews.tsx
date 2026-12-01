"use client";

import { useState } from "react";
import { MessageSquareHeart, PenLine } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { cn } from "@/lib/cn";
import type { RatingSummary } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { ReviewCard } from "@/components/shop/ReviewCard";
import { SectionHeader } from "@/components/shop/SectionHeader";
import { RatingDistribution } from "./RatingDistribution";

const REVIEWS_PER_PAGE = 5;

interface ProductReviewsProps {
  productId: string;
  ratingSummary: RatingSummary;
}

export function ProductReviews({ productId, ratingSummary }: ProductReviewsProps) {
  const [page, setPage] = useState(1);
  const { data, error, loading, reload } = useQuery(`product-reviews:${productId}:${page}`, () =>
    shopApi.reviews({ productId, page, limit: REVIEWS_PER_PAGE }),
  );

  return (
    <section id="reviews" aria-labelledby="product-reviews" className="scroll-mt-24 space-y-6">
      <SectionHeader
        id="product-reviews"
        title="Customer reviews"
        action={
          <LinkButton href={`/review?productId=${productId}`} variant="secondary" leadingIcon={<PenLine className="size-4" aria-hidden />}>
            Write a review
          </LinkButton>
        }
      />
      <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <RatingDistribution summary={data?.meta.ratingSummary ?? ratingSummary} />
        <div className={cn("space-y-4 transition-opacity", loading && data && "opacity-60")} aria-busy={loading}>
          {error && !data ? (
            <LoadError title="We couldn't load reviews" message={error} onRetry={reload} />
          ) : !data ? (
            <ReviewListSkeleton />
          ) : data.items.length === 0 ? (
            <EmptyState
              icon={<MessageSquareHeart className="size-5" />}
              title="No reviews yet"
              description="Ordered this piece? Be the first to share how it looks in your home."
            />
          ) : (
            <>
              <ul className="space-y-4">
                {data.items.map((review) => (
                  <li key={review.id}>
                    <ReviewCard review={review} />
                  </li>
                ))}
              </ul>
              <Pagination meta={data.meta} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function ReviewListSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading reviews">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="space-y-3 rounded-lg border border-border bg-surface p-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
