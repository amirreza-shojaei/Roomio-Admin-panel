
"use client";

import { useCallback, useEffect, useState } from "react";
import { getOrganizationAdminDetail } from "../api/organization.api";
import type { OrganizationAdminDetailResponse } from "../api/organization.api";

export function useOrganizationAdminDetail(
  organizationId: number,
  adminId: number,
) {
  const [data, setData] =
    useState<OrganizationAdminDetailResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await getOrganizationAdminDetail(
        organizationId,
        adminId,
        signal,
      );

      if (!signal?.aborted) {
        setData(response);
        setError(null);
      }
    } catch (err) {
      if (!signal?.aborted) {
        setError(
          err instanceof Error
            ? err.message
            : "دریافت اطلاعات مدیر ناموفق بود.",
        );
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [organizationId, adminId]);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      void load(controller.signal);
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load]);

  return {
    data,
    loading,
    error,
    reload: () => load(),
  };
}
