
import type { Metadata } from "next";
import OrganizationsList from "@/src/features/organizations/organizationsList";

export const metadata: Metadata = {
  title: "سازمان‌ها",
};

export default function OrganizationsPage() {
  return <OrganizationsList />;
}
