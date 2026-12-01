import { SectionCard } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { cn } from "@/lib/cn";
import { formatPrice, plural } from "@/lib/format";
import type { AnalyticsOverview } from "@/types/api";

export type DailySales = AnalyticsOverview["dailySales"][number];

const DAY_MS = 86_400_000;
const CHART_DAYS = 30;
const dayFormatter = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

const formatDay = (date: string) => dayFormatter.format(new Date(`${date}T00:00:00Z`));

export function fillLastThirtyDays(sales: DailySales[], today: number): DailySales[] {
  const byDate = new Map(sales.map((day) => [day.date, day]));
  return Array.from({ length: CHART_DAYS }, (_, index) => {
    const date = new Date(today - (CHART_DAYS - 1 - index) * DAY_MS).toISOString().slice(0, 10);
    return byDate.get(date) ?? { date, orders: 0, revenue: 0 };
  });
}

function summarize(days: DailySales[]): string {
  const revenue = days.reduce((sum, day) => sum + day.revenue, 0);
  const orders = days.reduce((sum, day) => sum + day.orders, 0);
  if (orders === 0) return "No sales in the last 30 days.";
  const best = days.reduce((top, day) => (day.revenue > top.revenue ? day : top));
  return `${formatPrice(revenue)} from ${plural(orders, "order")} in the last 30 days. Best day was ${formatDay(best.date)} with ${formatPrice(best.revenue)}.`;
}

function barHeight(revenue: number, max: number): string {
  if (revenue <= 0 || max <= 0) return "2px";
  return `${Math.max(3, (revenue / max) * 100)}%`;
}

function Bars({ days }: { days: DailySales[] }) {
  const max = Math.max(...days.map((day) => day.revenue), 0);
  const middle = days[Math.floor(days.length / 2)];

  return (
    <div aria-hidden className="space-y-2">
      <div className="flex items-baseline justify-between text-caption text-foreground-muted">
        <span>{formatPrice(max)}</span>
        <span>per day</span>
      </div>
      <div className="flex h-48 items-end gap-0.5 border-b border-border sm:gap-1">
        {days.map((day) => (
          <div key={day.date} className="group flex h-full flex-1 items-end" title={`${formatDay(day.date)}: ${formatPrice(day.revenue)} · ${plural(day.orders, "order")}`}>
            <div
              className={cn("w-full rounded-t-sm transition-colors", day.revenue > 0 ? "bg-coral group-hover:bg-coral-hover" : "bg-surface-muted")}
              style={{ height: barHeight(day.revenue, max) }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between text-caption text-foreground-muted">
        <span>{formatDay(days[0].date)}</span>
        <span>{formatDay(middle.date)}</span>
        <span>{formatDay(days[days.length - 1].date)}</span>
      </div>
    </div>
  );
}

function SalesTable({ days }: { days: DailySales[] }) {
  return (
    <Table className="min-w-0">
      <THead>
        <tr>
          <TH scope="col">Day</TH>
          <TH scope="col" className="text-right">
            Orders
          </TH>
          <TH scope="col" className="text-right">
            Revenue
          </TH>
        </tr>
      </THead>
      <TBody>
        {[...days].reverse().map((day) => (
          <TR key={day.date}>
            <TD className="py-2">{formatDay(day.date)}</TD>
            <TD className="py-2 text-right tabular-nums">{day.orders}</TD>
            <TD className="py-2 text-right tabular-nums">{formatPrice(day.revenue)}</TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}

export function DailySalesChart({ days }: { days: DailySales[] }) {
  const summary = summarize(days);

  return (
    <SectionCard title="Daily sales" description="Last 30 days, excluding cancelled orders">
      <figure className="space-y-3">
        <div role="img" aria-label={summary}>
          <Bars days={days} />
        </div>
        <figcaption className="text-body-sm text-foreground-muted">{summary}</figcaption>
      </figure>
      <details className="group">
        <summary className="cursor-pointer rounded-sm text-body-sm font-medium text-foreground hover:text-coral focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
          View as a table
        </summary>
        <div className="mt-3 max-h-80 overflow-y-auto">
          <SalesTable days={days} />
        </div>
      </details>
    </SectionCard>
  );
}
