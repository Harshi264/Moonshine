"use client";

import { useState } from "react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { accountApi } from "@/lib/api/account";
import { OrderHistoryItem } from "./OrderHistoryItem";

const PAGE_SIZE = 5;

export function OrderHistory() {
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const orders = useQuery(`account-orders:${page}`, () => accountApi.orders({ page, limit: PAGE_SIZE }));
  const data = orders.data;

  return (
    <SectionCard title="Order history" description="Every order placed with this account, newest first.">
      {orders.loading && !data ? (
        <div className="space-y-3" aria-label="Loading orders">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      ) : null}

      {orders.error ? (
        <Banner tone="danger" title="We couldn't load your orders" description={orders.error}>
          <Button variant="secondary" size="sm" onClick={orders.reload}>
            Try again
          </Button>
        </Banner>
      ) : null}

      {data && !data.items.length ? (
        <EmptyState
          icon={<ShoppingBag className="size-5" />}
          title="No orders yet"
          description="Your handcrafted finds will show up here once you place an order."
          action={
            <LinkButton href="/catalogue" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
              Browse candles and crafts
            </LinkButton>
          }
        />
      ) : null}

      {data?.items.length ? (
        <div aria-busy={orders.loading} className={orders.loading ? "space-y-4 opacity-60 transition-opacity" : "space-y-4 transition-opacity"}>
          <ul className="space-y-3">
            {data.items.map((order) => (
              <OrderHistoryItem
                key={order.id}
                order={order}
                expanded={expandedId === order.id}
                onToggle={() => setExpandedId((current) => (current === order.id ? null : order.id))}
              />
            ))}
          </ul>
          <Pagination
            meta={data.meta}
            onPageChange={(next) => {
              setPage(next);
              setExpandedId(null);
            }}
          />
        </div>
      ) : null}
    </SectionCard>
  );
}
