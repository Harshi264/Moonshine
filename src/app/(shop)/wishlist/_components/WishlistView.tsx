"use client";

import { ArrowRight, Heart } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { ProductGrid, ProductGridSkeleton } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { useWishlist } from "@/context/WishlistContext";
import { useQuery } from "@/hooks/useQuery";
import { ApiError } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import { plural } from "@/lib/format";
import type { Product } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";

interface SavedProducts {
  products: Product[];
  missingIds: string[];
}

const isNotFound = (reason: unknown): boolean => reason instanceof ApiError && reason.status === 404;

async function loadSavedProducts(ids: string[]): Promise<SavedProducts> {
  const results = await Promise.allSettled(ids.map((id) => shopApi.product(id)));
  const products: Product[] = [];
  const missingIds: string[] = [];
  results.forEach((result, index) => {
    if (result.status === "fulfilled") products.push(result.value.product);
    else if (isNotFound(result.reason)) missingIds.push(ids[index]);
    else throw result.reason;
  });
  return { products, missingIds };
}

export function WishlistView() {
  const wishlist = useWishlist();
  const ids = wishlist.productIds;
  const { data, error, reload } = useQuery(ids.length ? `wishlist:${ids.join(",")}` : null, () =>
    loadSavedProducts(ids).then((saved) => {
      saved.missingIds.forEach((id) => wishlist.remove(id));
      return saved.products;
    }),
  );
  const products = (data ?? []).filter((product) => wishlist.has(product.id));

  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <PageHeading
        eyebrow="Saved for later"
        title="Your wishlist"
        description={ids.length ? `${plural(ids.length, "piece")} you have your eye on.` : "Your personal collection of saved handmade pieces."}
      />
      {ids.length === 0 ? (
        <EmptyWishlist />
      ) : error && !data ? (
        <LoadError title="We couldn't load your wishlist" message={error} onRetry={reload} />
      ) : !data ? (
        <ProductGridSkeleton count={Math.min(ids.length, 8)} />
      ) : products.length === 0 ? (
        <EmptyWishlist />
      ) : (
        <ProductGrid products={products} />
      )}
    </Container>
  );
}

function EmptyWishlist() {
  return (
    <EmptyState
      icon={<Heart className="size-5" />}
      title="Your wishlist is empty"
      description="Tap the heart on any candle or resin piece to save it here for later."
      action={
        <LinkButton href="/catalogue" trailingIcon={<ArrowRight className="size-4" aria-hidden />}>
          Explore the catalogue
        </LinkButton>
      }
    />
  );
}
