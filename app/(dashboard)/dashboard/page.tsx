import type { Metadata } from "next";
import { DashboardOverview } from "@/src/features/dashboard/dashboardOverview";

export const metadata: Metadata = {
  title: "نمای کلی",
};

export default function DashboardPage() {
  return <DashboardOverview />;
}