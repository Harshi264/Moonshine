"use client";

import { useState } from "react";
import { Boxes } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SegmentedControl } from "@/components/ui/segmented";
import { Table, TH, THead } from "@/components/ui/table";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { cn } from "@/lib/cn";
import type { AdminProduct, AdminProductQuery, Page } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { SearchField } from "@/components/ui/search-field";
import { TableSkeleton } from "@/components/admin/TableSkeleton";
import { InventoryProductRows } from "./_components/InventoryProductRows";

const PAGE_SIZE = 20;

type StockFilter = "all" | "low" | "out";

const FILTER_OPTIONS: { value: StockFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "low", label: "Low stock" },
  { value: "out", label: "Out of stock" },
];

function buildQuery(filter: StockFilter, search: string, page: number): AdminProductQuery {
  return {
    page,
    limit: PAGE_SIZE,
    ...(search ? { search } : {}),
    ...(filter === "low" ? { lowStock: true } : {}),
    ...(filter === "out" ? { status: "out_of_stock" as const } : {}),
  };
}

const replaceProduct = (page: Page<AdminProduct> | undefined, updated: AdminProduct): Page<AdminProduct> | undefined =>
  page && { ...page, items: page.items.map((item) => (item.id === updated.id ? updated : item)) };

export default function InventoryPage() {
  const [filter, setFilter] = useState<StockFilter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const query = buildQuery(filter, search, page);
  const products = useQuery(`admin-inventory:${JSON.stringify(query)}`, () => adminApi.products.list(query));

  const changeFilter = (next: StockFilter) => {
    setFilter(next);
    setPage(1);
  };

  const changeSearch = (next: string) => {
    setSearch(next);
    setPage(1);
  };

  const renderList = () => {
    if (products.error && !products.data) {
      return <LoadError title="Couldn't load stock levels" message={products.error} onRetry={products.reload} />;
    }
    if (!products.data) return <TableSkeleton label="Loading stock levels" />;
    if (!products.data.items.length) {
      return (
        <EmptyState
          icon={<Boxes className="size-5" />}
          title={filter === "all" && !search ? "No products yet" : "Nothing here"}
          description={filter === "all" && !search ? "Products you add show up here." : "No products match this filter. Stock looks healthy."}
        />
      );
    }
    return (
      <div className="space-y-3">
        <div aria-busy={products.loading} className={cn("transition-opacity", products.loading && "opacity-60")}>
          <Table>
            <THead>
              <tr>
                <TH>Product</TH>
                <TH>Stock</TH>
                <TH>New stock</TH>
                <TH className="text-right">
                  <span className="sr-only">Save</span>
                </TH>
              </tr>
            </THead>
            {products.data.items.map((product) => (
              <InventoryProductRows
                key={`${product.id}:${product.updatedAt}:${product.stock}`}
                product={product}
                onSaved={(updated) => products.setData((current) => replaceProduct(current, updated))}
              />
            ))}
          </Table>
        </div>
        <Pagination meta={products.data.meta} onPageChange={setPage} />
      </div>
    );
  };

  return (
    <>
      <PageHeader title="Inventory" description="Update stock as you make and sell pieces. Press Enter or Save on a row to store it." />
      <div className="space-y-4">
        <Card padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="sm:w-80">
            <SearchField label="Search inventory" placeholder="Search products" onSearch={changeSearch} />
          </div>
          <div role="group" aria-label="Stock filter">
            <SegmentedControl value={filter} onChange={changeFilter} options={FILTER_OPTIONS} />
          </div>
        </Card>
        {renderList()}
      </div>
    </>
  );
}
