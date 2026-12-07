
import { apiRequest } from "@/src/lib/api/client";

import type {
  OrganizationsQuery,
  OrganizationsResponse,
  OrganizationDistributionResponse,
} from "../types/organization";

export async function getOrganizations(
  params: OrganizationsQuery,
  signal?: AbortSignal,
): Promise<OrganizationsResponse> {
  const query = new URLSearchParams({
    page: String(params.page),
    page_size: String(params.pageSize),
  });

  const response = await apiRequest<OrganizationsResponse>(
    `/tenants/api/v1/organizations/?${query.toString()}`,
    {
      method: "GET",
      signal,
    },
  );

  if (!response.success) {
    throw new Error(
      response.message || "دریافت سازمان‌ها ناموفق بود.",
    );
  }

  return response;
}

export async function getOrganizationDistribution(
  signal?: AbortSignal,
): Promise<OrganizationDistributionResponse> {
  const response =
    await apiRequest<OrganizationDistributionResponse>(
      "/tenants/api/v1/dashboard/organization-distribution/",
      {
        method: "GET",
        signal,
      },
    );

  if (!response.success) {
    throw new Error(
      response.message || "دریافت آمار سازمان‌ها ناموفق بود.",
    );
  }

  return response;
}
