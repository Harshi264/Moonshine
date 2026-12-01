"use client";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { formatPrice } from "@/lib/format";
import type { CatalogueFilters } from "./catalogue-filters";

interface ActiveFiltersProps {
  filters: CatalogueFilters;
  categoryLabel: string | null;
  onChange: (patch: Partial<CatalogueFilters>) => void;
  onClear: () => void;
}

function priceLabel(minPrice: number | null, maxPrice: number | null): string | null {
  if (minPrice !== null && maxPrice !== null) return `${formatPrice(minPrice)} to ${formatPrice(maxPrice)}`;
  if (minPrice !== null) return `From ${formatPrice(minPrice)}`;
  if (maxPrice !== null) return `Up to ${formatPrice(maxPrice)}`;
  return null;
}

export function ActiveFilters({ filters, categoryLabel, onChange, onClear }: ActiveFiltersProps) {
  const price = priceLabel(filters.minPrice, filters.maxPrice);
  if (!categoryLabel && !filters.search && !price) return null;

  return (
    <div role="group" aria-label="Active filters" className="flex flex-wrap items-center gap-2">
      {categoryLabel ? (
        <Chip size="sm" onRemove={() => onChange({ category: "" })}>
          {categoryLabel}
        </Chip>
      ) : null}
      {filters.search ? (
        <Chip size="sm" onRemove={() => onChange({ search: "" })}>
          {`Search: ${filters.search}`}
        </Chip>
      ) : null}
      {price ? (
        <Chip size="sm" onRemove={() => onChange({ minPrice: null, maxPrice: null })}>
          {price}
        </Chip>
      ) : null}
      <Button variant="ghost" size="sm" onClick={onClear}>
        Clear all
      </Button>
    </div>
  );
}
