
import { apiClient } from "@/src/lib/api/client";

import type {
  DashboardStatistics,
  DashboardActivitiesResponse,
  DashboardRecentOrganizationsResponse,
} from "../types/dashboard";

export async function getDashboardStatistics(
  signal?: AbortSignal,
): Promise<DashboardStatistics> {
  const { data } =
    await apiClient.get<DashboardStatistics>(
      "/tenants/api/v1/dashboard/organization-distribution/",
      { signal },
    );

  if (!data.success) {
    throw new Error(
      data.message || "دریافت آمار داشبورد ناموفق بود.",
    );
  }

  return data;
}

export async function getDashboardActivities(
  signal?: AbortSignal,
): Promise<DashboardActivitiesResponse> {
  const { data } =
    await apiClient.get<DashboardActivitiesResponse>(
      "/tenants/api/v1/dashboard/activity-logs/",
      {
        params: {
          page: 1,
          page_size: 5,
        },
        signal,
      },
    );

  if (!data.success) {
    throw new Error(
      data.message || "دریافت فعالیت‌های اخیر ناموفق بود.",
    );
  }

  return data;
}

export async function getDashboardRecentOrganizations(
  signal?: AbortSignal,
): Promise<DashboardRecentOrganizationsResponse> {
  const { data } =
    await apiClient.get<DashboardRecentOrganizationsResponse>(
      "/tenants/api/v1/organizations/",
      {
        params: {
          page: 1,
          page_size: 5,
        },
        signal,
      },
    );

  if (!data.success) {
    throw new Error(
      data.message || "دریافت سازمان‌های اخیر ناموفق بود.",
    );
  }

  return data;
}
