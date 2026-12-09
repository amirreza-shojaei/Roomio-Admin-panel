
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import OrganizationAdminCreatePage from "@/src/features/organizations/organizationAdminCreatePage";

export const metadata: Metadata = {
  title: "افزودن مدیر سازمان",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const organizationId = Number(id);

  if (!Number.isInteger(organizationId) || organizationId <= 0) {
    notFound();
  }

  return <OrganizationAdminCreatePage organizationId={organizationId} />;
}
