"use client";

import { ArrowRight, PackageSearch } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductGrid, ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import type { Product, ProductQuery } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { SectionHeader } from "@/components/shop/SectionHeader";

type ShelfLayout = "grid" | "strip";

interface ProductShelfProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  query: ProductQuery;
  viewAllHref: string;
  emptyTitle: string;
  layout?: ShelfLayout;
}

export function ProductShelf({ id, eyebrow, title, description, query, viewAllHref, emptyTitle, layout = "grid" }: ProductShelfProps) {
  const { data, error, reload } = useQuery(`home:shelf:${id}`, () => shopApi.products(query));
  const headingId = `home-${id}`;
  const skeletonCount = query.limit ?? 4;

  return (
    <section aria-labelledby={headingId} className="space-y-8">
      <SectionHeader
        id={headingId}
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <LinkButton href={viewAllHref} variant="ghost" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
            View all
          </LinkButton>
        }
      />
      {error && !data ? (
        <LoadError title={`We couldn't load ${title.toLowerCase()}`} message={error} onRetry={reload} />
      ) : !data ? (
        layout === "strip" ? <StripSkeleton count={skeletonCount} /> : <ProductGridSkeleton count={skeletonCount} />
      ) : layout === "strip" ? (
        <ProductStrip products={data.items} emptyTitle={emptyTitle} />
      ) : (
        <ProductGrid products={data.items} emptyTitle={emptyTitle} />
      )}
    </section>
  );
}

const STRIP = "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-6 sm:px-0";
const STRIP_ITEM = "w-60 shrink-0 snap-start sm:w-72";

function ProductStrip({ products, emptyTitle }: { products: Product[]; emptyTitle: string }) {
  if (products.length === 0) {
    return <EmptyState icon={<PackageSearch className="size-5" />} title={emptyTitle} />;
  }
  return (
    <ul className={STRIP}>
      {products.map((product) => (
        <li key={product.id} className={STRIP_ITEM}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

function StripSkeleton({ count }: { count: number }) {
  return (
    <div className={STRIP} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={`${STRIP_ITEM} overflow-hidden rounded-lg border border-border bg-surface`}>
          <Skeleton className="aspect-square rounded-none" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
