"use client";

import { useState } from "react";
import { AxiosError } from "axios";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import { authApi } from "@/src/features/auth/api/authApi";

interface ApiError {
  message?: string;
  errors?: Record<
    string,
    string | { message?: string } | Array<string | { message?: string }>
  >;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiError | undefined;

    if (data?.errors) {
      const firstError = Object.values(data.errors)[0];

      if (Array.isArray(firstError)) {
        const item = firstError[0];
        return typeof item === "string"
          ? item
          : item?.message || data.message || "اطلاعات واردشده معتبر نیست.";
      }

      if (typeof firstError === "string") {
        return firstError;
      }

      if (firstError?.message) {
        return firstError.message;
      }
    }

    return data?.message || "تغییر رمز عبور انجام نشد.";
  }

  return "خطای غیرمنتظره‌ای رخ داده است.";
}

function PasswordInput({
  label,
  value,
  onChange,
  placeholder,
  visible,
  onToggle,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="new-password"
          className="h-12 w-full rounded-xl border border-border bg-background px-4 pl-12 text-sm outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
          required
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? "مخفی کردن رمز" : "نمایش رمز"}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (newPassword.length < 12) {
      setError("رمز عبور جدید باید حداقل ۱۲ کاراکتر داشته باشد.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("تکرار رمز عبور جدید با رمز عبور مطابقت ندارد.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("رمز عبور جدید باید با رمز عبور فعلی متفاوت باشد.");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });

      if (!response.success) {
        throw new Error(response.message || "تغییر رمز انجام نشد.");
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setSuccess(response.message || "رمز عبور با موفقیت تغییر کرد.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[620px] space-y-6 rounded-2xl border border-border bg-surface p-5 sm:p-7"
      dir="rtl"
    >
      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-600">
          <CheckCircle2 size={19} />
          {success}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500"
        >
          {error}
        </div>
      )}

      <div className="space-y-5">
        <PasswordInput
          label="رمز عبور فعلی"
          value={currentPassword}
          onChange={setCurrentPassword}
          placeholder="رمز عبور فعلی را وارد کنید"
          visible={showCurrent}
          onToggle={() => setShowCurrent((value) => !value)}
        />

        <PasswordInput
          label="رمز عبور جدید"
          value={newPassword}
          onChange={setNewPassword}
          placeholder="حداقل ۱۲ کاراکتر"
          visible={showNew}
          onToggle={() => setShowNew((value) => !value)}
        />

        <PasswordInput
          label="تکرار رمز عبور جدید"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="رمز عبور جدید را مجدداً وارد کنید"
          visible={showConfirm}
          onToggle={() => setShowConfirm((value) => !value)}
        />
      </div>

      <div className="rounded-xl border border-border bg-background p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold">
          <ShieldCheck size={18} className="text-primary" />
          نکات امنیتی رمز عبور
        </div>

        <div className="space-y-2 text-xs text-muted">
          <p className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" />
            حداقل ۱۲ کاراکتر
          </p>

          <p className="flex items-center gap-2">
            <CheckCircle2 size={15} className="text-emerald-500" />
            رمز جدید باید با رمز فعلی متفاوت باشد.
          </p>

          <p className="flex items-center gap-2">
            <LockKeyhole size={15} className="text-emerald-500" />
            رمز عبور خود را در اختیار دیگران قرار ندهید.
          </p>
        </div>
      </div>

      <div className="flex justify-end border-t border-border pt-5">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          )}

          {loading ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
        </button>
      </div>
    </form>
  );
}