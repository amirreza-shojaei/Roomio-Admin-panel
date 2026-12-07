"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import OrganizationFormFields from "./organizationFormFields";
import InitialAdminFields from "./initialAdminFields";
import { useCreateOrganization } from "../hooks/useCreateOrganization";

import type {
  CreateOrganizationPayload,
  CreateOrganizationAdminPayload,
  Organization,
} from "../types/organization";

const initialOrganization: CreateOrganizationPayload = {
  name: "",
  organization_type: "UNIVERSITY",
  description: "",
  contact_phone: "",
  contact_email: "",
  address: "",
};

const initialAdmin: CreateOrganizationAdminPayload = {
  username: "",
  first_name: "",
  last_name: "",
  email: "",
  national_id: "",
};

export default function OrganizationCreateForm() {
  const router = useRouter();

  const [organization, setOrganization] =
    useState<CreateOrganizationPayload>(initialOrganization);

  const [admin, setAdmin] =
    useState<CreateOrganizationAdminPayload>(initialAdmin);

  const [createAdmin, setCreateAdmin] = useState(false);
  const [createdOrganization, setCreatedOrganization] =
    useState<Organization | null>(null);

  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    loading,
    error,
    setError,
    submitOrganization,
    submitAdmin,
  } = useCreateOrganization();

  function updateOrganization(
    field: keyof CreateOrganizationPayload,
    value: string,
  ) {
    setOrganization((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateAdmin(
    field: keyof CreateOrganizationAdminPayload,
    value: string,
  ) {
    setAdmin((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    try {
      // اگر سازمان قبلاً ساخته شده باشد، فقط ساخت مدیر را دوباره امتحان می‌کنیم.
      let targetOrganization = createdOrganization;

      if (!targetOrganization) {
        targetOrganization = await submitOrganization({
          name: organization.name.trim(),
          organization_type: organization.organization_type,
          description: organization.description?.trim() || null,
          contact_phone: organization.contact_phone?.trim() || null,
          contact_email: organization.contact_email?.trim() || null,
          address: organization.address?.trim() || null,
        });

        setCreatedOrganization(targetOrganization);
      }

      if (createAdmin) {
        await submitAdmin(targetOrganization.id, {
          username: admin.username.trim(),
          first_name: admin.first_name.trim(),
          last_name: admin.last_name.trim(),
          email: admin.email.trim(),
          national_id: admin.national_id,
        });
      }

      setSuccessMessage(
        createAdmin
          ? "سازمان و مدیر اولیه با موفقیت ایجاد شدند."
          : "سازمان با موفقیت ایجاد شد.",
      );

      router.push(`/organizations/${targetOrganization.id}`);
      router.refresh();
    } catch {
      // خطا در هوک ثبت می‌شود.
      // اگر سازمان ساخته شده باشد، شناسه آن حفظ می‌شود تا سازمان تکراری نسازیم.
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6" dir="rtl">
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/organizations" className="hover:text-blue-600">
            سازمان‌ها
          </Link>
          <span>/</span>
          <span className="text-gray-800">ایجاد سازمان</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          ایجاد سازمان جدید
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          اطلاعات سازمان را وارد کنید و در صورت نیاز مدیر اولیه آن را بسازید.
        </p>
      </div>

      {createdOrganization && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-7 text-blue-800">
          سازمان «{createdOrganization.name}» ثبت شده است.
          {createAdmin
            ? " فقط ساخت مدیر اولیه باقی مانده؛ با ارسال دوباره فرم، سازمان تکراری ساخته نمی‌شود."
            : " در حال انتقال به صفحه جزئیات سازمان..."}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
        >
          {error}
        </div>
      )}

      {successMessage && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <OrganizationFormFields
          values={organization}
          onChange={updateOrganization}
          disabled={loading || !!createdOrganization}
        />

        <InitialAdminFields
          enabled={createAdmin}
          onEnabledChange={setCreateAdmin}
          values={admin}
          onChange={updateAdmin}
          disabled={loading || !!createdOrganization}
        />

        <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/organizations"
            className="rounded-xl border border-gray-200 px-5 py-3 text-center text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            انصراف
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "در حال ثبت..."
              : createdOrganization
                ? "تلاش مجدد برای ساخت مدیر"
                : createAdmin
                  ? "ثبت سازمان و مدیر اولیه"
                  : "ثبت سازمان"}
          </button>
        </div>
      </form>
    </div>
  );
}