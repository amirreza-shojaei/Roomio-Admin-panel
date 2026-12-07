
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
