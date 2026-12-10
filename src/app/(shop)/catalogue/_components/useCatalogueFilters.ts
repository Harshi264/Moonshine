"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { defaultSort, filtersToSearchString, parseFilters, type CatalogueFilters } from "./catalogue-filters";

const CLEARED: Partial<CatalogueFilters> = { category: "", search: "", minPrice: null, maxPrice: null };

export function useCatalogueFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = parseFilters(searchParams);

  const update = (patch: Partial<CatalogueFilters>, { scroll = false }: { scroll?: boolean } = {}) => {
    const next = { ...filters, page: 1, ...patch };
    // Keep "default" sorting following the context: best match while searching, newest otherwise.
    if (patch.sort === undefined && filters.sort === defaultSort(filters.search)) next.sort = defaultSort(next.search);
    const search = filtersToSearchString(next);
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll });
  };

  const clear = () => update(CLEARED);

  return { filters, update, clear };
}
