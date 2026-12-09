
import { Building2, MoreHorizontal } from "lucide-react";

import type { DashboardStatistics } from "../types/dashboard";
import type { OrganizationType } from "@/src/features/organizations/types/organization";

interface Props {
  statistics: DashboardStatistics | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const organizationConfig: Record<
  OrganizationType,
  { label: string; color: string }
> = {
  UNIVERSITY: {
    label: "دانشگاه‌ها",
    color: "#8B5CF6", 
  },
  PRIVATE_OPERATOR: {
    label: "اپراتور خصوصی",
    color: "#3B82F6", 
  },
  INDIVIDUAL_OWNER: {
    label: "مالک شخصی",
    color: "#41495C",
  },
};

const radius = 66;
const circumference = 2 * Math.PI * radius;

const formatNumber = (value: number) =>
  value.toLocaleString("fa-IR");

export default function OrganizationDistribution({
  statistics,
  loading,
  error,
  onRetry,
}: Props) {
  const distribution = statistics?.distribution ?? [];

  const total = statistics?.total_organizations ?? 0;

 

const segments = distribution.map((item, index) => {
  const percentage =
    total > 0 ? (item.count / total) * 100 : 0;

  const offset = distribution
    .slice(0, index)
    .reduce(
      (sum, previous) =>
        sum + (total > 0
          ? (previous.count / total) * circumference
          : 0),
      0,
    );

  return {
    ...item,
    percentage,
    offset,
    length: (percentage / 100) * circumference,
    color:
      organizationConfig[item.organization_type]?.color ??
      "#64748b",
    label:
      organizationConfig[item.organization_type]?.label ??
      item.organization_type,
  };
});


  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      {/* Header */}
      <div className="flex min-h-[68px] items-center justify-between border-b border-border px-5 py-3">
        <div>
          <h3 className="text-sm font-bold">
            توزیع سازمان‌ها
          </h3>

          <p className="mt-1 text-[10px] text-muted">
            بر اساس نوع سازمان
          </p>
        </div>

        <button
          type="button"
          disabled
          aria-label="گزینه‌های بیشتر"
          className="rounded-lg p-2 text-muted opacity-50"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="flex min-h-[350px] items-center justify-center p-5 md:p-7">
        {loading ? (
          <div className="flex min-h-[280px] items-center justify-center text-xs text-muted">
            در حال دریافت اطلاعات...
          </div>
        ) : error ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <p className="text-xs text-red-500">{error}</p>

            <button
              type="button"
              onClick={onRetry}
              className="mt-3 text-xs font-bold text-primary"
            >
              تلاش مجدد
            </button>
          </div>
        ) : !distribution.length || total === 0 ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <Building2 size={30} className="mb-3 text-muted" />

            <p className="text-xs text-muted">
              اطلاعاتی برای نمایش وجود ندارد.
            </p>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-5">
            {/* Donut Chart */}
            <div className="flex items-center justify-center">
              <div className="relative h-[210px] w-[210px] shrink-0">
                <svg
                  viewBox="0 0 160 160"
                  className="h-full w-full -rotate-90 overflow-visible"
                  role="img"
                  aria-label={`توزیع ${formatNumber(total)} سازمان`}
                >
                  {/* Background */}
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    className="text-background"
                    strokeWidth="25"
                  />

                  {/* Segments */}
                  {segments.map((segment) => (
                    <circle
                      key={segment.organization_type}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth="25"
                      strokeDasharray={`${segment.length} ${circumference}`}
                      strokeDashoffset={-segment.offset}
                      strokeLinecap="butt"
                      className="transition-all duration-700"
                    />
                  ))}
                </svg>

                {/* Center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[28px] font-extrabold tracking-tight tabular-nums">
                    {formatNumber(total)}
                  </span>

                  <span className="mt-1 text-[11px] font-medium text-muted">
                    سازمان
                  </span>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full space-y-0">
              {segments.map((item) => (
                <div
                  key={item.organization_type}
                  className="flex items-center justify-between gap-3 border-b border-border py-5 last:border-b-0"
                >
                  {/* Organization info */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: item.color,
                      }}
                    />

                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">
                        {item.label}
                      </p>

                      <p className="mt-1 text-[9px] uppercase tracking-wide text-muted">
                        {item.organization_type}
                      </p>
                    </div>
                  </div>

                  {/* Count and percentage */}
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-[10px] text-muted tabular-nums">
                      {formatNumber(
                        Math.round(item.percentage),
                      )}٪
                    </span>

                    <strong className="min-w-5 text-left text-sm font-extrabold tabular-nums">
                      {formatNumber(item.count)}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
