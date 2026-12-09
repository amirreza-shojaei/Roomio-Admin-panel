
import Link from "next/link";
import {
  ArrowLeft,
  Activity,
  Building2,
  UserRound,
} from "lucide-react";

import type { DashboardActivity } from "../types/dashboard";

interface Props {
  activities: DashboardActivity[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const actionLabels: Record<string, string> = {
  ORGANIZATION_CREATED: "ایجاد سازمان",
  ORGANIZATION_UPDATED: "ویرایش سازمان",
  ORGANIZATION_STATUS_UPDATED: "تغییر وضعیت سازمان",
  ORGANIZATION_ADMIN_CREATED: "ایجاد مدیر سازمان",
  ORGANIZATION_ADMIN_UPDATED: "ویرایش مدیر سازمان",
  ORGANIZATION_ADMIN_STATUS_UPDATED: "تغییر وضعیت مدیر",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function RecentActivities({
  activities,
  loading,
  error,
  onRetry,
}: Props) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      <div className="flex min-h-[68px] items-center justify-between border-b border-border px-5 py-3">
        <div>
          <h3 className="text-sm font-bold">
            فعالیت‌های اخیر
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            آخرین رویدادهای مدیریتی
          </p>
        </div>

        <Link
          href="/activities"
          className="flex items-center gap-1 text-[11px] font-bold text-primary"
        >
          مشاهده همه
          <ArrowLeft size={14} />
        </Link>
      </div>

      <div className="divide-y divide-border">
        {loading ? (
          <div className="flex min-h-[190px] items-center justify-center text-xs text-muted">
            در حال دریافت فعالیت‌ها...
          </div>
        ) : error ? (
          <div className="flex min-h-[190px] flex-col items-center justify-center text-center">
            <p className="text-xs text-red-500">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 text-xs font-bold text-primary"
            >
              تلاش مجدد
            </button>
          </div>
        ) : activities.length === 0 ? (
          <div className="flex min-h-[190px] flex-col items-center justify-center text-center">
            <Activity size={25} className="mb-3 text-muted" />
            <p className="text-xs text-muted">
              هنوز فعالیتی ثبت نشده است.
            </p>
          </div>
        ) : (
          activities.map((activity) => {
            const actorName =
              [activity.actor_first_name, activity.actor_last_name]
                .filter(Boolean)
                .join(" ") || activity.actor_username;

            return (
              <div
                key={activity.id}
                className="flex items-start gap-3 px-5 py-4 transition hover:bg-background/60"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  {activity.entity_type === "ORGANIZATION" ? (
                    <Building2 size={17} />
                  ) : (
                    <UserRound size={17} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground">
                    {actionLabels[activity.action] || activity.action}
                  </p>

                  <p className="mt-1 truncate text-[10px] text-muted">
                    {actorName}
                    {activity.organization_name
                      ? ` · ${activity.organization_name}`
                      : ""}
                  </p>

                  <p className="mt-2 text-[10px] text-muted">
                    {formatDate(activity.created_at)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
