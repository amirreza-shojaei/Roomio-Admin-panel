
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle, X } from "lucide-react";

import {
  getOrganizationAdminDetail,
  updateOrganizationAdmin,
} from "../api/organization.api";

import type {
  OrganizationAdminDetail,
  UpdateOrganizationAdminPayload,
} from "../api/organization.api";

interface Props {
  organizationId: number;
  adminId: number;
}

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-50";

export default function EditOrganizationAdminForm({
  organizationId,
  adminId,
}: Props) {
  const router = useRouter();

  const [admin, setAdmin] = useState<OrganizationAdminDetail | null>(null);
  const [values, setValues] = useState<UpdateOrganizationAdminPayload>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      getOrganizationAdminDetail(
        organizationId,
        adminId,
        controller.signal,
      )
        .then((response) => {
          if (controller.signal.aborted) return;

          setAdmin(response.admin);
          setValues({
            username: response.admin.username,
            first_name: response.admin.first_name,
            last_name: response.admin.last_name,
            email: response.admin.email,
          });
        })
        .catch((err) => {
          if (!controller.signal.aborted) {
            setError(
              err instanceof Error
                ? err.message
                : "دریافت اطلاعات مدیر ناموفق بود.",
            );
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [organizationId, adminId]);

  function change(
    field: keyof UpdateOrganizationAdminPayload,
    value: string,
  ) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      await updateOrganizationAdmin(organizationId, adminId, {
        username: values.username?.trim(),
        first_name: values.first_name?.trim(),
        last_name: values.last_name?.trim(),
        email: values.email?.trim(),
      });

      router.push(`/organizations/${organizationId}/admins/${adminId}`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ذخیره تغییرات مدیر ناموفق بود.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-10 text-center text-xs text-muted">
        در حال دریافت اطلاعات مدیر...
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center text-xs text-red-500">
        {error || "مدیر موردنظر پیدا نشد."}
      </div>
    );
  }

  const fields: {
    key: keyof UpdateOrganizationAdminPayload;
    label: string;
    type?: string;
    direction?: "ltr";
  }[] = [
    { key: "username", label: "نام کاربری", direction: "ltr" },
    { key: "email", label: "ایمیل", type: "email", direction: "ltr" },
    { key: "first_name", label: "نام" },
    { key: "last_name", label: "نام خانوادگی" },
  ];

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">ویرایش مدیر سازمان</h1>
        <p className="mt-2 text-xs text-muted">
          اطلاعات حساب کاربری {admin.first_name} {admin.last_name} را ویرایش کنید.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-sm font-bold">اطلاعات حساب کاربری</h2>
          <p className="mt-1 text-[10px] text-muted">
            مشخصات قابل ویرایش مدیر
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="mb-2 block text-xs font-semibold">
                {field.label} *
              </label>
              <input
                required
                type={field.type || "text"}
                dir={field.direction}
                disabled={saving}
                className={inputClass}
                value={values[field.key] || ""}
                onChange={(event) =>
                  change(field.key, event.target.value)
                }
              />
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-border bg-background p-4 text-xs leading-7 text-muted">
        وضعیت حساب و عضویت مدیر از این فرم تغییر نمی‌کند. برای تغییر دسترسی
        از بخش مدیریت مدیران سازمان استفاده کنید.
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="flex justify-between gap-3 rounded-xl border border-border bg-surface p-4">
        <button
          type="button"
          disabled={saving}
          onClick={() =>
            router.push(`/organizations/${organizationId}/admins/${adminId}`)
          }
          className="flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-xs text-muted"
        >
          <X size={15} />
          انصراف
        </button>

        <button
          type="submit"
          disabled={saving}
          className="flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-white disabled:opacity-50"
        >
          {saving ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <Check size={16} />
          )}
          ذخیره تغییرات
        </button>
      </div>
    </form>
  );
}
