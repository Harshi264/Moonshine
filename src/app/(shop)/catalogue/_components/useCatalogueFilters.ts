"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { filtersToSearchString, parseFilters, type CatalogueFilters } from "./catalogue-filters";

const CLEARED: Partial<CatalogueFilters> = { category: "", search: "", minPrice: null, maxPrice: null };

export function useCatalogueFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = parseFilters(searchParams);

  const update = (patch: Partial<CatalogueFilters>, { scroll = false }: { scroll?: boolean } = {}) => {
    const search = filtersToSearchString({ ...filters, page: 1, ...patch });
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll });
  };

  const clear = () => update(CLEARED);

  return { filters, update, clear };
}
