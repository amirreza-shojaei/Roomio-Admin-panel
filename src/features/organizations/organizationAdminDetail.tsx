
"use client";
import type { ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { useOrganizationAdminDetail } from "./hooks/useOrganizationAdminDetail";

function DataItem({
  label,
  value,
  ltr = false,
}: {
  label: string;
  value: ReactNode;
  ltr?: boolean;
}) {
  return (
    <div>
      <p className="mb-2 text-[10px] text-muted">{label}</p>
      <div className={`text-xs font-semibold ${ltr ? "text-left" : ""}`} dir={ltr ? "ltr" : undefined}>
        {value}
      </div>
    </div>
  );
}

function Status({
  active,
  activeText = "فعال",
  inactiveText = "غیرفعال",
}: {
  active: boolean;
  activeText?: string;
  inactiveText?: string;
}) {
  return (
    <span className={`inline-flex rounded-md px-2.5 py-1 text-[10px] font-semibold ${
      active
        ? "bg-emerald-500/10 text-emerald-600"
        : "bg-red-500/10 text-red-600"
    }`}>
      {active ? activeText : inactiveText}
    </span>
  );
}

export default function OrganizationAdminDetail() {
  const params = useParams<{ id: string; adminId: string }>();
  const router = useRouter();

  const organizationId = Number(params.id);
  const adminId = Number(params.adminId);

  const { data, loading, error, reload } =
    useOrganizationAdminDetail(organizationId, adminId);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-border bg-surface text-xs text-muted">
        در حال دریافت اطلاعات مدیر...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-xs text-red-500">
          {error || "اطلاعات مدیر پیدا نشد."}
        </p>
        <button
          type="button"
          onClick={reload}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  const { admin, organization } = data;
  const fullName = `${admin.first_name} ${admin.last_name}`.trim();

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
            <button onClick={() => router.push("/organizations")}>
              سازمان‌ها
            </button>
            <span>/</span>
            <button onClick={() => router.push(`/organizations/${organizationId}`)}>
              {organization.name}
            </button>
            <span>/</span>
            <span>مدیران</span>
            <span>/</span>
            <span className="font-semibold text-foreground">{fullName}</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
              <UserRound size={24} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold">{fullName}</h1>
              <p className="mt-1 text-xs text-muted" dir="ltr">
                {admin.username}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            router.push(
              `/organizations/${organizationId}/admins/${adminId}/edit`,
            )
          }
          className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white"
        >
          ویرایش مدیر
        </button>
      </div>

      {/* Personal information */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <UserRound size={19} className="text-primary" />
          <div>
            <h2 className="text-sm font-bold">اطلاعات شخصی</h2>
            <p className="mt-1 text-[10px] text-muted">
              مشخصات پایه مدیر سازمان
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 xl:grid-cols-4">
          <DataItem label="نام" value={admin.first_name} />
          <DataItem label="نام خانوادگی" value={admin.last_name} />
          <DataItem label="نام کاربری" value={admin.username} ltr />
          <DataItem label="ایمیل" value={admin.email} ltr />
        </div>
      </section>

      {/* Roomio account */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <ShieldCheck size={19} className="text-primary" />
          <div>
            <h2 className="text-sm font-bold">اطلاعات حساب Roomio</h2>
            <p className="mt-1 text-[10px] text-muted">
              وضعیت حساب کاربری در سطح پلتفرم
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 xl:grid-cols-4">
          <DataItem label="شناسه کاربر" value={admin.user_id} />
          <DataItem label="نقش کاربر" value="مدیر سازمان" />
          <DataItem
            label="وضعیت حساب"
            value={<Status active={admin.user_is_active} />}
          />
          <DataItem
            label="تغییر رمز عبور"
            value={
              <Status
                active={!admin.must_change_password}
                activeText="انجام شده"
                inactiveText="نیازمند تغییر"
              />
            }
          />
        </div>
      </section>

      {/* Membership */}
      <section className="overflow-hidden rounded-xl border border-border border-t-2 border-t-primary bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={19} className="text-primary" />
            <div>
              <h2 className="text-sm font-bold">عضویت در سازمان</h2>
              <p className="mt-1 text-[10px] text-muted">
                سطح دسترسی این مدیر به سازمان انتخاب‌شده
              </p>
            </div>
          </div>

          <Status
            active={admin.membership_is_active}
            activeText="دسترسی فعال"
            inactiveText="دسترسی غیرفعال"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 xl:grid-cols-3">
          <DataItem label="نام سازمان" value={organization.name} />
          <DataItem label="شناسه سازمان" value={organization.id} />
          <DataItem label="نقش عضویت" value="مدیر سازمان" />
          <DataItem
            label="وضعیت عضویت"
            value={<Status active={admin.membership_is_active} />}
          />
          <DataItem
            label="تخصیص‌دهنده"
            value={admin.assigned_by ?? "نامشخص"}
          />
          <DataItem
            label="تاریخ عضویت"
            value={new Intl.DateTimeFormat("fa-IR", {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(admin.membership_created_at))}
          />
          <DataItem
            label="آخرین به‌روزرسانی"
            value={new Intl.DateTimeFormat("fa-IR", {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(admin.membership_updated_at))}
          />
        </div>
      </section>

      <button
        type="button"
        onClick={() => router.push(`/organizations/${organizationId}`)}
        className="flex items-center gap-2 text-xs font-semibold text-muted hover:text-primary"
      >
        <ArrowRight size={15} />
        بازگشت به سازمان
      </button>
    </div>
  );
}
