
import type { Metadata } from "next";
import EditOrganizationAdminForm from "@/src/features/organizations/components/editOrganizationAdminForm";

export const metadata: Metadata = {
  title: "ویرایش مدیر سازمان",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string; adminId: string }>;
}) {
  const { id, adminId } = await params;

  const organizationId = Number(id);
  const adminIdNumber = Number(adminId);

  if (
    !Number.isInteger(organizationId) ||
    organizationId <= 0 ||
    !Number.isInteger(adminIdNumber) ||
    adminIdNumber <= 0
  ) {
    return <div className="text-sm text-red-500">شناسه نامعتبر است.</div>;
  }

  return (
    <EditOrganizationAdminForm
      organizationId={organizationId}
      adminId={adminIdNumber}
    />
  );
}
