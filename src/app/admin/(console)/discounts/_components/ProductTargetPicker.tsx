"use client";

import { useState } from "react";
import { Img } from "@/components/ui/image";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import type { AdminProduct } from "@/types/api";
import { SearchField } from "@/components/ui/search-field";
import { categoryLabel } from "@/lib/format";

const RESULT_LIMIT = 6;

interface ProductTargetPickerProps {
  value: string;
  onChange: (productId: string) => void;
  error?: string;
}

function ProductSummary({ product }: { product: AdminProduct }) {
  return (
    <span className="flex min-w-0 flex-1 items-center gap-3 text-left">
      <Img src={product.images[0]} alt="" className="size-10 shrink-0 rounded-md border border-border" sizes="40px" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-body-sm font-semibold text-foreground">{product.name}</span>
        <span className="block truncate text-caption text-foreground-muted">{categoryLabel(product)}</span>
      </span>
      <Price price={product.price} salePrice={product.salePrice} size="sm" />
    </span>
  );
}

function SelectedProduct({ productId, picked, onClear }: { productId: string; picked: AdminProduct | null; onClear: () => void }) {
  const known = picked?.id === productId ? picked : null;
  const fetched = useQuery(known ? null : `admin-product:${productId}`, () => adminApi.products.get(productId));
  const product = known ?? fetched.data;

  return (
    <div className="flex items-center gap-3 rounded-md border border-coral bg-coral-soft/40 p-3">
      {product ? (
        <ProductSummary product={product} />
      ) : fetched.error ? (
        <p className="flex-1 text-body-sm text-danger">{fetched.error}</p>
      ) : (
        <Skeleton className="h-10 flex-1" />
      )}
      <Button variant="secondary" size="sm" onClick={onClear}>
        Change
      </Button>
    </div>
  );
}

export function ProductTargetPicker({ value, onChange, error }: ProductTargetPickerProps) {
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<AdminProduct | null>(null);
  const results = useQuery(value ? null : `discount-product-search:${search}`, () =>
    adminApi.products.list({ limit: RESULT_LIMIT, ...(search ? { search } : {}) }),
  );

  const clear = () => {
    setSearch("");
    onChange("");
  };

  if (value) return <SelectedProduct productId={value} picked={picked} onClear={clear} />;

  const pick = (product: AdminProduct) => {
    setPicked(product);
    onChange(product.id);
  };

  return (
    <div className="space-y-2">
      <SearchField label="Search for a product" placeholder="Search products" onSearch={setSearch} />
      <div className="rounded-md border border-border">
        {results.error ? (
          <p className="p-3 text-body-sm text-danger">{results.error}</p>
        ) : !results.data ? (
          <div className="space-y-2 p-3" role="status" aria-label="Loading products">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
        ) : results.data.items.length === 0 ? (
          <p className="p-3 text-body-sm text-foreground-muted">No products match “{search}”.</p>
        ) : (
          <ul className="divide-y divide-border" aria-label="Matching products">
            {results.data.items.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => pick(product)}
                  className="spotlight flex w-full items-center gap-3 px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral"
                >
                  <ProductSummary product={product} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error ? <p className="text-xs font-medium text-danger">{error}</p> : null}
    </div>
  );
}
