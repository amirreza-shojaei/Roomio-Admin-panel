
import type { Metadata } from "next";

import EditOrganization from "@/src/features/organizations/editOrganization";

export const metadata: Metadata = {
  title: "ویرایش سازمان",
};

export default function EditOrganizationPage() {
  return <EditOrganization />;
}
