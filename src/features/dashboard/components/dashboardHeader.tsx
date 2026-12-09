
"use client";

import { RefreshCw } from "lucide-react";

interface Props {
  onRefresh: () => void;
  loading: boolean;
}

export default function DashboardHeader({
  onRefresh,
  loading,
}: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <span>داشبورد</span>
          <span>/</span>
          <span className="font-semibold text-foreground">
            نمای کلی
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
          نمای کلی
        </h2>

        <p className="mt-1 text-xs text-muted">
          وضعیت کلی پلتفرم Roomio را در یک نگاه ببینید.
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
        className="flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-foreground transition hover:bg-background disabled:opacity-50"
      >
        <RefreshCw
          size={15}
          className={loading ? "animate-spin" : ""}
        />
        بروزرسانی اطلاعات
      </button>
    </div>
  );
}
