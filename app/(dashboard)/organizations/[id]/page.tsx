import type { Metadata } from "next";
import OrganizationDetail from "@/src/features/organizations/organizationDetail";

export const metadata: Metadata = {
  title: "جزئیات سازمان",
};

export default function OrganizationDetailPage() {
  return <OrganizationDetail />;
}