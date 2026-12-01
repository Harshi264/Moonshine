import { ProductGrid } from "@/components/shop/ProductGrid";
import type { Product } from "@/types/api";
import { SectionHeader } from "@/components/shop/SectionHeader";

const MAX_RELATED = 4;

export function RelatedProducts({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="related-products" className="space-y-6">
      <SectionHeader id="related-products" eyebrow="Pairs well with" title="You may also like" />
      <ProductGrid products={products.slice(0, MAX_RELATED)} />
    </section>
  );
}
