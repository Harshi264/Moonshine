import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSpinner } from "@/components/ui/skeleton";
import { OrdersView } from "./_components/OrdersView";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <Suspense fallback={<PageSpinner label="Loading orders" />}>
      <OrdersView />
    </Suspense>
  );
}
