import Link from "next/link";
import { UserRound, Mail, CalendarDays } from "lucide-react";
import type { OrganizationAdmin } from "../types/organization";

interface Props {
  admins: OrganizationAdmin[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export default function OrganizationAdminsTable({
  admins,
  loading,
  error,
  onRetry,
}: Props) {
  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-10 text-center text-sm text-muted">
        در حال دریافت فهرست مدیران...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-sm text-red-500">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (admins.length === 0) {
    return (
      <div className="flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-border bg-surface px-5 py-8 text-center">
        <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
          <UserRound size={23} />
        </div>
        <h3 className="text-sm font-bold text-foreground">
          هنوز مدیری برای این سازمان ثبت نشده است
        </h3>
        <p className="mt-2 text-xs text-muted">
          مدیران سازمان پس از ایجاد در این بخش نمایش داده می‌شوند.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-right">
          <thead className="border-b border-border bg-background">
            <tr className="text-[10px] font-semibold text-muted">
              <th className="px-5 py-4">مدیر</th>
              <th className="px-5 py-4">نام کاربری</th>
              <th className="px-5 py-4">ایمیل</th>
              <th className="px-5 py-4">تاریخ عضویت</th>
              <th className="px-5 py-4">وضعیت عضویت</th>
              <th className="px-5 py-4">رمز اولیه</th>
              <th className="px-5 py-4">جزئیات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {admins.map((admin) => (
              <tr
                key={admin.membership_id}
                className="text-xs text-foreground transition hover:bg-background/70"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <UserRound size={16} />
                    </div>
                    <span className="font-semibold">
                      {admin.first_name} {admin.last_name}
                    </span>
                  </div>
                </td>

                <td className="px-5 py-4">{admin.username}</td>

                <td className="px-5 py-4">
                  <span className="flex items-center gap-2 text-muted">
                    <Mail size={14} />
                    {admin.email}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className="flex items-center gap-2 text-muted">
                    <CalendarDays size={14} />
                    {formatDate(admin.membership_created_at)}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                      admin.membership_is_active && admin.user_is_active
                        ? "bg-emerald-500/10 text-emerald-600"
                        : "bg-amber-500/10 text-amber-600"
                    }`}
                  >
                    {admin.membership_is_active && admin.user_is_active
                      ? "فعال"
                      : "غیرفعال"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className="text-muted">
                    {admin.must_change_password
                      ? "نیازمند تغییر"
                      : "تغییر داده شده"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <Link
                    href={`/organizations/${admin.organization_id}/admins/${admin.user_id}`}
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
    </div>
  );
}