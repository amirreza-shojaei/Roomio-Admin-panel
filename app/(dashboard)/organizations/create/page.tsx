import type { Metadata } from "next";
import OrganizationCreateForm from "@/src/features/organizations/components/organizationCreateForm";

export const metadata: Metadata = {
  title: "ایجاد سازمان",
};

export default function CreateOrganizationPage() {
  return <OrganizationCreateForm />;
}