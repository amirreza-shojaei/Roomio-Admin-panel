
"use client";

import DashboardHeader from "./components/dashboardHeader";
import DashboardStats from "./components/dashboardStats";
import OrganizationDistribution from "./components/organizationDistribution";
import RecentActivities from "./components/recentActivities";
import RecentOrganizations from "./components/recentOrganizations";

import { useDashboardOverview } from "./hooks/useDashboardOverview";

export function DashboardOverview() {
  const {
    statistics,
    activities,
    recentOrganizations,
    errors,
    loading,
    refresh,
  } = useDashboardOverview();

  return (
    <div className="space-y-5">
      <DashboardHeader
        onRefresh={refresh}
        loading={loading}
      />

      <DashboardStats
        statistics={statistics}
        loading={loading}
        error={errors.statistics}
      />

      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_.9fr]">
        <OrganizationDistribution
          statistics={statistics}
          loading={loading}
          error={errors.statistics}
          onRetry={refresh}
        />

        <RecentActivities
          activities={activities}
          loading={loading}
          error={errors.activities}
          onRetry={refresh}
        />
      </section>

      <RecentOrganizations
        organizations={recentOrganizations}
        loading={loading}
        error={errors.organizations}
        onRetry={refresh}
      />
    </div>
  );
}
