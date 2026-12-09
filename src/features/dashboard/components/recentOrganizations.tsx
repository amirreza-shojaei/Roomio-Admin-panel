
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
} from "lucide-react";

import type { Organization } from "@/src/features/organizations/types/organization";

interface Props {
  organizations: Organization[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const typeLabels = {
  UNIVERSITY: "دانشگاه",
  PRIVATE_OPERATOR: "اپراتور خصوصی",
  INDIVIDUAL_OWNER: "مالک حقیقی",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export default function RecentOrganizations({
  organizations,
  loading,
  error,
  onRetry,
}: Props) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      <div className="flex min-h-[68px] items-center justify-between border-b border-border px-5 py-3">
        <div>
          <h3 className="text-sm font-bold">
            سازمان‌های اخیر
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            آخرین سازمان‌های اضافه‌شده به پلتفرم
          </p>
        </div>

        <Link
          href="/organizations"
          className="flex items-center gap-1 text-[11px] font-bold text-primary"
        >
          مشاهده همه
          <ArrowLeft size={14} />
        </Link>
      </div>

      {loading ? (
        <div className="flex min-h-[180px] items-center justify-center text-xs text-muted">
          در حال دریافت سازمان‌ها...
        </div>
      ) : error ? (
        <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
          <p className="text-xs text-red-500">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 text-xs font-bold text-primary"
          >
            تلاش مجدد
          </button>
        </div>
      ) : organizations.length === 0 ? (
        <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
          <Building2 size={27} className="mb-3 text-muted" />
          <p className="text-xs text-muted">
            سازمانی برای نمایش وجود ندارد.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-right">
            <thead className="border-b border-border bg-background">
              <tr className="text-[10px] font-semibold text-muted">
                <th className="px-5 py-4">نام سازمان</th>
                <th className="px-5 py-4">نوع سازمان</th>
                <th className="px-5 py-4">تاریخ ثبت</th>
                <th className="px-5 py-4">وضعیت</th>
                <th className="px-5 py-4">جزئیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {organizations.map((organization) => (
                <tr
                  key={organization.id}
                  className="text-xs transition hover:bg-background/60"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Building2 size={15} />
                      </div>
                      <span className="font-semibold">
                        {organization.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-muted">
                    {typeLabels[organization.organization_type]}
                  </td>

                  <td className="px-5 py-4 text-muted">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={14} />
                      {formatDate(organization.created_at)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                        organization.is_active
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}
                    >
                      {organization.is_active ? "فعال" : "غیرفعال"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href={`/organizations/${organization.id}`}
                      className="font-semibold text-primary hover:underline"
                    >
                      مشاهده
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
