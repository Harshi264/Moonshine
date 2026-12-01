"use client";

import { MessageSquareHeart, PenLine } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { plural } from "@/lib/format";
import type { RatingSummary, Review } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { ReviewCard } from "@/components/shop/ReviewCard";
import { SectionHeader } from "@/components/shop/SectionHeader";

const GRID = "grid gap-4 sm:gap-6 md:grid-cols-3";

export function FeaturedReviews() {
  const { data, error, reload } = useQuery("home:featured-reviews", () => shopApi.reviews({ featured: true, limit: 3 }));

  return (
    <section aria-labelledby="home-reviews" className="space-y-8">
      <SectionHeader
        id="home-reviews"
        eyebrow="Kind words"
        title="Loved by candle and resin lovers"
        description={data ? ratingLine(data.meta.ratingSummary) : "Real feedback from customers who ordered from our studio."}
        action={
          <LinkButton href="/review" variant="secondary" leadingIcon={<PenLine className="size-4" aria-hidden />}>
            Write a review
          </LinkButton>
        }
      />
      {error && !data ? (
        <LoadError title="We couldn't load reviews" message={error} onRetry={reload} />
      ) : !data ? (
        <ReviewsSkeleton />
      ) : (
        <ReviewList reviews={data.items} />
      )}
    </section>
  );
}

function ratingLine(summary: RatingSummary): string {
  if (summary.average === null || summary.count === 0) return "Real feedback from customers who ordered from our studio.";
  return `Rated ${summary.average.toFixed(1)} out of 5 across ${plural(summary.count, "review")} from customers who ordered from our studio.`;
}

function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <EmptyState
        icon={<MessageSquareHeart className="size-5" />}
        title="No featured reviews yet"
        description="Ordered from us? Share a photo and a few words about your piece."
      />
    );
  }
  return (
    <ul className={GRID}>
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard review={review} showProduct />
        </li>
      ))}
    </ul>
  );
}

function ReviewsSkeleton() {
  return (
    <div className={GRID} aria-busy="true" aria-label="Loading reviews">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="space-y-3 rounded-lg border border-border bg-surface p-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-16 w-16" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
