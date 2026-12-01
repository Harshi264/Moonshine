import type { Metadata } from "next";
import { TrackView } from "./_components/TrackView";

export const metadata: Metadata = {
  title: "Track your order",
};

interface TrackPageProps {
  searchParams: Promise<{ orderId?: string | string[] }>;
}

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const { orderId } = await searchParams;
  return <TrackView initialOrderId={typeof orderId === "string" ? orderId.slice(0, 40) : ""} />;
}
