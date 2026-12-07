"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getOrganizationDetail,
  updateOrganization,
  updateOrganizationStatus,
} from "../api/organization.api";

import type {
  Organization,
  OrganizationUpdatePayload,
} from "../types/organization";

export function useOrganizationDetail(organizationId: number) {
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOrganization = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await getOrganizationDetail(organizationId, signal);
      setOrganization(response.organization);
      setError(null);
    } catch (err) {
      if (signal?.aborted) return;

      setError(
        err instanceof Error ? err.message : "خطا در دریافت اطلاعات سازمان",
      );
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [organizationId]);


useEffect(() => {
  const controller = new AbortController();

  Promise.resolve().then(() => {
    if (!controller.signal.aborted) {
      void loadOrganization(controller.signal);
    }
  });

  return () => controller.abort();
}, [loadOrganization]);


  async function saveOrganization(payload: OrganizationUpdatePayload) {
    const response = await updateOrganization(organizationId, payload);
    setOrganization(response.organization);
    return response.organization;
  }

  async function changeStatus(isActive: boolean) {
    const response = await updateOrganizationStatus(organizationId, isActive);
    setOrganization(response.organization);
    return response.organization;
  }

  return {
    organization,
    loading,
    error,
    reload: () => loadOrganization(),
    saveOrganization,
    changeStatus,
  };
}