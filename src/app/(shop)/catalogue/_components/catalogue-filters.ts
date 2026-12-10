import type { ProductQuery, ProductSort } from "@/types/api";

export interface CatalogueFilters {
  category: string;
  search: string;
  sort: ProductSort;
  minPrice: number | null;
  maxPrice: number | null;
  page: number;
}

export interface SortOption {
  value: ProductSort;
  label: string;
}

export const SORT_OPTIONS: SortOption[] = [
  { value: "relevance", label: "Best match" },
  { value: "newest", label: "Newest first" },
  { value: "popular", label: "Most popular" },
  { value: "rating", label: "Top rated" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name-az", label: "Name: A to Z" },
  { value: "name-za", label: "Name: Z to A" },
];

export const DEFAULT_SORT: ProductSort = "newest";
export const PAGE_SIZE = 12;

export const SPECIAL_CATEGORIES = [
  { slug: "new-arrivals", label: "New arrivals" },
  { slug: "sale", label: "On sale" },
] as const;

/** Searches default to best match; browsing defaults to newest first. */
export const defaultSort = (search: string): ProductSort => (search ? "relevance" : DEFAULT_SORT);

export function toSort(value: string | null, search = ""): ProductSort {
  const found = SORT_OPTIONS.find((option) => option.value === value)?.value;
  if (!found || (found === "relevance" && !search)) return defaultSort(search);
  return found;
}

function toPrice(value: string | null): number | null {
  if (value === null || value.trim() === "") return null;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

function toPage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function parseFilters(params: Pick<URLSearchParams, "get">): CatalogueFilters {
  const search = (params.get("search") ?? "").trim();
  return {
    category: params.get("category") ?? "",
    search,
    sort: toSort(params.get("sort"), search),
    minPrice: toPrice(params.get("minPrice")),
    maxPrice: toPrice(params.get("maxPrice")),
    page: toPage(params.get("page")),
  };
}

export function filtersToSearchString(filters: CatalogueFilters): string {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.search) params.set("search", filters.search);
  if (toSort(filters.sort, filters.search) !== defaultSort(filters.search)) params.set("sort", filters.sort);
  if (filters.minPrice !== null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.page > 1) params.set("page", String(filters.page));
  return params.toString();
}

export function filtersToQuery(filters: CatalogueFilters): ProductQuery {
  return {
    category: filters.category || undefined,
    search: filters.search || undefined,
    sort: filters.sort,
    minPrice: filters.minPrice ?? undefined,
    maxPrice: filters.maxPrice ?? undefined,
    page: filters.page,
    limit: PAGE_SIZE,
  };
}

export function hasActiveFilters(filters: CatalogueFilters): boolean {
  return Boolean(filters.category || filters.search || filters.minPrice !== null || filters.maxPrice !== null);
}
