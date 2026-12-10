"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { Img } from "@/components/ui/image";
import { Price } from "@/components/ui/price";
import { RatingStars } from "@/components/ui/rating-stars";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/api";
import { categoryLabel } from "@/lib/format";

const TAG = "inline-flex h-[22px] items-center rounded-full px-2.5 text-[11px] font-semibold shadow-card-soft";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const wishlist = useWishlist();
  const { showToast } = useToast();
  const href = `/product/${product.slug}`;
  const soldOut = product.status === "out_of_stock" || product.stock <= 0;
  const needsChoice = product.variants.length > 0 || product.colorOptions.length > 0 || product.customizationFields.some((field) => field.required);
  const liked = wishlist.has(product.id);

  const addToCart = () => {
    addItem(product);
    showToast(`${product.name} added to your cart`, "success");
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-panel">
      <div className="relative">
        <Link href={href} aria-label={product.name}>
          <Img src={product.images[0]} alt={product.name} className="aspect-square transition-transform duration-500 group-hover:scale-[1.03]" sizes="(max-width: 640px) 50vw, 25vw" />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.isSale ? <span className={cn(TAG, "bg-coral text-white")}>{product.discountPercent}% off</span> : null}
          {product.isBestseller ? <span className={cn(TAG, "bg-surface text-foreground")}>Bestseller</span> : null}
          {product.isNewArrival ? <span className={cn(TAG, "bg-surface text-mint-fg")}>New</span> : null}
          {soldOut ? <span className={cn(TAG, "bg-foreground text-background")}>Sold out</span> : null}
        </div>
        <button
          type="button"
          onClick={() => wishlist.toggle(product.id)}
          aria-pressed={liked}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-surface/90 text-foreground shadow-card-soft backdrop-blur transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <Heart className={cn("size-4", liked && "fill-coral text-coral")} aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <p className="text-caption uppercase tracking-wide text-foreground-muted">{categoryLabel(product)}</p>
          <Link href={href} className="line-clamp-2 font-display text-h3 text-foreground transition-colors hover:text-coral">
            {product.name}
          </Link>
        </div>
        {product.reviewCount > 0 && product.rating !== null ? (
          <div className="flex items-center gap-1.5 text-caption text-foreground-muted">
            <RatingStars value={product.rating} size="sm" />
            <span>({product.reviewCount})</span>
          </div>
        ) : null}
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-border pt-3">
          <div className="space-y-0.5">
            <Price price={product.price} salePrice={product.salePrice} size="sm" />
            {!soldOut && product.stock <= 5 ? <p className="text-[11px] font-medium text-warning">Only {product.stock} left</p> : null}
          </div>
          {needsChoice ? (
            <Link
              href={href}
              className="spotlight inline-flex h-8 items-center rounded-md border border-border px-3 text-[13px] font-medium text-foreground hover:border-border-strong"
            >
              Choose options
            </Link>
          ) : (
            <button
              type="button"
              onClick={addToCart}
              disabled={soldOut}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-coral px-3 text-[13px] font-medium text-white transition-colors hover:bg-coral-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingBag className="size-3.5" aria-hidden />
              {soldOut ? "Sold out" : "Add"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
