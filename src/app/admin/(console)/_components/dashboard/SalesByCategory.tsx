import { SectionCard } from "@/components/ui/card";
import { formatPrice, plural } from "@/lib/format";
import type { AnalyticsOverview } from "@/types/api";

type CategorySales = AnalyticsOverview["salesByCategory"][number];

export function SalesByCategory({ categories }: { categories: CategorySales[] }) {
  const top = Math.max(...categories.map((category) => category.revenue), 0);

  return (
    <SectionCard title="Sales by category" description="Last 30 days">
      {categories.length === 0 ? (
        <p className="text-body text-foreground-muted">No sales in the last 30 days yet.</p>
      ) : (
        <ul className="space-y-3">
          {categories.map((category) => (
            <li key={category.category} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3 text-body">
                <span className="min-w-0 truncate font-medium text-foreground">{category.categoryName}</span>
                <span className="shrink-0 tabular-nums text-foreground">{formatPrice(category.revenue)}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted" aria-hidden>
                  <div className="h-full rounded-full bg-mint" style={{ width: `${top > 0 ? Math.max(2, (category.revenue / top) * 100) : 0}%` }} />
                </div>
                <span className="shrink-0 text-caption text-foreground-muted">{plural(category.units, "unit")}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
