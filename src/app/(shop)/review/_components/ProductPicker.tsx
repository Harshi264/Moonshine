"use client";

import { useRef, useState } from "react";
import { PackageSearch, Search } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Img } from "@/components/ui/image";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/api";

export type ProductChoice = Pick<Product, "id" | "name" | "images" | "categoryName">;

const SEARCH_DELAY_MS = 300;
const RESULT_LIMIT = 8;

interface ProductPickerProps {
  selected: ProductChoice | null;
  onSelect: (product: ProductChoice | null) => void;
  error?: string;
}

function SelectedProduct({ product, onChange }: { product: ProductChoice; onChange: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-tint p-3">
      <Img src={product.images[0]} alt={product.name} className="size-14 shrink-0 rounded-md border border-border" sizes="56px" />
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-body font-medium text-foreground">{product.name}</p>
        <p className="text-caption font-normal text-foreground-muted">{product.categoryName}</p>
      </div>
      <Button variant="ghost" size="sm" onClick={onChange}>
        Change
      </Button>
    </div>
  );
}

function SearchResults({ query, onSelect }: { query: string; onSelect: (product: ProductChoice) => void }) {
  const products = useQuery(`review-products:${query}`, () => shopApi.products({ search: query || undefined, limit: RESULT_LIMIT }));
  const items = products.data?.items;

  if (products.loading && !items) {
    return (
      <div className="space-y-2" aria-label="Loading products">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (products.error && !items) {
    return (
      <Banner tone="danger" title="We couldn't load products" description={products.error}>
        <Button variant="secondary" size="sm" onClick={products.reload}>
          Try again
        </Button>
      </Banner>
    );
  }

  if (!items?.length) {
    return <EmptyState icon={<PackageSearch className="size-5" />} title="No products match" description="Try a shorter name or a different word." className="py-6" />;
  }

  return (
    <ul className="max-h-80 space-y-2 overflow-y-auto pr-1" aria-busy={products.loading}>
      {items.map((product) => (
        <li key={product.id}>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="spotlight flex w-full items-center gap-3 rounded-lg border border-border bg-surface p-2.5 text-left transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            <Img src={product.images[0]} alt="" className="size-12 shrink-0 rounded-md" sizes="48px" />
            <span className="min-w-0 flex-1">
              <span className="line-clamp-1 block text-body-sm font-medium text-foreground">{product.name}</span>
              <span className="block text-caption font-normal text-foreground-muted">{product.categoryName}</span>
            </span>
            <span className="text-body-sm tabular-nums text-foreground-muted">{formatPrice(product.salePrice ?? product.price)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function ProductPicker({ selected, onSelect, error }: ProductPickerProps) {
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (selected) return <SelectedProduct product={selected} onChange={() => onSelect(null)} />;

  const handleTermChange = (value: string) => {
    setTerm(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setQuery(value.trim()), SEARCH_DELAY_MS);
  };

  return (
    <div className="space-y-3">
      <Input
        label="Find the product"
        type="search"
        placeholder="Search candles, coasters, gift sets"
        leadingIcon={<Search className="size-4" aria-hidden />}
        value={term}
        onChange={(event) => handleTermChange(event.target.value)}
        error={error}
      />
      <SearchResults query={query} onSelect={onSelect} />
    </div>
  );
}
