"use client";

import type { FormEvent } from "react";
import { CheckCircle2, PenLine, Send } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Img } from "@/components/ui/image";
import type { OrderItem } from "@/types/api";
import { ReviewFields } from "@/app/(shop)/review/_components/ReviewFields";
import type { ReviewDefaults } from "@/app/(shop)/review/_components/reviewDraft";
import { useReviewForm } from "@/app/(shop)/review/_components/useReviewForm";

interface OrderItemReviewProps {
  item: OrderItem;
  productId: string;
  orderId: string;
  contact: string | undefined;
  defaults: ReviewDefaults;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderItemReview({ item, productId, orderId, contact, defaults, open, onOpenChange }: OrderItemReviewProps) {
  const form = useReviewForm(defaults);
  const reviewed = Boolean(form.successMessage);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void form.submit({ productId, orderId, contact });
  };

  return (
    <li>
      <Card padding="sm" className="space-y-4">
        <div className="flex items-center gap-3">
          <Img src={item.productImage} alt={item.productName} className="size-16 shrink-0 rounded-md border border-border" sizes="64px" />
          <div className="min-w-0 flex-1">
            <p className="line-clamp-2 text-body font-medium text-foreground">{item.productName}</p>
            {item.variantName ? <p className="text-body-sm text-foreground-muted">{item.variantName}</p> : null}
          </div>
          {reviewed ? (
            <span className="flex items-center gap-1.5 text-body-sm font-medium text-mint-fg dark:text-mint">
              <CheckCircle2 className="size-4" aria-hidden />
              Reviewed
            </span>
          ) : !open ? (
            <Button variant="secondary" size="sm" leadingIcon={<PenLine className="size-4" aria-hidden />} onClick={() => onOpenChange(true)}>
              Write a review
            </Button>
          ) : null}
        </div>

        {form.successMessage ? <Banner tone="success" title="Thank you for your review" description={form.successMessage} /> : null}

        {open && !reviewed ? (
          <form noValidate onSubmit={handleSubmit} className="animate-reveal space-y-5 border-t border-border pt-4">
            <ReviewFields draft={form.draft} errors={form.errors} onChange={form.update} disabled={form.submitting} />
            {form.failure ? <Banner tone="danger" title="We couldn't submit your review" description={form.failure} /> : null}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={form.submitting}>
                Cancel
              </Button>
              <Button type="submit" loading={form.submitting} leadingIcon={<Send className="size-4" aria-hidden />}>
                Submit review
              </Button>
            </div>
          </form>
        ) : null}
      </Card>
    </li>
  );
}
