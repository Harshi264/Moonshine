"use client";

import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import type { Category, ProductStatus } from "@/types/api";
import { SearchField } from "@/components/ui/search-field";

export interface ProductFilterValues {
  search: string;
  category: string;
  status: ProductStatus | "";
  lowStock: boolean;
}

export const NO_PRODUCT_FILTERS: ProductFilterValues = { search: "", category: "", status: "", lowStock: false };

const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "out_of_stock", label: "Out of stock" },
  { value: "hidden", label: "Hidden" },
];

interface ProductFiltersProps {
  value: ProductFilterValues;
  onChange: (value: ProductFilterValues) => void;
  categories: Category[] | undefined;
}

export function ProductFilters({ value, onChange, categories }: ProductFiltersProps) {
  return (
    <Card padding="sm" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_200px_180px_auto] lg:items-center">
      <SearchField label="Search products" placeholder="Search by name, tag or subcategory" onSearch={(search) => onChange({ ...value, search })} />
      <Select aria-label="Category" value={value.category} onChange={(event) => onChange({ ...value, category: event.target.value })}>
        <option value="">All categories</option>
        {(categories ?? []).map((category) => (
          <option key={category.id} value={category.slug}>
            {category.name}
          </option>
        ))}
      </Select>
      <Select aria-label="Status" value={value.status} onChange={(event) => onChange({ ...value, status: event.target.value as ProductStatus | "" })}>
        <option value="">All statuses</option>
        {STATUS_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <Toggle label="Low stock" hint="5 or fewer" checked={value.lowStock} onChange={(event) => onChange({ ...value, lowStock: event.target.checked })} />
    </Card>
  );
}
