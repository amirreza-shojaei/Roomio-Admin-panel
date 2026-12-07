
import { apiRequest } from "@/src/lib/api/client";

import type {
  OrganizationsQuery,
  OrganizationsResponse,
  OrganizationDistributionResponse,
} from "../types/organization";
import type {
  CreateOrganizationPayload,
  CreateOrganizationResponse,
  CreateOrganizationAdminPayload,
  CreateOrganizationAdminResponse,
} from "../types/organization";

import type {
  OrganizationDetailResponse,
  OrganizationAdminsResponse,
  OrganizationUpdatePayload,
  OrganizationStatusResponse,
} from "../types/organization";

export async function getOrganizationDetail(
  organizationId: number,
  signal?: AbortSignal,
): Promise<OrganizationDetailResponse> {
  const response = await apiRequest<OrganizationDetailResponse>(
    `/tenants/api/v1/organizations/${organizationId}/`,
    { signal },
  );

  if (!response.success || !response.organization) {
    throw new Error(response.message || "دریافت اطلاعات سازمان ناموفق بود.");
  }

  return response;
}

export async function getOrganizationAdmins(
  organizationId: number,
  signal?: AbortSignal,
): Promise<OrganizationAdminsResponse> {
  const response = await apiRequest<OrganizationAdminsResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/`,
    { signal },
  );

  if (!response.success || !response.admins) {
    throw new Error(response.message || "دریافت مدیران سازمان ناموفق بود.");
  }

  return response;
}

export async function updateOrganization(
  organizationId: number,
  payload: OrganizationUpdatePayload,
): Promise<OrganizationDetailResponse> {
  const response = await apiRequest<OrganizationDetailResponse>(
    `/tenants/api/v1/organizations/${organizationId}/`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  if (!response.success || !response.organization) {
    throw new Error(response.message || "ویرایش سازمان ناموفق بود.");
  }

  return response;
}

export async function updateOrganizationStatus(
  organizationId: number,
  isActive: boolean,
): Promise<OrganizationStatusResponse> {
  const response = await apiRequest<OrganizationStatusResponse>(
    `/tenants/api/v1/organizations/${organizationId}/status/`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: isActive }),
    },
  );

  if (!response.success || !response.organization) {
    throw new Error(response.message || "تغییر وضعیت سازمان ناموفق بود.");
  }

  return response;
}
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

export async function createOrganization(
  payload: CreateOrganizationPayload,
): Promise<CreateOrganizationResponse> {
  const response = await apiRequest<CreateOrganizationResponse>(
    "/tenants/api/v1/organizations/",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  if (!response.success || !response.organization) {
    throw new Error(response.message || "ثبت سازمان انجام نشد.");
  }

  return response;
}

export async function createOrganizationAdmin(
  organizationId: number,
  payload: CreateOrganizationAdminPayload,
): Promise<CreateOrganizationAdminResponse> {
  const response = await apiRequest<CreateOrganizationAdminResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    },
  );

  if (!response.success || !response.admin) {
    throw new Error(response.message || "ساخت مدیر سازمان انجام نشد.");
  }

  return response;
}