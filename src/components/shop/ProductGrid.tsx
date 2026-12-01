import { PackageSearch } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/types/api";
import { ProductCard } from "./ProductCard";

const GRID = "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4";

export function ProductGrid({ products, emptyTitle = "No products found", emptyDescription }: { products: Product[]; emptyTitle?: string; emptyDescription?: string }) {
  if (products.length === 0) {
    return <EmptyState icon={<PackageSearch className="size-5" />} title={emptyTitle} description={emptyDescription} />;
  }
  return (
    <div className={GRID}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={GRID} aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-lg border border-border bg-surface">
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
