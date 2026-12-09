
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getDashboardStatistics,
  getDashboardActivities,
  getDashboardRecentOrganizations,
} from "../api/dashboard.api";

import type { DashboardOverviewData } from "../types/dashboard";

const initialData: DashboardOverviewData = {
  statistics: null,
  activities: [],
  recentOrganizations: [],
};

interface DashboardErrors {
  statistics: string | null;
  activities: string | null;
  organizations: string | null;
}

const initialErrors: DashboardErrors = {
  statistics: null,
  activities: null,
  organizations: null,
};

export function useDashboardOverview() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState(initialErrors);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadDashboard = async () => {
      const results = await Promise.allSettled([
        getDashboardStatistics(controller.signal),
        getDashboardActivities(controller.signal),
        getDashboardRecentOrganizations(controller.signal),
      ]);

      if (controller.signal.aborted) return;

      const [statisticsResult, activitiesResult, organizationsResult] =
        results;

      setData({
        statistics:
          statisticsResult.status === "fulfilled"
            ? statisticsResult.value
            : null,

        activities:
          activitiesResult.status === "fulfilled"
            ? activitiesResult.value.activities
            : [],

        recentOrganizations:
          organizationsResult.status === "fulfilled"
            ? organizationsResult.value.organizations
            : [],
      });

      setErrors({
        statistics:
          statisticsResult.status === "rejected"
            ? statisticsResult.reason instanceof Error
              ? statisticsResult.reason.message
              : "خطا در دریافت آمار"
            : null,

        activities:
          activitiesResult.status === "rejected"
            ? activitiesResult.reason instanceof Error
              ? activitiesResult.reason.message
              : "خطا در دریافت فعالیت‌ها"
            : null,

        organizations:
          organizationsResult.status === "rejected"
            ? organizationsResult.reason instanceof Error
              ? organizationsResult.reason.message
              : "خطا در دریافت سازمان‌ها"
            : null,
      });

      setLoading(false);
    };

    Promise.resolve().then(() => {
      if (!controller.signal.aborted) {
        void loadDashboard();
      }
    });

    return () => controller.abort();
  }, [refreshKey]);

  const refresh = useCallback(() => {
    setLoading(true);
    setRefreshKey((current) => current + 1);
  }, []);

  return {
    ...data,
    errors,
    loading,
    refresh,
  };
}
