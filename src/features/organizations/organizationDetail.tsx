"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Building2, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOrganizationDetail } from "./hooks/useOrganizationDetail";
import { useOrganizationAdmins } from "./hooks/useOrganizationAdmin";

import OrganizationDetailHeader from "./components/organizationDetailHeader";
import OrganizationOverview from "./components/organizationOverview";
import OrganizationAdminsTable from "./components/organizationAdminTable";

type Tab = "overview" | "admins";

export default function OrganizationDetail() {
  const params = useParams<{ id: string }>();
  const organizationId = Number(params.id);
const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  const {
    organization,
    loading,
    error,
    reload,
    changeStatus,
  } = useOrganizationDetail(organizationId);

  const {
    admins,
    loading: adminsLoading,
    error: adminsError,
    reload: reloadAdmins,
  } = useOrganizationAdmins(organizationId);

  async function handleToggleStatus() {
    if (!organization) return;

    const nextStatus = !organization.is_active;
    const confirmed = window.confirm(
      nextStatus
        ? "آیا از فعال کردن این سازمان مطمئن هستید؟"
        : "آیا از غیرفعال کردن این سازمان مطمئن هستید؟",
    );

    if (!confirmed) return;

    setStatusLoading(true);
    setStatusError(null);

    try {
      await changeStatus(nextStatus);
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : "تغییر وضعیت انجام نشد.",
      );
    } finally {
      setStatusLoading(false);
    }
  }

  if (!Number.isInteger(organizationId) || organizationId <= 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-red-500">
        شناسه سازمان معتبر نیست.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-10 text-center text-sm text-muted">
        در حال دریافت اطلاعات سازمان...
      </div>
    );
  }

  if (error || !organization) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="text-sm text-red-500">
          {error || "اطلاعات سازمان پیدا نشد."}
        </p>
        <button
          type="button"
          onClick={reload}
          className="mt-4 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <OrganizationDetailHeader
        organization={organization}
        onToggleStatus={handleToggleStatus}
      onEdit={() => {
  router.push(`/organizations/${organization.id}/edit`);
}}
        busy={statusLoading}
      />

      {statusError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {statusError}
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
        <div className="flex gap-1 border-b border-border px-4">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-xs font-semibold transition ${
              activeTab === "overview"
                ? "border-primary text-primary"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            <Building2 size={15} />
            اطلاعات سازمان
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("admins")}
            className={`flex items-center gap-2 border-b-2 px-4 py-4 text-xs font-semibold transition ${
              activeTab === "admins"
                ? "border-primary text-primary"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            <Users size={15} />
            مدیران سازمان
            <span className="rounded-md bg-background px-2 py-0.5 text-[10px]">
              {adminsLoading ? "—" : admins.length}
            </span>
          </button>
        </div>

        <div className="p-4 sm:p-5">
          {activeTab === "overview" ? (
            <OrganizationOverview organization={organization} />
          ) : (
            <OrganizationAdminsTable
  organizationId={organizationId}
  admins={admins}
  loading={adminsLoading}
  error={adminsError}
  onRetry={reloadAdmins}
  onRefresh={reloadAdmins}
/>
          )}
        </div>
      </section>
    </div>
  );
}