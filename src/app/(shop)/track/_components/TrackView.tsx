"use client";

import { useState } from "react";
import { PackageSearch } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { EmptyState } from "@/components/ui/empty-state";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import type { TrackedOrder } from "@/types/api";
import { TrackedOrderDetails } from "./TrackedOrderDetails";
import { TrackForm } from "./TrackForm";

export function TrackView({ initialOrderId }: { initialOrderId: string }) {
  const settings = useStoreSettings();
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  return (
    <Container className="max-w-5xl space-y-8 py-10 sm:py-14">
      <PageHeading
        eyebrow="Order status"
        title="Track your order"
        description="Enter your order ID and the phone number or email you used at checkout to see crafting progress, dispatch and delivery."
      />
      <TrackForm initialOrderId={initialOrderId} onFound={setOrder} />
      {order ? (
        <TrackedOrderDetails order={order} />
      ) : (
        <EmptyState
          icon={<PackageSearch className="size-6" />}
          title="Your order details will appear here"
          description={`Can't find your order ID? Check the confirmation email from ${settings.email}, or message us on WhatsApp with your phone number.`}
        />
      )}
    </Container>
  );
}
