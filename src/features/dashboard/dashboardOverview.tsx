import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CircleAlert,
  MoreHorizontal,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "کل سازمان‌ها",
    value: "—",
    icon: Building2,
    color: "bg-primary/10 text-primary",
  },
  {
    label: "سازمان‌های فعال",
    value: "—",
    icon: CheckCircle2,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    label: "سازمان‌های غیرفعال",
    value: "—",
    icon: CircleAlert,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    label: "مدیران سازمانی",
    value: "—",
    icon: Users,
    color: "bg-violet-500/10 text-violet-600",
  },
];

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-[190px] flex-col items-center justify-center px-5 py-8 text-center">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon size={23} />
      </div>
      <h4 className="text-sm font-bold">{title}</h4>
      <p className="mt-2 max-w-xs text-xs leading-6 text-muted">
        {description}
      </p>
    </div>
  );
}

function CardHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[68px] items-center justify-between border-b border-border px-5 py-3">
      <div>
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="mt-1 text-[10px] text-muted">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function DashboardOverview() {
  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span>داشبورد</span>
            <span>/</span>
            <span className="font-semibold text-foreground">نمای کلی</span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
            نمای کلی
          </h2>

          <p className="mt-1 text-xs text-muted">
            وضعیت کلی پلتفرم Roomio را در یک نگاه ببینید.
          </p>
        </div>
      </div>

      {/* API notice */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-blue-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <CircleAlert className="mt-0.5 shrink-0" size={17} />
        <p className="text-[11px] leading-6">
          آمار و اطلاعات این صفحه پس از اتصال به APIهای بک‌اند نمایش داده
          می‌شوند. در حال حاضر داده ساختگی نمایش داده نمی‌شود.
        </p>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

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
                  {item.value}
                </strong>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main dashboard cards */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_.9fr]">
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
          <CardHeading
            title="توزیع سازمان‌ها"
            description="بر اساس نوع سازمان"
            action={
              <button
                type="button"
                disabled
                className="rounded-lg p-2 text-muted opacity-50"
              >
                <MoreHorizontal size={20} />
              </button>
            }
          />

          <EmptyState
            icon={Building2}
            title="در انتظار دریافت اطلاعات"
            description="نمودار توزیع سازمان‌ها پس از اتصال به API مربوطه نمایش داده می‌شود."
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
          <CardHeading
            title="فعالیت‌های اخیر"
            description="آخرین رویدادهای مدیریتی"
            action={
              <button
                type="button"
                disabled
                className="flex items-center gap-1 text-[11px] font-bold text-primary opacity-50"
              >
                مشاهده همه
                <ArrowLeft size={14} />
              </button>
            }
          />

          <EmptyState
            icon={Users}
            title="هنوز فعالیتی بارگذاری نشده"
            description="رویدادهای مدیریتی از API مربوطه دریافت خواهند شد."
          />
        </div>
      </section>

      {/* Recent organizations */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
        <CardHeading
          title="سازمان‌های اخیر"
          description="آخرین سازمان‌های اضافه‌شده به پلتفرم"
          action={
            <a
              href="/organizations"
              className="flex items-center gap-1 text-[11px] font-bold text-primary"
            >
              مشاهده همه
              <ArrowLeft size={14} />
            </a>
          }
        />

        <EmptyState
          icon={Building2}
          title="داده‌ای برای نمایش وجود ندارد"
          description="فهرست سازمان‌ها پس از اتصال به API نمایش داده می‌شود."
        />
      </section>
    </div>
  );
}