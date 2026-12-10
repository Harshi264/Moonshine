"use client";

import { Container, PageHeading } from "@/components/shop/Container";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import type { Category } from "@/types/api";
import { ActiveFilters } from "./ActiveFilters";
import { CatalogueResults } from "./CatalogueResults";
import { CategoryChips } from "./CategoryChips";
import { PriceRangeFilter } from "./PriceRangeFilter";
import { SearchBox } from "./SearchBox";
import { filtersToQuery, filtersToSearchString, hasActiveFilters, SORT_OPTIONS, SPECIAL_CATEGORIES, toSort } from "./catalogue-filters";
import { useCatalogueFilters } from "./useCatalogueFilters";

function categoryLabel(slug: string, categories: Category[] | undefined): string | null {
  if (!slug) return null;
  const special = SPECIAL_CATEGORIES.find((category) => category.slug === slug);
  if (special) return special.label;
  return categories?.find((category) => category.slug === slug || category.id === slug)?.name ?? null;
}

export function CatalogueView() {
  const { filters, update, clear } = useCatalogueFilters();
  const categories = useQuery("catalogue:categories", shopApi.categories);
  const products = useQuery(`catalogue:products:${filtersToSearchString(filters)}`, () => shopApi.products(filtersToQuery(filters)));
  const selectedLabel = categoryLabel(filters.category, categories.data);

  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeading
        eyebrow="Shop"
        title={selectedLabel ?? "Studio catalogue"}
        description="Hand-poured soy wax candles, resin art decor, bookmarks and gift hampers, all made by hand in small batches."
      />

      <CategoryChips
        categories={categories.data}
        error={categories.error}
        onRetry={categories.reload}
        selected={filters.category}
        onSelect={(category) => update({ category })}
      />

      <Card padding="sm" className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_14rem_auto] lg:items-start">
        <SearchBox value={filters.search} onSearch={(search) => update({ search })} />
        <Select label="Sort by" value={filters.sort} onChange={(event) => update({ sort: toSort(event.target.value, filters.search) })}>
          {SORT_OPTIONS.filter((option) => option.value !== "relevance" || filters.search).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <PriceRangeFilter minPrice={filters.minPrice} maxPrice={filters.maxPrice} onApply={update} />
      </Card>

      <ActiveFilters filters={filters} categoryLabel={selectedLabel} onChange={update} onClear={clear} />

      <CatalogueResults
        result={products}
        filtered={hasActiveFilters(filters)}
        onPageChange={(page) => update({ page }, { scroll: true })}
        onClearFilters={clear}
      />
    </Container>
  );
}
