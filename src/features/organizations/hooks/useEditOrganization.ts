
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getOrganizationDetail,
  updateOrganization,
} from "../api/organization.api";

import type {
  Organization,
  OrganizationUpdatePayload,
} from "../types/organization";

export function useEditOrganization(organizationId: number) {
  const [organization, setOrganization] =
    useState<Organization | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const loadOrganization = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const response = await getOrganizationDetail(
          organizationId,
          signal,
        );

        if (signal?.aborted) return;

        setOrganization(response.organization);
        setError(null);
      } catch (err) {
        if (signal?.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "دریافت اطلاعات سازمان ناموفق بود.",
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [organizationId],
  );


useEffect(() => {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    void loadOrganization(controller.signal);
  }, 0);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [loadOrganization]);


  const saveOrganization = async (
    payload: OrganizationUpdatePayload,
  ) => {
    setSaving(true);
    setSaveError(null);

    try {
      const response = await updateOrganization(
        organizationId,
        payload,
      );

      setOrganization(response.organization);

      return response.organization;
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "ذخیره تغییرات سازمان ناموفق بود.";

      setSaveError(message);
      throw err;
    } finally {
      setSaving(false);
    }
  };

  return {
    organization,
    loading,
    saving,
    error,
    saveError,
    saveOrganization,
    reload: () => loadOrganization(),
  };
}
