"use client";

import { useState } from "react";
import {
  createOrganization,
  createOrganizationAdmin,
} from "../api/organization.api";

import type {
  CreateOrganizationPayload,
  CreateOrganizationAdminPayload,
  Organization,
} from "../types/organization";

export function useCreateOrganization() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitOrganization(
    payload: CreateOrganizationPayload,
  ): Promise<Organization> {
    setLoading(true);
    setError(null);

    try {
      const response = await createOrganization(payload);
      return response.organization;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در ثبت سازمان";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function submitAdmin(
    organizationId: number,
    payload: CreateOrganizationAdminPayload,
  ) {
    setLoading(true);
    setError(null);

    try {
      return await createOrganizationAdmin(organizationId, payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "خطا در ساخت مدیر سازمان";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    error,
    setError,
    submitOrganization,
    submitAdmin,
  };
}