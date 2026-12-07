
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CircleAlert,
  LoaderCircle,
  Plus,
  Search,
} from "lucide-react";

import { useOrganizations } from "./hooks/useOrganization";
import { useOrganizationDistribution } from "./hooks/useOrganizationDistribution";

import OrganizationsStats from "./components/organizationsStats";
import OrganizationsFilters from "./components/organizationsFilter";
import OrganizationsTable from "./components/organizationsTable";
import OrganizationsPagination from "./components/organizationsPagination";

import type {
  OrganizationStatusFilter,
  OrganizationTypeFilter,
} from "./types/organization";

const PAGE_SIZE = 10;

export default function OrganizationsList() {
  const {
    organizations,
    count,
    page,
    totalPages,
    loading,
    error,
    setPage,
    refresh,
  } = useOrganizations();

  const {
    statistics,
    loading: statisticsLoading,
    error: statisticsError,
  } = useOrganizationDistribution();

  const [search, setSearch] = useState("");
  const [status, setStatus] =
    useState<OrganizationStatusFilter>("all");
  const [type, setType] =
    useState<OrganizationTypeFilter>("all");

  const filteredOrganizations = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();

    return organizations.filter((organization) => {
      const matchesSearch =
        !normalizedSearch ||
        organization.name.toLocaleLowerCase().includes(normalizedSearch);

      const matchesStatus =
        status === "all" ||
        (status === "active" && organization.is_active) ||
        (status === "inactive" && !organization.is_active);

      const matchesType =
        type === "all" ||
        organization.organization_type === type;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [organizations, search, status, type]);

  const hasFilters =
    search.trim().length > 0 ||
    status !== "all" ||
    type !== "all";

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setType("all");
  }

  return (
    <div dir="rtl" className="space-y-6">
      {/* عنوان صفحه */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span>مدیریت پلتفرم</span>
            <span>/</span>
            <span className="font-semibold text-foreground">
              سازمان‌ها
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-foreground">
            سازمان‌ها
          </h1>

          <p className="mt-2 text-xs text-muted">
            تمام سازمان‌های ثبت‌شده در Roomio را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/organizations/create"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white transition hover:opacity-90"
        >
          <Plus size={17} />
          ایجاد سازمان
        </Link>
      </div>

      {/* آمار سازمان‌ها */}
      <OrganizationsStats
        total={statistics?.total_organizations ?? 0}
        active={statistics?.active_organizations ?? 0}
        inactive={statistics?.inactive_organizations ?? 0}
        loading={statisticsLoading || !!statisticsError}
      />

      {statisticsError && (
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-muted">
          <CircleAlert
            size={17}
            className="mt-0.5 shrink-0 text-amber-600"
          />
          <span>
            دریافت آمار سازمان‌ها ممکن نیست. اطلاعات جدول مستقل از این آمار بارگذاری می‌شود.
          </span>
        </div>
      )}

      {/* جدول و ابزارهای مدیریت */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <OrganizationsFilters
          search={search}
          status={status}
          type={type}
          loading={loading}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onTypeChange={setType}
          onRefresh={refresh}
        />

        {/* خطای دریافت فهرست */}
        {error && (
          <div className="m-4 flex flex-col gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <CircleAlert
                size={19}
                className="mt-0.5 shrink-0 text-red-500"
              />

              <div>
                <p className="text-xs font-bold text-foreground">
                  دریافت اطلاعات سازمان‌ها ناموفق بود
                </p>
                <p className="mt-1 text-xs leading-6 text-muted">
                  {error}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="h-9 shrink-0 rounded-lg border border-border px-3 text-xs font-semibold text-foreground hover:bg-background disabled:opacity-50"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {/* وضعیت بارگذاری */}
        {loading && !error && (
          <div className="flex min-h-[280px] flex-col items-center justify-center gap-3">
            <LoaderCircle
              size={28}
              className="animate-spin text-primary"
            />
            <p className="text-xs text-muted">
              در حال دریافت فهرست سازمان‌ها...
            </p>
          </div>
        )}

        {/* جدول */}
        {!loading && !error && filteredOrganizations.length > 0 && (
          <OrganizationsTable
            organizations={filteredOrganizations}
          />
        )}

        {/* حالت خالی */}
        {!loading && !error && filteredOrganizations.length === 0 && (
          <div className="flex min-h-[280px] flex-col items-center justify-center px-5 text-center">
            <div className="mb-4 grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
              {hasFilters ? (
                <Search size={25} />
              ) : (
                <Building2 size={26} />
              )}
            </div>

            <h3 className="text-sm font-bold text-foreground">
              {hasFilters
                ? "سازمانی با این مشخصات پیدا نشد"
                : "هنوز سازمانی ثبت نشده است"}
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-6 text-muted">
              {hasFilters
                ? "عبارت جست‌وجو یا فیلترهای انتخابی را تغییر دهید."
                : "پس از ثبت سازمان‌ها در سامانه، اطلاعات آن‌ها در این قسمت نمایش داده می‌شود."}
            </p>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-xs font-bold text-primary hover:underline"
              >
                حذف فیلترها
              </button>
            )}
          </div>
        )}

        {/* صفحه‌بندی */}
        {!loading && !error && (
          <OrganizationsPagination
            page={page}
            totalPages={totalPages}
            totalCount={count}
            pageSize={PAGE_SIZE}
            loading={loading}
            onPageChange={setPage}
          />
        )}
      </section>
    </div>
  );
}
