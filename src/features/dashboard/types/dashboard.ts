
import type {
  Organization,
  OrganizationDistributionItem,
} from "@/src/features/organizations/types/organization";

export interface DashboardStatistics {
  success: boolean;
  message: string;
  code: string;
  total_organizations: number;
  active_organizations: number;
  inactive_organizations: number;
  distribution: OrganizationDistributionItem[];
}

export interface DashboardActivity {
  id: number;
  actor_user_id: number;
  actor_username: string;
  actor_first_name: string | null;
  actor_last_name: string | null;
  actor_role: string;
  action: string;
  entity_type: string;
  entity_id: number | null;
  organization_id: number | null;
  organization_name: string | null;
  changes: Record<string, unknown>;
  created_at: string;
}

export interface DashboardActivitiesResponse {
  success: boolean;
  message: string;
  code: string;
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
  next_page: number | null;
  previous_page: number | null;
  activities: DashboardActivity[];
}

export interface DashboardRecentOrganizationsResponse {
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

export interface DashboardOverviewData {
  statistics: DashboardStatistics | null;
  activities: DashboardActivity[];
  recentOrganizations: Organization[];
}
