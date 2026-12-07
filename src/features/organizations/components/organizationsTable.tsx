
import Link from "next/link";
import { Eye } from "lucide-react";

import type {
  Organization,
  OrganizationType,
} from "../types/organization";

interface OrganizationsTableProps {
  organizations: Organization[];
}

const ORGANIZATION_TYPES: Record<OrganizationType, string> = {
  UNIVERSITY: "دانشگاه",
  PRIVATE_OPERATOR: "اپراتور خصوصی",
  INDIVIDUAL_OWNER: "مالک شخصی",
};

function formatDate(value: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export default function OrganizationsTable({
  organizations,
}: OrganizationsTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[850px] text-right">
        <thead>
          <tr className="border-b border-border bg-background/70 text-[11px] text-muted">
            <th className="px-5 py-4 font-semibold">نام سازمان</th>
            <th className="px-4 py-4 font-semibold">نوع سازمان</th>
            <th className="px-4 py-4 font-semibold">ایمیل تماس</th>
            <th className="px-4 py-4 font-semibold">شماره تماس</th>
            <th className="px-4 py-4 font-semibold">وضعیت</th>
            <th className="px-4 py-4 font-semibold">تاریخ ایجاد</th>
            <th className="px-5 py-4 font-semibold">جزئیات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {organizations.map((organization) => (
            <tr
              key={organization.id}
              className="transition hover:bg-background/60"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-extrabold text-primary">
                    {organization.name.slice(0, 2)}
                  </div>

                  <div className="min-w-0">
                    <p className="max-w-[220px] truncate text-xs font-bold text-foreground">
                      {organization.name}
                    </p>

                    <p className="mt-1 text-[10px] text-muted">
                      شناسه: {organization.id.toLocaleString("fa-IR")}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 py-4">
                <span className="inline-flex rounded-md bg-background px-2.5 py-1.5 text-[11px] text-muted">
                  {ORGANIZATION_TYPES[organization.organization_type] ??
                    organization.organization_type}
                </span>
              </td>

              <td className="px-4 py-4">
                <span
                  dir="ltr"
                  className="block text-right text-xs text-muted"
                >
                  {organization.contact_email || "—"}
                </span>
              </td>

              <td className="px-4 py-4 text-xs text-muted">
                {organization.contact_phone || "—"}
              </td>

              <td className="px-4 py-4">
                {organization.is_active ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-600">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    فعال
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-1.5 text-[10px] font-semibold text-red-600">
                    <span className="size-1.5 rounded-full bg-red-500" />
                    غیرفعال
                  </span>
                )}
              </td>

              <td className="px-4 py-4 text-xs text-muted">
                {formatDate(organization.created_at)}
              </td>

              <td className="px-5 py-4">
                <Link
                  href={`/organizations/${organization.id}`}
                  title="مشاهده جزئیات سازمان"
                  aria-label={`مشاهده جزئیات ${organization.name}`}
                  className="inline-grid size-8 place-items-center rounded-lg text-muted transition hover:bg-primary/10 hover:text-primary"
                >
                  <Eye size={17} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
