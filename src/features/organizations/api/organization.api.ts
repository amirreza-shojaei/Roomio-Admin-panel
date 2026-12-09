
import { apiClient } from "@/src/lib/api/client";

import type {
  OrganizationsQuery,
  OrganizationsResponse,
  OrganizationDistributionResponse,
  CreateOrganizationPayload,
  CreateOrganizationResponse,
  CreateOrganizationAdminPayload,
  CreateOrganizationAdminResponse,
  OrganizationDetailResponse,
  OrganizationAdminsResponse,
  OrganizationUpdatePayload,
  OrganizationStatusResponse,
  OrganizationAdmin
} from "../types/organization";

export async function getOrganizationDetail(
  organizationId: number,
  signal?: AbortSignal,
): Promise<OrganizationDetailResponse> {
  try {
    const { data } = await apiClient.get<OrganizationDetailResponse>(
      `/tenants/api/v1/organizations/${organizationId}/`,
      { signal },
    );

    if (!data.success || !data.organization) {
      throw new Error(
        data.message || "دریافت اطلاعات سازمان ناموفق بود.",
      );
    }

    return data;
  } catch (error) {
    throw error;
  }
}

export async function getOrganizationAdmins(
  organizationId: number,
  signal?: AbortSignal,
): Promise<OrganizationAdminsResponse> {
  const { data } = await apiClient.get<OrganizationAdminsResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/`,
    { signal },
  );

  if (!data.success || !data.admins) {
    throw new Error(
      data.message || "دریافت مدیران سازمان ناموفق بود.",
    );
  }

  return data;
}

export async function updateOrganization(
  organizationId: number,
  payload: OrganizationUpdatePayload,
): Promise<OrganizationDetailResponse> {
  const { data } = await apiClient.patch<OrganizationDetailResponse>(
    `/tenants/api/v1/organizations/${organizationId}/`,
    payload,
  );

  if (!data.success || !data.organization) {
    throw new Error(
      data.message || "ویرایش سازمان ناموفق بود.",
    );
  }

  return data;
}

export async function updateOrganizationStatus(
  organizationId: number,
  isActive: boolean,
): Promise<OrganizationStatusResponse> {
  const { data } = await apiClient.patch<OrganizationStatusResponse>(
    `/tenants/api/v1/organizations/${organizationId}/status/`,
    { is_active: isActive },
  );

  if (!data.success || !data.organization) {
    throw new Error(
      data.message || "تغییر وضعیت سازمان ناموفق بود.",
    );
  }

  return data;
}

export async function getOrganizations(
  params: OrganizationsQuery,
  signal?: AbortSignal,
): Promise<OrganizationsResponse> {
  const { data } = await apiClient.get<OrganizationsResponse>(
    "/tenants/api/v1/organizations/",
    {
      params: {
        page: params.page,
        page_size: params.pageSize,
      },
      signal,
    },
  );

  if (!data.success) {
    throw new Error(
      data.message || "دریافت سازمان‌ها ناموفق بود.",
    );
  }

  return data;
}

export async function getOrganizationDistribution(
  signal?: AbortSignal,
): Promise<OrganizationDistributionResponse> {
  const { data } =
    await apiClient.get<OrganizationDistributionResponse>(
      "/tenants/api/v1/dashboard/organization-distribution/",
      { signal },
    );

  if (!data.success) {
    throw new Error(
      data.message || "دریافت آمار سازمان‌ها ناموفق بود.",
    );
  }

  return data;
}

export async function createOrganization(
  payload: CreateOrganizationPayload,
): Promise<CreateOrganizationResponse> {
  const { data } = await apiClient.post<CreateOrganizationResponse>(
    "/tenants/api/v1/organizations/",
    payload,
  );

  if (!data.success || !data.organization) {
    throw new Error(
      data.message || "ثبت سازمان انجام نشد.",
    );
  }

  return data;
}

export async function createOrganizationAdmin(
  organizationId: number,
  payload: CreateOrganizationAdminPayload,
): Promise<CreateOrganizationAdminResponse> {
  const { data } =
    await apiClient.post<CreateOrganizationAdminResponse>(
      `/tenants/api/v1/organizations/${organizationId}/admins/`,
      payload,
    );

  if (!data.success || !data.admin) {
    throw new Error(
      data.message || "ساخت مدیر سازمان انجام نشد.",
    );
  }

  return data;
}

export interface OrganizationAdminDetailResponse {
  success: boolean;
  message: string;
  code: string;
  organization: {
    id: number;
    name: string;
    is_active: boolean;
  };
  admin: OrganizationAdminDetail;
}

export interface OrganizationAdminDetail extends OrganizationAdmin {
  role: string;
}

export interface UpdateOrganizationAdminPayload {
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
}

export interface UpdateOrganizationAdminResponse {
  success: boolean;
  message: string;
  code: string;
  admin: OrganizationAdminDetail;
}

export interface OrganizationAdminStatusResponse {
  success: boolean;
  message: string;
  code: string;
  membership: {
    id: number;
    organization_id: number;
    user_id: number;
    membership_role: string;
    is_active: boolean;
    assigned_by: number | null;
    created_at?: string;
    updated_at?: string;
  };
}

export async function getOrganizationAdminDetail(
  organizationId: number,
  adminId: number,
  signal?: AbortSignal,
): Promise<OrganizationAdminDetailResponse> {
  const { data } = await apiClient.get<OrganizationAdminDetailResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/${adminId}/`,
    { signal },
  );

  if (!data.success || !data.admin) {
    throw new Error(data.message || "دریافت اطلاعات مدیر ناموفق بود.");
  }

  return data;
}

export async function updateOrganizationAdmin(
  organizationId: number,
  adminId: number,
  payload: UpdateOrganizationAdminPayload,
): Promise<UpdateOrganizationAdminResponse> {
  const { data } = await apiClient.patch<UpdateOrganizationAdminResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/${adminId}/`,
    payload,
  );

  if (!data.success || !data.admin) {
    throw new Error(data.message || "ویرایش اطلاعات مدیر ناموفق بود.");
  }

  return data;
}

export async function updateOrganizationAdminStatus(
  organizationId: number,
  adminId: number,
  isActive: boolean,
): Promise<OrganizationAdminStatusResponse> {
  const { data } = await apiClient.patch<OrganizationAdminStatusResponse>(
    `/tenants/api/v1/organizations/${organizationId}/admins/${adminId}/status/`,
    { is_active: isActive },
  );

  if (!data.success || !data.membership) {
    throw new Error(data.message || "تغییر دسترسی مدیر ناموفق بود.");
  }

  return data;
}
