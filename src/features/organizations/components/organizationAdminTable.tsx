
"use client";

import Link from "next/link";
import {
  UserRound,
  Mail,
  CalendarDays,
  Plus,
  Eye,
  Pencil,
  Power,
  LoaderCircle,
} from "lucide-react";
import { useState } from "react";

import type { OrganizationAdmin } from "../types/organization";
import { updateOrganizationAdminStatus } from "../api/organization.api";

interface Props {
  organizationId: number;
  admins: OrganizationAdmin[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onRefresh: () => void;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export default function OrganizationAdminsTable({
  organizationId,
  admins,
  loading,
  error,
  onRetry,
  onRefresh,
}: Props) {
  const [busyAdmin, setBusyAdmin] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  async function toggleMembership(admin: OrganizationAdmin) {
    const nextStatus = !admin.membership_is_active;

    const confirmed = window.confirm(
      nextStatus
        ? `دسترسی ${admin.first_name} ${admin.last_name} فعال شود؟`
        : `دسترسی ${admin.first_name} ${admin.last_name} به این سازمان غیرفعال شود؟`,
    );

    if (!confirmed) return;

    setBusyAdmin(admin.user_id);
    setActionError(null);

    try {
      await updateOrganizationAdminStatus(
        organizationId,
        admin.user_id,
        nextStatus,
      );
      onRefresh();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "تغییر وضعیت ناموفق بود.",
      );
    } finally {
      setBusyAdmin(null);
    }
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h3 className="text-sm font-bold">مدیران سازمان</h3>
          <p className="mt-1 text-[10px] text-muted">
            مدیران دارای دسترسی به این سازمان
          </p>
        </div>

        <Link
          href={`/organizations/${organizationId}/admins/create`}
          className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white transition hover:opacity-90"
        >
          <Plus size={16} />
          افزودن مدیر
        </Link>
      </div>

      {actionError && (
        <div className="m-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {actionError}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[200px] items-center justify-center gap-2 text-xs text-muted">
          <LoaderCircle size={18} className="animate-spin" />
          در حال دریافت مدیران...
        </div>
      ) : error ? (
        <div className="p-8 text-center">
          <p className="text-xs text-red-500">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 text-xs font-bold text-primary"
          >
            تلاش مجدد
          </button>
        </div>
      ) : admins.length === 0 ? (
        <div className="flex min-h-[230px] flex-col items-center justify-center px-5 py-8 text-center">
          <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
            <UserRound size={23} />
          </div>
          <h4 className="text-sm font-bold">
            هنوز مدیری برای این سازمان ثبت نشده است
          </h4>
          <p className="mt-2 text-xs text-muted">
            برای شروع مدیریت سازمان، اولین مدیر را اضافه کنید.
          </p>
          <Link
            href={`/organizations/${organizationId}/admins/create`}
            className="mt-4 flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white"
          >
            <Plus size={15} />
            افزودن مدیر جدید
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-right">
            <thead className="border-b border-border bg-background">
              <tr className="text-[10px] font-semibold text-muted">
                <th className="px-5 py-4">نام و نام خانوادگی</th>
                <th className="px-5 py-4">نام کاربری</th>
                <th className="px-5 py-4">ایمیل</th>
                <th className="px-5 py-4">وضعیت حساب</th>
                <th className="px-5 py-4">دسترسی سازمان</th>
                <th className="px-5 py-4">رمز اولیه</th>
                <th className="px-5 py-4">تاریخ عضویت</th>
                <th className="px-5 py-4">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {admins.map((admin) => {
                const name =
                  `${admin.first_name} ${admin.last_name}`.trim();

                const membershipActive = admin.membership_is_active;

                return (
                  <tr
                    key={admin.membership_id}
                    className="text-xs transition hover:bg-background/60"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                          <UserRound size={16} />
                        </div>
                        <span className="font-semibold">{name}</span>
                      </div>
                    </td>

                    <td className="px-5 py-4" dir="ltr">
                      {admin.username}
                    </td>

                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 text-muted" dir="ltr">
                        <Mail size={13} />
                        {admin.email}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                        admin.user_is_active
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-red-500/10 text-red-600"
                      }`}>
                        {admin.user_is_active ? "فعال" : "غیرفعال"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                        membershipActive
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-amber-500/10 text-amber-600"
                      }`}>
                        {membershipActive ? "دسترسی فعال" : "دسترسی غیرفعال"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-muted">
                      {admin.must_change_password
                        ? "نیازمند تغییر"
                        : "تغییر داده شده"}
                    </td>

                    <td className="px-5 py-4 text-muted">
                      {formatDate(admin.membership_created_at)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <Link
                          title="مشاهده جزئیات"
                          href={`/organizations/${organizationId}/admins/${admin.user_id}`}
                          className="rounded-lg p-2 text-muted transition hover:bg-primary/10 hover:text-primary"
                        >
                          <Eye size={16} />
                        </Link>

                        <Link
                          title="ویرایش مدیر"
                          href={`/organizations/${organizationId}/admins/${admin.user_id}/edit`}
                          className="rounded-lg p-2 text-muted transition hover:bg-primary/10 hover:text-primary"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          type="button"
                          title={membershipActive ? "غیرفعال‌سازی دسترسی" : "فعال‌سازی دسترسی"}
                          disabled={busyAdmin === admin.user_id}
                          onClick={() => toggleMembership(admin)}
                          className="rounded-lg p-2 text-muted transition hover:bg-amber-500/10 hover:text-amber-600 disabled:opacity-50"
                        >
                          {busyAdmin === admin.user_id ? (
                            <LoaderCircle size={16} className="animate-spin" />
                          ) : (
                            <Power size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
