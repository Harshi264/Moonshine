"use client";

import { SearchX } from "lucide-react";
import { ProductGrid, ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import type { QueryResult } from "@/hooks/useQuery";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import type { Page, Product } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";

interface CatalogueResultsProps {
  result: QueryResult<Page<Product>>;
  filtered: boolean;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
}

export function CatalogueResults({ result, filtered, onPageChange, onClearFilters }: CatalogueResultsProps) {
  const { data, error, loading, reload } = result;

  if (error && !data) return <LoadError title="We couldn't load products" message={error} onRetry={reload} />;
  if (!data) return <ProductGridSkeleton count={8} />;

  return (
    <section aria-label="Products" aria-busy={loading} className={cn("space-y-6 transition-opacity", loading && "opacity-60")}>
      {error ? <LoadError title="We couldn't refresh these results" message={error} onRetry={reload} /> : null}
      <p className="text-body-sm text-foreground-muted" aria-live="polite">
        {plural(data.meta.total, "product")}
      </p>
      {data.items.length === 0 ? (
        <EmptyState
          icon={<SearchX className="size-5" />}
          title="No products match"
          description={filtered ? "Try another category, a different search or a wider price range." : "New pieces are being poured. Check back soon."}
          action={
            filtered ? (
              <Button variant="secondary" onClick={onClearFilters}>
                Clear filters
              </Button>
            ) : null
          }
        />
      ) : (
        <ProductGrid products={data.items} />
      )}
      <Pagination meta={data.meta} onPageChange={onPageChange} />
    </section>
  );
}
