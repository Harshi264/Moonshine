"use client";

import { ArrowLeft, PackageX } from "lucide-react";
import { Container } from "@/components/shop/Container";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { useQuery } from "@/hooks/useQuery";
import { ApiError } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import type { ProductDetail } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { Breadcrumbs } from "./Breadcrumbs";
import { ImageGallery } from "./ImageGallery";
import { ProductDetailsSections } from "./ProductDetailsSections";
import { ProductReviews } from "./ProductReviews";
import { ProductSkeleton } from "./ProductSkeleton";
import { PurchasePanel } from "./PurchasePanel";
import { RelatedProducts } from "./RelatedProducts";

function loadProduct(idOrSlug: string): Promise<ProductDetail | null> {
  return shopApi.product(idOrSlug).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  });
}

export function ProductView({ idOrSlug }: { idOrSlug: string }) {
  const { data, error, loading, reload } = useQuery(`product:${idOrSlug}`, () => loadProduct(idOrSlug));

  if (loading) return <ProductSkeleton />;
  if (error) {
    return (
      <Container className="py-10">
        <LoadError title="We couldn't load this product" message={error} onRetry={reload} />
      </Container>
    );
  }
  if (!data) return <ProductNotFound />;
  return <ProductContent key={data.product.id} detail={data} />;
}

function ProductContent({ detail }: { detail: ProductDetail }) {
  const { product, relatedProducts } = detail;
  return (
    <Container className="space-y-12 py-8 sm:space-y-16 sm:py-10">
      <div className="space-y-6">
        <Breadcrumbs product={product} />
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <ImageGallery images={product.images} name={product.name} discountPercent={product.isSale ? product.discountPercent : null} />
          <PurchasePanel detail={detail} />
        </div>
      </div>
      <ProductDetailsSections product={product} />
      <ProductReviews productId={product.id} ratingSummary={detail.ratingSummary} />
      {relatedProducts.length > 0 ? <RelatedProducts products={relatedProducts} /> : null}
    </Container>
  );
}

function ProductNotFound() {
  return (
    <Container className="py-16">
      <EmptyState
        icon={<PackageX className="size-5" />}
        title="We couldn't find that product"
        description="It may no longer be available, or the link might be out of date."
        action={
          <LinkButton href="/catalogue" leadingIcon={<ArrowLeft className="size-4" aria-hidden />}>
            Browse the catalogue
          </LinkButton>
        }
      />
    </Container>
  );
}
