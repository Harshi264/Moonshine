"use client";

import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { DailySalesChart, fillLastThirtyDays } from "./DailySalesChart";
import { KpiGrid } from "./KpiGrid";
import { LowStockList } from "./LowStockList";
import { RecentOrders } from "./RecentOrders";
import { SalesByCategory } from "./SalesByCategory";

async function loadDashboard() {
  const overview = await adminApi.analytics();
  return { overview, days: fillLastThirtyDays(overview.dailySales, Date.now()) };
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 9 }, (_, index) => (
          <Skeleton key={index} className="h-[118px] rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-lg" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-64 rounded-lg" />
        <Skeleton className="h-64 rounded-lg" />
      </div>
    </div>
  );
}

export function AnalyticsDashboard() {
  const dashboard = useQuery("admin-dashboard", loadDashboard);

  if (!dashboard.data) {
    if (dashboard.error) {
      return (
        <Banner tone="danger" title="We couldn't load the dashboard" description={dashboard.error}>
          <Button variant="secondary" size="sm" onClick={dashboard.reload}>
            Try again
          </Button>
        </Banner>
      );
    }
    return <DashboardSkeleton />;
  }

  const { overview, days } = dashboard.data;

  return (
    <div className="space-y-6">
      {dashboard.error ? <Banner tone="warning" title="Showing the last numbers we loaded" description={dashboard.error} /> : null}
      <KpiGrid metrics={overview.metrics} />
      <DailySalesChart days={days} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <RecentOrders orders={overview.recentOrders} />
        <div className="space-y-6">
          <LowStockList products={overview.lowStockProducts} />
          <SalesByCategory categories={overview.salesByCategory} />
        </div>
      </div>
    </div>
  );
}
