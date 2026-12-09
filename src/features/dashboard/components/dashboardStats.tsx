
import {
  Building2,
  CheckCircle2,
  CircleAlert,
  Users,
} from "lucide-react";

import type { DashboardStatistics } from "../types/dashboard";

interface Props {
  statistics: DashboardStatistics | null;
  loading: boolean;
  error: string | null;
}

export default function DashboardStats({
  statistics,
  loading,
  error,
}: Props) {
  const stats = [
    {
      label: "کل سازمان‌ها",
      value: statistics?.total_organizations,
      icon: Building2,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "سازمان‌های فعال",
      value: statistics?.active_organizations,
      icon: CheckCircle2,
      color: "bg-emerald-500/10 text-emerald-600",
    },
    {
      label: "سازمان‌های غیرفعال",
      value: statistics?.inactive_organizations,
      icon: CircleAlert,
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      label: "مدیران سازمانی",
      value: undefined,
      icon: Users,
      color: "bg-violet-500/10 text-violet-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        const value =
          item.label === "مدیران سازمانی"
            ? "—"
            : loading
              ? "..."
              : error
                ? "—"
                : (item.value ?? "—");

        return (
          <div
            key={item.label}
            className="flex min-h-[110px] items-start gap-3 rounded-xl border border-border bg-surface p-5 shadow-sm shadow-black/[0.02]"
          >
            <div
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${item.color}`}
            >
              <Icon size={20} />
            </div>

            <div>
              <span className="text-[11px] text-muted">
                {item.label}
              </span>

              <strong className="mt-1 block text-2xl font-extrabold tabular-nums">
                {value}
              </strong>
            </div>
          </div>
        );
      })}
    </section>
  );
}
