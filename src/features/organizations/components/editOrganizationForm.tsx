
"use client";
import type { FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  LoaderCircle,
  X,
} from "lucide-react";

import OrganizationFormFields from "./organizationFormFields";

import type {
  Organization,
  CreateOrganizationPayload,
  OrganizationUpdatePayload,
} from "../types/organization";

interface Props {
  organization: Organization;
  saving: boolean;
  error: string | null;
  onSave: (
    payload: OrganizationUpdatePayload,
  ) => Promise<Organization>;
}

export default function EditOrganizationForm({
  organization,
  saving,
  error,
  onSave,
}: Props) {
  const router = useRouter();

  const [values, setValues] =
    useState<CreateOrganizationPayload>(() => ({
      name: organization.name,
      organization_type: organization.organization_type,
      contact_email: organization.contact_email ?? "",
      contact_phone: organization.contact_phone ?? "",
      address: organization.address ?? "",
      description: organization.description ?? "",
    }));

  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] =
    useState<string | null>(null);

  function handleChange(
    field: keyof CreateOrganizationPayload,
    value: string,
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSuccess(false);
    setValidationError(null);
  }

 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = values.name.trim();

    if (!name) {
      setValidationError("نام سازمان الزامی است.");
      return;
    }

    const payload: OrganizationUpdatePayload = {
      name,
      organization_type: values.organization_type,
      contact_email: values.contact_email?.trim() || null,
      contact_phone: values.contact_phone?.trim() || null,
      address: values.address?.trim() || null,
      description: values.description?.trim() || null,
    };

    try {
      await onSave(payload);
      setSuccess(true);

      router.push(`/organizations/${organization.id}`);
      router.refresh();
    } catch {
      // خطا توسط Hook مدیریت شده است.
    }
  }

  const inputDisabled = saving;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span>مدیریت پلتفرم</span>
            <span>/</span>
            <button
              type="button"
              onClick={() =>
                router.push(`/organizations/${organization.id}`)
              }
              className="hover:text-primary"
            >
              سازمان‌ها
            </button>
            <span>/</span>
            <span className="font-semibold text-foreground">
              ویرایش سازمان
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight">
            ویرایش سازمان
          </h1>

          <p className="mt-1 text-xs text-muted">
            اطلاعات و مشخصات سازمان {organization.name} را ویرایش کنید.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-lg px-3 py-2 text-[10px] font-bold ${
              organization.is_active
                ? "bg-emerald-500/10 text-emerald-600"
                : "bg-amber-500/10 text-amber-600"
            }`}
          >
            {organization.is_active ? "سازمان فعال" : "سازمان غیرفعال"}
          </span>
        </div>
      </div>

      {/* Errors */}
      {(error || validationError) && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs leading-6 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {validationError || error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
          تغییرات سازمان با موفقیت ذخیره شد.
        </div>
      )}

      {/* Form fields */}
      <OrganizationFormFields
        values={values}
        onChange={handleChange}
        disabled={inputDisabled}
      />

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4">
        <button
          type="button"
          disabled={saving}
          onClick={() =>
            router.push(`/organizations/${organization.id}`)
          }
          className="flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-xs font-semibold text-muted transition hover:bg-background disabled:opacity-50"
        >
          <X size={16} />
          انصراف
        </button>

        <button
          type="submit"
          disabled={saving}
          className="flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Check size={16} />
              ذخیره تغییرات
            </>
          )}
        </button>
      </div>
    </form>
  );
}
