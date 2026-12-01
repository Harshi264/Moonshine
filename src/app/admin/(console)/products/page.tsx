"use client";

import { useState } from "react";
import { Package, Plus } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Pagination } from "@/components/ui/pagination";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import type { AdminProduct, AdminProductQuery } from "@/types/api";
import { DeleteProductDialog } from "./_components/DeleteProductDialog";
import { LoadError } from "@/components/ui/load-error";
import { NO_PRODUCT_FILTERS, ProductFilters, type ProductFilterValues } from "./_components/ProductFilters";
import { ProductTable } from "./_components/ProductTable";
import { TableSkeleton } from "@/components/admin/TableSkeleton";

const PAGE_SIZE = 20;

function buildQuery(filters: ProductFilterValues, page: number): AdminProductQuery {
  return {
    page,
    limit: PAGE_SIZE,
    ...(filters.search ? { search: filters.search } : {}),
    ...(filters.category ? { category: filters.category } : {}),
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.lowStock ? { lowStock: true } : {}),
  };
}

export default function ProductsPage() {
  const { can } = useAdminAuth();
  const canEdit = can("OWNER", "MANAGER");
  const [filters, setFilters] = useState<ProductFilterValues>(NO_PRODUCT_FILTERS);
  const [filterResets, setFilterResets] = useState(0);
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<AdminProduct | null>(null);
  const query = buildQuery(filters, page);
  const products = useQuery(`admin-products:${JSON.stringify(query)}`, () => adminApi.products.list(query));
  const categories = useQuery("admin-categories", () => adminApi.categories.list());
  const filtered = JSON.stringify(filters) !== JSON.stringify(NO_PRODUCT_FILTERS);

  const changeFilters = (next: ProductFilterValues) => {
    setFilters(next);
    setPage(1);
  };

  const clearFilters = () => {
    changeFilters(NO_PRODUCT_FILTERS);
    setFilterResets((count) => count + 1);
  };

  const renderList = () => {
    if (products.error && !products.data) {
      return <LoadError title="Couldn't load products" message={products.error} onRetry={products.reload} />;
    }
    if (!products.data) return <TableSkeleton label="Loading products" />;
    if (!products.data.items.length) {
      return (
        <EmptyState
          icon={<Package className="size-5" />}
          title={filtered ? "No products match these filters" : "No products yet"}
          description={filtered ? "Try a different search or clear the filters." : "Add your first candle or resin piece to start selling."}
          action={
            filtered ? (
              <Button variant="secondary" onClick={clearFilters}>
                Clear filters
              </Button>
            ) : canEdit ? (
              <LinkButton href="/admin/products/new" leadingIcon={<Plus className="size-4" aria-hidden />}>
                New product
              </LinkButton>
            ) : undefined
          }
        />
      );
    }
    return (
      <div className="space-y-3">
        {products.error ? <LoadError title="Couldn't refresh the list" message={products.error} onRetry={products.reload} /> : null}
        <ProductTable products={products.data.items} canEdit={canEdit} busy={products.loading} onDelete={setDeleting} />
        <Pagination meta={products.data.meta} onPageChange={setPage} />
      </div>
    );
  };

  return (
    <>
      <PageHeader
        title="Products"
        description={canEdit ? "Your catalogue of candles and resin crafts." : "Your catalogue. Only owners and managers can change products."}
        actions={
          canEdit ? (
            <LinkButton href="/admin/products/new" leadingIcon={<Plus className="size-4" aria-hidden />}>
              New product
            </LinkButton>
          ) : undefined
        }
      />
      <div className="space-y-4">
        <ProductFilters key={filterResets} value={filters} onChange={changeFilters} categories={categories.data} />
        {renderList()}
      </div>
      {deleting ? (
        <DeleteProductDialog
          product={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={() => {
            setDeleting(null);
            products.reload();
          }}
        />
      ) : null}
    </>
  );
}
