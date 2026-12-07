
import {
  Building2,
  CheckCircle2,
  CircleX,
} from "lucide-react";

interface OrganizationsStatsProps {
  total: number;
  active: number;
  inactive: number;
  loading: boolean;
}

function StatCard({
  title,
  value,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  icon: typeof Building2;
  iconClass: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted">{title}</p>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-foreground">
            {value}
          </p>
        </div>

        <div
          className={`grid size-11 shrink-0 place-items-center rounded-xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function OrganizationsStats({
  total,
  active,
  inactive,
  loading,
}: OrganizationsStatsProps) {
  const format = (value: number) =>
    value.toLocaleString("fa-IR");

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard
        title="کل سازمان‌ها"
        value={loading ? "—" : format(total)}
        icon={Building2}
        iconClass="bg-primary/10 text-primary"
      />

      <StatCard
        title="سازمان‌های فعال"
        value={loading ? "—" : format(active)}
        icon={CheckCircle2}
        iconClass="bg-emerald-500/10 text-emerald-600"
      />

      <StatCard
        title="سازمان‌های غیرفعال"
        value={loading ? "—" : format(inactive)}
        icon={CircleX}
        iconClass="bg-amber-500/10 text-amber-600"
      />
    </div>
  );
}
