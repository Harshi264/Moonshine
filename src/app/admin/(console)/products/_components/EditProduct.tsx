"use client";

import { PageHeader } from "@/components/admin/PageHeader";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { LoadError } from "@/components/ui/load-error";
import { ProductForm } from "./ProductForm";
import { ProductFormSkeleton } from "./ProductFormSkeleton";

export function EditProduct({ id }: { id: string }) {
  const product = useQuery(`admin-product:${id}`, () => adminApi.products.get(id));

  return (
    <>
      <PageHeader title="Edit product" description={product.data ? product.data.name : "Change details, prices, stock and images."} />
      {product.data ? (
        <ProductForm key={product.data.id} product={product.data} />
      ) : product.error ? (
        <LoadError title="Couldn't load this product" message={product.error} onRetry={product.reload} />
      ) : (
        <ProductFormSkeleton />
      )}
    </>
  );
}
