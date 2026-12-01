import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { API_URL } from "@/lib/api/config";
import type { ProductDetail } from "@/types/api";
import { ProductView } from "./_components/ProductView";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

interface ProductEnvelope {
  success: boolean;
  data?: ProductDetail;
}

const DESCRIPTION_LENGTH = 160;

interface ProductLookup {
  detail: ProductDetail | null;
  missing: boolean;
}

async function fetchProduct(id: string): Promise<ProductLookup> {
  try {
    const response = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`, { next: { revalidate: 300 } });
    if (response.status === 404) return { detail: null, missing: true };
    if (!response.ok) return { detail: null, missing: false };
    const body = (await response.json()) as ProductEnvelope;
    return { detail: body.success && body.data ? body.data : null, missing: false };
  } catch {
    return { detail: null, missing: false };
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const { detail } = await fetchProduct(id);
  if (!detail) return { title: "Product not found", robots: { index: false } };

  const { product } = detail;
  const description = product.description.slice(0, DESCRIPTION_LENGTH) || `${product.name}, handmade by The Little Cozy Moonshine.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description, images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const { missing } = await fetchProduct(id);
  if (missing) notFound();
  return <ProductView idOrSlug={id} />;
}
