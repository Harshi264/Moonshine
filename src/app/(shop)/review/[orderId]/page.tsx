import type { Metadata } from "next";
import { OrderReviewView } from "./_components/OrderReviewView";

export const metadata: Metadata = {
  title: "Review your order",
};

interface OrderReviewPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderReviewPage({ params }: OrderReviewPageProps) {
  const { orderId } = await params;
  return <OrderReviewView orderId={orderId.toUpperCase()} />;
}
