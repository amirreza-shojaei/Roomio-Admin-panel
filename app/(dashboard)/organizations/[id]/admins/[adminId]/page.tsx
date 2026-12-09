
import type { Metadata } from "next";
import OrganizationAdminDetail from "@/src/features/organizations/organizationAdminDetail";

export const metadata: Metadata = {
  title: "جزئیات مدیر سازمان",
};

export default function Page() {
  return <OrganizationAdminDetail />;
}
