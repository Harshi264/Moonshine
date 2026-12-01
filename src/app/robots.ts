import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://thelittlecozymoonshine.in";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/account", "/checkout", "/cart"] }],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
