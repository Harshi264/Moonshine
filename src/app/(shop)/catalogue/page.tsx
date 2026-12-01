import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/shop/Container";
import { ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { Skeleton } from "@/components/ui/skeleton";
import { CatalogueView } from "./_components/CatalogueView";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Browse hand-poured soy wax candles, resin crafts, custom bookmarks and gift hampers from The Little Cozy Moonshine.",
  alternates: { canonical: "/catalogue" },
};

function CatalogueFallback() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <div className="space-y-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-10 w-72 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-9 w-28 rounded-full" />
        ))}
      </div>
      <Skeleton className="h-24 w-full rounded-lg" />
      <ProductGridSkeleton count={8} />
    </Container>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<CatalogueFallback />}>
      <CatalogueView />
    </Suspense>
  );
}
