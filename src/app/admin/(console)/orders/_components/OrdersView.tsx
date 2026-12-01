"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, type TabItem } from "@/components/ui/tabs";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import type { AdminOrderQuery, OrderStatus } from "@/types/api";
import { OrderDetail } from "./OrderDetail";
import { EMPTY_ORDER_FILTERS, OrderFilters, type OrderFilterValues } from "./OrderFilters";
import { OrdersTable } from "./OrdersTable";
import { ORDER_STATUSES, endOfDayIso, startOfDayIso } from "./orderOptions";

const PAGE_SIZE = 20;

type StatusTab = OrderStatus | "all";

function buildQuery(status: StatusTab, search: string, filters: OrderFilterValues, page: number): AdminOrderQuery {
  const validRange = !(filters.from && filters.to && filters.to < filters.from);
  return {
    page,
    limit: PAGE_SIZE,
    status: status === "all" ? undefined : status,
    search: search || undefined,
    paymentStatus: filters.paymentStatus || undefined,
    paymentMethod: filters.paymentMethod || undefined,
    from: validRange ? startOfDayIso(filters.from) : undefined,
    to: validRange ? endOfDayIso(filters.to) : undefined,
  };
}

function TableSkeleton() {
  return (
    <div className="space-y-2" aria-busy="true" aria-label="Loading orders">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-14 w-full" />
      ))}
    </div>
  );
}

export function OrdersView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const openOrderId = searchParams.get("order");

  const [status, setStatus] = useState<StatusTab>("all");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<OrderFilterValues>(EMPTY_ORDER_FILTERS);
  const [page, setPage] = useState(1);

  const query = buildQuery(status, search, filters, page);
  const orders = useQuery(`admin-orders:${JSON.stringify(query)}`, () => adminApi.orders.list(query));
  const counts = orders.data?.meta.statusCounts ?? {};
  const totalCount = Object.values(counts).reduce((sum, count) => sum + (count ?? 0), 0);
  const hasFilters = Boolean(search || filters.paymentStatus || filters.paymentMethod || filters.from || filters.to || status !== "all");

  const tabs: TabItem<StatusTab>[] = [
    { value: "all", label: "All", count: orders.data ? totalCount : undefined },
    ...ORDER_STATUSES.map((value) => ({ value, label: value, count: orders.data ? (counts[value] ?? 0) : undefined })),
  ];

  const openOrder = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("order", id);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const closeOrder = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("order");
    const rest = params.toString();
    router.replace(rest ? `${pathname}?${rest}` : pathname, { scroll: false });
  };

  const changeStatus = (next: StatusTab) => {
    setStatus(next);
    setPage(1);
  };

  const changeSearch = (next: string) => {
    setSearch(next);
    setPage(1);
  };

  const changeFilters = (next: OrderFilterValues) => {
    setFilters(next);
    setPage(1);
  };

  const items = orders.data?.items ?? [];

  return (
    <>
      <PageHeader title="Orders" description="Confirm, prepare and ship orders, and keep customers in the loop." />
      <div className="space-y-4">
        <Tabs value={status} onChange={changeStatus} items={tabs} />
        <Card padding="sm">
          <OrderFilters values={filters} onChange={changeFilters} onSearch={changeSearch} />
        </Card>
        {orders.error ? (
          <Banner tone="danger" title="We couldn't load orders" description={orders.error}>
            <Button variant="secondary" size="sm" onClick={orders.reload}>
              Try again
            </Button>
          </Banner>
        ) : null}
        {!orders.data && orders.loading ? <TableSkeleton /> : null}
        {orders.data && items.length === 0 ? (
          <Card>
            <EmptyState
              icon={<ShoppingBag className="size-5" />}
              title={hasFilters ? "No orders match these filters" : "No orders yet"}
              description={hasFilters ? "Try another status, a wider date range or a shorter search." : "New orders from the storefront show up here."}
            />
          </Card>
        ) : null}
        {items.length > 0 ? (
          <div className={orders.loading ? "opacity-60 transition-opacity" : "transition-opacity"} aria-busy={orders.loading}>
            <OrdersTable orders={items} onOpen={openOrder} />
          </div>
        ) : null}
        {orders.data ? <Pagination meta={orders.data.meta} onPageChange={setPage} /> : null}
      </div>
      {openOrderId ? <OrderDetail key={openOrderId} orderId={openOrderId} onClose={closeOrder} onChanged={orders.reload} /> : null}
    </>
  );
}
