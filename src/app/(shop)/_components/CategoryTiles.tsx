"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, LayoutGrid } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Img } from "@/components/ui/image";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { plural } from "@/lib/format";
import type { Category } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { SectionHeader } from "@/components/shop/SectionHeader";

const GRID = "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4";

export function CategoryTiles() {
  const { data, error, reload } = useQuery("home:categories", shopApi.categories);

  return (
    <section aria-labelledby="home-categories" className="space-y-8">
      <SectionHeader
        id="home-categories"
        eyebrow="Collections"
        title="Explore our handcrafted collections"
        description="Every piece is hand-poured, moulded and finished with botanicals and fine detail."
        action={
          <LinkButton href="/catalogue" variant="ghost" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
            View all
          </LinkButton>
        }
      />
      {error && !data ? (
        <LoadError title="We couldn't load our collections" message={error} onRetry={reload} />
      ) : !data ? (
        <CategoryTilesSkeleton />
      ) : (
        <CategoryGrid categories={data.filter((category) => category.isActive)} />
      )}
    </section>
  );
}

function CategoryGrid({ categories }: { categories: Category[] }) {
  if (categories.length === 0) {
    return <EmptyState icon={<LayoutGrid className="size-5" />} title="Collections are coming soon" description="Browse every product in the catalogue in the meantime." />;
  }
  return (
    <ul className={GRID}>
      {categories.map((category) => (
        <li key={category.id}>
          <CategoryTile category={category} />
        </li>
      ))}
    </ul>
  );
}

function CategoryTile({ category }: { category: Category }) {
  return (
    <Link
      href={`/catalogue?category=${category.slug}`}
      className="spotlight group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Img src={category.image} alt="" className="aspect-[4/3]" sizes="(max-width: 1024px) 50vw, 25vw" />
      <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0 space-y-0.5">
          <h3 className="truncate font-display text-h4 text-foreground sm:text-h3">{category.name}</h3>
          {category.productCount !== undefined ? <p className="text-caption text-foreground-muted">{plural(category.productCount, "piece")}</p> : null}
        </div>
        <ChevronRight className="size-4 shrink-0 text-foreground-subtle transition-colors group-hover:text-coral" aria-hidden />
      </div>
    </Link>
  );
}

function CategoryTilesSkeleton() {
  return (
    <div className={GRID} aria-busy="true" aria-label="Loading collections">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-lg border border-border bg-surface">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
