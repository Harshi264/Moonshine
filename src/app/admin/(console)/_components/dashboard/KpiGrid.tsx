import { AlertTriangle, Clock, IndianRupee, Inbox, Receipt, ShoppingBag, Sparkles, Star, Users } from "lucide-react";
import { StatCard } from "@/components/admin/StatCard";
import { formatPrice, plural } from "@/lib/format";
import type { AnalyticsOverview } from "@/types/api";

const iconClass = "size-4";

export function KpiGrid({ metrics }: { metrics: AnalyticsOverview["metrics"] }) {
  return (
    <section aria-labelledby="kpi-heading" className="space-y-3">
      <h2 id="kpi-heading" className="sr-only">
        Key numbers
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Revenue"
          value={formatPrice(metrics.totalRevenue)}
          hint="All time, excluding cancelled orders"
          icon={<IndianRupee className={iconClass} aria-hidden />}
          tone="brand"
        />
        <StatCard
          label="Orders"
          value={metrics.totalOrders}
          hint={`${metrics.completedOrders} shipped or delivered · ${metrics.cancelledOrders} cancelled`}
          icon={<ShoppingBag className={iconClass} aria-hidden />}
          tone="mint"
        />
        <StatCard label="Average order value" value={formatPrice(metrics.avgOrderValue)} hint={`${metrics.paidOnlineOrders} paid online`} icon={<Receipt className={iconClass} aria-hidden />} />
        <StatCard label="New orders" value={metrics.newOrders} hint="Waiting for you to reach out" icon={<Sparkles className={iconClass} aria-hidden />} tone={metrics.newOrders > 0 ? "brand" : "default"} />
        <StatCard label="Pending orders" value={metrics.pendingOrders} hint="Contacted, confirmed, preparing or ready" icon={<Clock className={iconClass} aria-hidden />} tone={metrics.pendingOrders > 0 ? "warning" : "default"} />
        <StatCard
          label="Low stock"
          value={metrics.lowStockCount}
          hint={`${plural(metrics.outOfStockCount, "product")} out of stock`}
          icon={<AlertTriangle className={iconClass} aria-hidden />}
          tone={metrics.lowStockCount + metrics.outOfStockCount > 0 ? "danger" : "default"}
        />
        <StatCard label="Unread messages" value={metrics.unreadMessages} icon={<Inbox className={iconClass} aria-hidden />} tone={metrics.unreadMessages > 0 ? "brand" : "default"} />
        <StatCard
          label="Pending reviews"
          value={metrics.pendingReviews}
          hint={metrics.avgRating !== null ? `Average rating ${metrics.avgRating} from ${plural(metrics.totalReviews, "review")}` : "No approved reviews yet"}
          icon={<Star className={iconClass} aria-hidden />}
          tone={metrics.pendingReviews > 0 ? "warning" : "default"}
        />
        <StatCard label="Customers" value={metrics.totalCustomers} hint="With a storefront account" icon={<Users className={iconClass} aria-hidden />} />
      </div>
    </section>
  );
}
