import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Product } from "@/types/api";

const LINK = "rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral";

export function Breadcrumbs({ product }: { product: Product }) {
  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/catalogue", label: "Catalogue" },
    { href: `/catalogue?category=${product.category}`, label: product.categoryName },
  ];

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-body-sm text-foreground-muted">
        {crumbs.map((crumb) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            <Link href={crumb.href} className={LINK}>
              {crumb.label}
            </Link>
            <ChevronRight className="size-3.5 text-foreground-subtle" aria-hidden />
          </li>
        ))}
        <li aria-current="page" className="max-w-60 truncate font-medium text-foreground">
          {product.name}
        </li>
      </ol>
    </nav>
  );
}
