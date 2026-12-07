
"use client";

import { Search, X, RefreshCw } from "lucide-react";

import type {
  OrganizationStatusFilter,
  OrganizationTypeFilter,
} from "../types/organization";

interface OrganizationsFiltersProps {
  search: string;
  status: OrganizationStatusFilter;
  type: OrganizationTypeFilter;
  loading: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: OrganizationStatusFilter) => void;
  onTypeChange: (value: OrganizationTypeFilter) => void;
  onRefresh: () => void;
}

export default function OrganizationsFilters({
  search,
  status,
  type,
  loading,
  onSearchChange,
  onStatusChange,
  onTypeChange,
  onRefresh,
}: OrganizationsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border p-4 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-border bg-background px-3 xl:max-w-md">
        <Search size={17} className="shrink-0 text-muted" />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جست‌وجوی نام سازمان..."
          className="w-full bg-transparent text-xs text-foreground outline-none placeholder:text-muted"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="پاک کردن جست‌وجو"
            className="text-muted transition hover:text-foreground"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={type}
          onChange={(event) =>
            onTypeChange(event.target.value as OrganizationTypeFilter)
          }
          aria-label="فیلتر نوع سازمان"
          className="h-10 rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-primary"
        >
          <option value="all">همه انواع سازمان</option>
          <option value="UNIVERSITY">دانشگاه</option>
          <option value="PRIVATE_OPERATOR">اپراتور خصوصی</option>
          <option value="INDIVIDUAL_OWNER">مالک شخصی</option>
        </select>

        <select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as OrganizationStatusFilter)
          }
          aria-label="فیلتر وضعیت سازمان"
          className="h-10 rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none focus:border-primary"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="active">فعال</option>
          <option value="inactive">غیرفعال</option>
        </select>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 text-xs text-muted transition hover:bg-background disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          بروزرسانی
        </button>
      </div>
    </div>
  );
}
