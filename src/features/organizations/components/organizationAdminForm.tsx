
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Info,
  LoaderCircle,
  LockKeyhole,
  UserRound,
} from "lucide-react";

import { createOrganizationAdmin } from "../api/organization.api";
import type { CreateOrganizationAdminPayload } from "../types/organization";

interface Props {
  organizationId: number;
  organizationName: string;
}

const initialValues: CreateOrganizationAdminPayload = {
  username: "",
  email: "",
  first_name: "",
  last_name: "",
  national_id: "",
};

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-50";

const labelClass = "mb-2 block text-xs font-semibold text-foreground";

export default function OrganizationAdminForm({
  organizationId,
  organizationName,
}: Props) {
  const router = useRouter();

  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    field: keyof CreateOrganizationAdminPayload,
    value: string,
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (values.national_id.length !== 10) {
      setError("کد ملی باید دقیقاً ۱۰ رقم باشد.");
      return;
    }

    setLoading(true);

    try {
      await createOrganizationAdmin(organizationId, {
        ...values,
        username: values.username.trim(),
        email: values.email.trim(),
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
      });

      router.push(`/organizations/${organizationId}/admins?created=1`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ایجاد مدیر سازمان ناموفق بود.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <span>سازمان‌ها</span>
          <span>/</span>
          <span>{organizationName}</span>
          <span>/</span>
          <span className="font-semibold text-foreground">افزودن مدیر</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold">
          افزودن مدیر سازمان
        </h1>

        <p className="mt-1 text-xs text-muted">
          حساب کاربری مدیر جدید را برای این سازمان ایجاد کنید.
        </p>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
            <UserRound size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold">اطلاعات حساب کاربری</h2>
            <p className="mt-1 text-[10px] text-muted">
              مشخصات فردی و اطلاعات ورود مدیر
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>نام کاربری *</label>
            <input
              required
              maxLength={80}
              disabled={loading}
              dir="ltr"
              autoComplete="username"
              className={inputClass}
              placeholder="username"
              value={values.username}
              onChange={(e) => handleChange("username", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>ایمیل مدیر *</label>
            <input
              required
              type="email"
              maxLength={254}
              disabled={loading}
              dir="ltr"
              autoComplete="email"
              className={inputClass}
              placeholder="name@example.com"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>نام *</label>
            <input
              required
              maxLength={100}
              disabled={loading}
              className={inputClass}
              placeholder="نام مدیر"
              value={values.first_name}
              onChange={(e) => handleChange("first_name", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>نام خانوادگی *</label>
            <input
              required
              maxLength={100}
              disabled={loading}
              className={inputClass}
              placeholder="نام خانوادگی مدیر"
              value={values.last_name}
              onChange={(e) => handleChange("last_name", e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>کد ملی *</label>
            <input
              required
              inputMode="numeric"
              dir="ltr"
              minLength={10}
              maxLength={10}
              disabled={loading}
              className={inputClass}
              placeholder="کد ملی ده رقمی"
              value={values.national_id}
              onChange={(e) =>
                handleChange(
                  "national_id",
                  e.target.value.replace(/\D/g, "").slice(0, 10),
                )
              }
            />
          </div>
        </div>
      </section>

      <section className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-blue-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-200">
        <LockKeyhole size={20} className="mt-0.5 shrink-0" />
        <div>
          <h3 className="text-xs font-bold">سیاست رمز عبور اولیه</h3>
          <p className="mt-2 text-[11px] leading-7">
            رمز عبور اولیه با استفاده از کد ملی واردشده ایجاد می‌شود.
            مدیر باید در اولین ورود آن را تغییر دهد. کد ملی در فهرست
            مدیران نمایش داده نمی‌شود.
          </p>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4">
        <button
          type="button"
          disabled={loading}
          onClick={() => router.push(`/organizations/${organizationId}`)}
          className="flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-xs font-semibold text-muted hover:bg-background"
        >
          <ArrowRight size={15} />
          انصراف
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-bold text-white disabled:opacity-50"
        >
          {loading ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              در حال ایجاد مدیر...
            </>
          ) : (
            <>
              <Check size={16} />
              ایجاد مدیر سازمان
            </>
          )}
        </button>
      </div>
    </form>
  );
}
