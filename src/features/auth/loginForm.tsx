"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, UserRound, AlertCircle } from "lucide-react";
import { apiFetch } from "../../lib/api";
import { saveSession, AuthUser, AuthTokens } from "@/src/lib/authStorage";

type LoginResponse = {
  success: boolean;
  message: string;
  tokens: AuthTokens;
  user: AuthUser;
};

export function LoginForm() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError("نام کاربری یا ایمیل و رمز عبور را وارد کنید.");
      return;
    }

    setLoading(true);

    try {
      const value = identifier.trim();
      const isEmail = value.includes("@");

      const result = await apiFetch<LoginResponse>(
        "/accounts/api/v1/login/",
        {
          method: "POST",
          auth: false,
          body: JSON.stringify({
            [isEmail ? "email" : "username"]: value,
            password,
          }),
        }
      );

      if (result.user.role !== "SUPER_ADMIN") {
        setError("این حساب اجازه ورود به پنل سوپر ادمین را ندارد.");
        return;
      }

      saveSession(
        {
          user: result.user,
          tokens: result.tokens,
        },
        remember
      );

      if (result.user.must_change_password) {
        router.replace("/change-password");
      } else {
        router.replace("/dashboard");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ورود ناموفق بود. دوباره تلاش کنید."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-6 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="mb-2 block text-xs font-semibold">
          نام کاربری یا ایمیل
        </label>

        <div className="flex h-12 items-center gap-3 rounded-xl border border-border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <UserRound size={18} className="shrink-0 text-muted" />

          <input
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            placeholder="نام کاربری یا ایمیل خود را وارد کنید"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted"
            disabled={loading}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold">
          رمز عبور
        </label>

        <div className="flex h-12 items-center gap-3 rounded-xl border border-border bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <LockKeyhole size={18} className="shrink-0 text-muted" />

          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="رمز عبور خود را وارد کنید"
            className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted"
            disabled={loading}
          />

          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "پنهان کردن رمز" : "نمایش رمز"}
            className="shrink-0 text-muted hover:text-foreground"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-xs">
        <label className="flex cursor-pointer items-center gap-2 text-muted">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          مرا به خاطر بسپار
        </label>

        <span className="text-muted">
          برای بازیابی رمز با پشتیبانی تماس بگیرید.
        </span>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            در حال بررسی اطلاعات...
          </>
        ) : (
          "ورود به داشبورد"
        )}
      </button>

      <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-muted">
        <LockKeyhole size={14} />
        ورود فقط برای سوپر ادمین‌های مجاز امکان‌پذیر است.
      </div>
    </form>
  );
}