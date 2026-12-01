import type { Metadata } from "next";
import { DashboardView } from "./_components/dashboard/DashboardView";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return <DashboardView />;
}
