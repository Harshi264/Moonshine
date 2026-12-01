"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, type TabItem } from "@/components/ui/tabs";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { errorMessage } from "@/lib/api/errors";
import { cn } from "@/lib/cn";
import type { AdminReview, AdminReviewQuery, ReviewStatus } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { SearchField } from "@/components/ui/search-field";
import { ACTION_INPUT, ReviewCard, type ReviewAction } from "./_components/ReviewCard";

const PAGE_SIZE = 10;

type ReviewTab = ReviewStatus | "all";

const TAB_LABELS: { value: ReviewTab; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "hidden", label: "Hidden" },
  { value: "all", label: "All" },
];

const ACTION_MESSAGES: Record<ReviewAction, string> = {
  approve: "Review approved. It now shows on the product page.",
  reject: "Review rejected.",
  hide: "Review hidden from the shop.",
  feature: "Review featured.",
  unfeature: "Review no longer featured.",
};

function buildQuery(tab: ReviewTab, search: string, page: number): AdminReviewQuery {
  return { page, limit: PAGE_SIZE, ...(tab === "all" ? {} : { status: tab }), ...(search ? { search } : {}) };
}

function ReviewListSkeleton() {
  return (
    <div role="status" aria-label="Loading reviews" className="space-y-3">
      {[0, 1, 2].map((item) => (
        <Skeleton key={item} className="h-44 rounded-lg" />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<ReviewTab>("pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<AdminReview | null>(null);
  const query = buildQuery(tab, search, page);
  const reviews = useQuery(`admin-reviews:${JSON.stringify(query)}`, () => adminApi.reviews.list(query));
  const counts = reviews.data?.meta.statusCounts;

  const tabs: TabItem<ReviewTab>[] = TAB_LABELS.map(({ value, label }) => ({
    value,
    label,
    count: counts ? (value === "all" ? Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0) : (counts[value] ?? 0)) : undefined,
  }));

  const changeTab = (next: ReviewTab) => {
    setTab(next);
    setPage(1);
  };

  const changeSearch = (next: string) => {
    setSearch(next);
    setPage(1);
  };

  const moderate = async (review: AdminReview, action: ReviewAction) => {
    try {
      await adminApi.reviews.moderate(review.id, ACTION_INPUT[action]);
      showToast(ACTION_MESSAGES[action], "success");
      reviews.reload();
    } catch (error) {
      showToast(errorMessage(error, "Couldn't update the review."), "error");
    }
  };

  const remove = async (review: AdminReview) => {
    await adminApi.reviews.remove(review.id);
    setDeleting(null);
    showToast("Review deleted.", "success");
    reviews.reload();
  };

  const renderList = () => {
    if (reviews.error && !reviews.data) return <LoadError title="Couldn't load reviews" message={reviews.error} onRetry={reviews.reload} />;
    if (!reviews.data) return <ReviewListSkeleton />;
    if (!reviews.data.items.length) {
      return (
        <EmptyState
          icon={<Star className="size-5" />}
          title={search ? "No reviews match your search" : tab === "pending" ? "You're all caught up" : "No reviews here"}
          description={tab === "pending" && !search ? "New reviews wait here until you approve them." : "Try another tab or search."}
        />
      );
    }
    return (
      <div className="space-y-3">
        <div aria-busy={reviews.loading} className={cn("space-y-3 transition-opacity", reviews.loading && "opacity-60")}>
          {reviews.data.items.map((review) => (
            <ReviewCard key={review.id} review={review} onModerate={moderate} onDelete={setDeleting} />
          ))}
        </div>
        <Pagination meta={reviews.data.meta} onPageChange={setPage} />
      </div>
    );
  };

  return (
    <>
      <PageHeader title="Reviews" description="Approve reviews before they show in the shop, and feature the best ones." />
      <div className="space-y-4">
        <Card padding="none" className="overflow-hidden">
          <Tabs value={tab} onChange={changeTab} items={tabs} className="px-2" />
          <div className="p-3 sm:max-w-md">
            <SearchField label="Search reviews" placeholder="Search by customer, product or text" onSearch={changeSearch} />
          </div>
        </Card>
        {renderList()}
      </div>
      {deleting ? (
        <ConfirmDialog
          open
          onClose={() => setDeleting(null)}
          onConfirm={() => remove(deleting)}
          tone="danger"
          icon={Trash2}
          title="Delete this review?"
          description={`${deleting.customerName}'s review of ${deleting.productName} is removed for good. To take it off the shop but keep it, hide it instead.`}
          confirmLabel="Delete review"
          cancelLabel="Keep review"
        />
      ) : null}
    </>
  );
}
