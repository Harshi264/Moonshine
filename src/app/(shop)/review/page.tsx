import type { Metadata } from "next";
import { WriteReviewView } from "./_components/WriteReviewView";

export const metadata: Metadata = {
  title: "Write a review",
};

interface ReviewPageProps {
  searchParams: Promise<{ product?: string | string[]; productId?: string | string[]; orderId?: string | string[] }>;
}

const firstValue = (value: string | string[] | undefined): string => (typeof value === "string" ? value.trim() : "");

export default async function ReviewPage({ searchParams }: ReviewPageProps) {
  const { product, productId, orderId } = await searchParams;
  // Product pages link here with ?productId=, other entry points use ?product=.
  const linkedProduct = firstValue(product) || firstValue(productId);
  return <WriteReviewView initialProductId={linkedProduct} initialOrderId={firstValue(orderId)} />;
}
