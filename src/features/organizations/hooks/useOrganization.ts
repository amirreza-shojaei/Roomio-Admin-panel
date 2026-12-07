
"use client";

import { useEffect, useState } from "react";

import { getOrganizations } from "../api/organization.api";

import type {
  Organization,
  OrganizationsResponse,
} from "../types/organization";

interface UseOrganizationsResult {
  organizations: Organization[];
  count: number;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
  setPage: (page: number) => void;
  refresh: () => void;
}

const PAGE_SIZE = 10;

export function useOrganizations(): UseOrganizationsResult {
  const [data, setData] =
    useState<OrganizationsResponse | null>(null);

  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getOrganizations(
      {
        page,
        pageSize: PAGE_SIZE,
      },
      controller.signal,
    )
      .then((result) => {
        if (controller.signal.aborted) return;

        setData(result);
        setError(null);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setData(null);

        setError(
          err instanceof Error
            ? err.message
            : "خطای نامشخص هنگام دریافت سازمان‌ها.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, refreshKey]);

  function changePage(nextPage: number) {
    if (
      loading ||
      nextPage < 1 ||
      nextPage > (data?.total_pages ?? 0) ||
      nextPage === page
    ) {
      return;
    }

    setLoading(true);
    setPage(nextPage);
  }

  function refresh() {
    setLoading(true);
    setRefreshKey((current) => current + 1);
  }

  return {
    organizations: data?.organizations ?? [],
    count: data?.count ?? 0,
    page,
    totalPages: data?.total_pages ?? 0,
    loading,
    error,
    setPage: changePage,
    refresh,
  };
}
