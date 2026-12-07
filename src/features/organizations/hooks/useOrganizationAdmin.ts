"use client";

import { useCallback, useEffect, useState } from "react";
import { getOrganizationAdmins } from "../api/organization.api";
import type { OrganizationAdmin } from "../types/organization";

export function useOrganizationAdmins(organizationId: number) {
  const [admins, setAdmins] = useState<OrganizationAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAdmins = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await getOrganizationAdmins(organizationId, signal);
      setAdmins(response.admins);
      setError(null);
    } catch (err) {
      if (signal?.aborted) return;

      setError(
        err instanceof Error ? err.message : "خطا در دریافت مدیران سازمان",
      );
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [organizationId]);

 
useEffect(() => {
  const controller = new AbortController();

  Promise.resolve().then(() => {
    if (!controller.signal.aborted) {
      void loadAdmins(controller.signal);
    }
  });

  return () => controller.abort();
}, [loadAdmins]);


  return {
    admins,
    loading,
    error,
    reload: () => loadAdmins(),
  };
}