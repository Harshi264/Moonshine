import type { MetadataRoute } from "next";
import { API_URL } from "@/lib/api/config";
import type { Product } from "@/types/api";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://thelittlecozymoonshine.in";

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "daily" },
  { path: "/catalogue", priority: 0.9, changeFrequency: "daily" },
  { path: "/contact", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "weekly" },
  { path: "/candle-care", priority: 0.7, changeFrequency: "monthly" },
  { path: "/track", priority: 0.6, changeFrequency: "weekly" },
  { path: "/shipping", priority: 0.6, changeFrequency: "monthly" },
  { path: "/returns", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.5, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.5, changeFrequency: "monthly" },
];

async function loadProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products?limit=100`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const body = (await res.json()) as { data: Product[] };
    return body.data;
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await loadProducts();
  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${BASE_URL}${route.path}`,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...products.map((product) => ({
      url: `${BASE_URL}/product/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
