import type { Metadata } from "next";
import { CheckoutView } from "./_components/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
};

interface CheckoutPageProps {
  searchParams: Promise<{ coupon?: string | string[] }>;
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { coupon } = await searchParams;
  const initialCoupon = typeof coupon === "string" ? coupon.trim().toUpperCase().slice(0, 30) : "";
  return <CheckoutView initialCoupon={initialCoupon} />;
}
