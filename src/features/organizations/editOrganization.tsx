
"use client";

import { useParams } from "next/navigation";
import { ArrowLeft, LoaderCircle } from "lucide-react";

import { useEditOrganization } from "./hooks/useEditOrganization";
import EditOrganizationForm from "./components/editOrganizationForm";

export default function EditOrganization() {
  const params = useParams<{ id: string }>();
  const organizationId = Number(params.id);

  const {
    organization,
    loading,
    saving,
    error,
    saveError,
    saveOrganization,
    reload,
  } = useEditOrganization(organizationId);

  if (!Number.isInteger(organizationId) || organizationId <= 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-red-500">
        شناسه سازمان معتبر نیست.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-xl border border-border bg-surface">
        <LoaderCircle size={25} className="animate-spin text-primary" />
        <p className="text-xs text-muted">
          در حال دریافت اطلاعات سازمان...
        </p>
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
      <EditOrganizationForm
        key={organization.id}
        organization={organization}
        saving={saving}
        error={saveError}
        onSave={saveOrganization}
      />
    </div>
  );
}
