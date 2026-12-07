
export type OrganizationType =
  | "UNIVERSITY"
  | "PRIVATE_OPERATOR"
  | "INDIVIDUAL_OWNER";

export interface Organization {
  id: number;
  name: string;
  organization_type: OrganizationType;
  description: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  address: string | null;
  is_active: boolean;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface OrganizationsResponse {
  success: boolean;
  message: string;
  code: string;
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
  next_page: number | null;
  previous_page: number | null;
  organizations: Organization[];
}

export interface OrganizationDistributionItem {
  organization_type: OrganizationType;
  count: number;
  active_count: number;
  inactive_count: number;
  percentage: number;
}

export interface OrganizationDistributionResponse {
  success: boolean;
  message: string;
  code: string;
  total_organizations: number;
  active_organizations: number;
  inactive_organizations: number;
  distribution: OrganizationDistributionItem[];
}

export type OrganizationStatusFilter =
  | "all"
  | "active"
  | "inactive";

export type OrganizationTypeFilter =
  | "all"
  | OrganizationType;

export interface OrganizationsQuery {
  page: number;
  pageSize: number;
}

export interface CreateOrganizationPayload {
  name: string;
  organization_type: OrganizationType;
  description?: string | null;
  contact_phone?: string | null;
  contact_email?: string | null;
  address?: string | null;
}

export interface CreateOrganizationResponse {
  success: boolean;
  message: string;
  code: string;
  organization: Organization;
}

export interface CreateOrganizationAdminPayload {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  national_id: string;
}

export interface CreateOrganizationAdminResponse {
  success: boolean;
  message: string;
  code: string;
  admin: {
    id: number;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    role: string;
    is_active: boolean;
    must_change_password: boolean;
  };
  membership: {
    id: number;
    organization_id: number;
    user_id: number;
    membership_role: string;
    is_active: boolean;
    assigned_by: number;
  };
  must_change_password: boolean;
  initial_password_note: string;
}

export interface OrganizationDetailResponse {
  success: boolean;
  message: string;
  code: string;
  organization: Organization;
}

export interface OrganizationAdminsResponse {
  success: boolean;
  message: string;
  code: string;
  organization: {
    id: number;
    name: string;
    is_active: boolean;
  };
  count: number;
  admins: OrganizationAdmin[];
}

export interface OrganizationAdmin {
  membership_id: number;
  organization_id: number;
  user_id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  user_is_active: boolean;
  must_change_password: boolean;
  membership_role: string;
  membership_is_active: boolean;
  assigned_by: number | null;
  membership_created_at: string;
  membership_updated_at: string;
}

export interface OrganizationUpdatePayload {
  name?: string;
  organization_type?: OrganizationType;
  description?: string | null;
  contact_phone?: string | null;
  contact_email?: string | null;
  address?: string | null;
}

export interface OrganizationStatusResponse {
  success: boolean;
  message: string;
  code: string;
  organization: Organization;
}