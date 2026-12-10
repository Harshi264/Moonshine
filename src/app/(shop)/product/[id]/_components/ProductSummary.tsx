import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/ui/rating-stars";
import { plural } from "@/lib/format";
import type { Product, RatingSummary } from "@/types/api";

const TEXT_LINK = "rounded-sm transition-colors hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral";

export function ProductSummary({ product, ratingSummary }: { product: Product; ratingSummary: RatingSummary }) {
  return (
    <div className="space-y-3">
      <p className="text-caption font-semibold uppercase tracking-[0.18em] text-coral">
        {(product.categories?.length ? product.categories : [{ id: product.categoryId, slug: product.category, name: product.categoryName }]).map((category, i) => (
          <span key={category.id}>
            {i > 0 ? <span className="text-foreground-muted"> · </span> : null}
            <Link href={`/catalogue?category=${category.slug}`} className={TEXT_LINK}>
              {category.name}
            </Link>
          </span>
        ))}
        {product.subcategory ? <span className="text-foreground-muted"> / {product.subcategory}</span> : null}
      </p>
      <h1 className="font-display text-h1 text-foreground sm:text-display">{product.name}</h1>
      <RatingLine productId={product.id} summary={ratingSummary} />
      {product.isBestseller || product.isNewArrival ? (
        <div className="flex flex-wrap gap-2">
          {product.isBestseller ? <Badge shape="pill">Bestseller</Badge> : null}
          {product.isNewArrival ? (
            <Badge variant="success" shape="pill">
              New arrival
            </Badge>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function RatingLine({ productId, summary }: { productId: string; summary: RatingSummary }) {
  if (summary.average === null || summary.count === 0) {
    return (
      <p className="text-body-sm text-foreground-muted">
        No reviews yet.{" "}
        <Link href={`/review?productId=${productId}`} className={`font-medium text-foreground underline underline-offset-4 ${TEXT_LINK}`}>
          Write the first review
        </Link>
      </p>
    );
  }
  return (
    <a href="#reviews" className={`inline-flex items-center gap-2 text-body-sm text-foreground-muted ${TEXT_LINK}`}>
      <RatingStars value={summary.average} />
      <span className="font-semibold text-foreground">{summary.average.toFixed(1)}</span>
      <span>({plural(summary.count, "review")})</span>
    </a>
  );
}
