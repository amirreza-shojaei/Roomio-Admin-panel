
"use client";

import { useEffect, useState } from "react";

import { getOrganizationDistribution } from "../api/organization.api";

import type {
  OrganizationDistributionResponse,
} from "../types/organization";

interface UseOrganizationDistributionResult {
  statistics: OrganizationDistributionResponse | null;
  loading: boolean;
  error: string | null;
}

export function useOrganizationDistribution(): UseOrganizationDistributionResult {
  const [statistics, setStatistics] =
    useState<OrganizationDistributionResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getOrganizationDistribution(controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;

        setStatistics(result);
        setError(null);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setStatistics(null);

        setError(
          err instanceof Error
            ? err.message
            : "خطا در دریافت آمار سازمان‌ها.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return {
    statistics,
    loading,
    error,
  };
}
