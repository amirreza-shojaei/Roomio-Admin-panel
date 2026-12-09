"use client";

import {
  Mail,
  UserRound,
  ShieldCheck,
  Hash,
} from "lucide-react";

import type { AuthUser } from "@/src/features/auth/types";

interface ProfileCardProps {
  user: AuthUser;
}

function InfoItem({
  icon: Icon,
  label,
  value,
  ltr = false,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
  ltr?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon size={18} />
      </div>

      <div className="min-w-0">
        <p className="mb-1 text-xs text-muted">{label}</p>

        <p
          dir={ltr ? "ltr" : "auto"}
          className={`break-all text-sm font-semibold ${
            ltr ? "text-left" : ""
          }`}
        >
          {value || "ثبت نشده"}
        </p>
      </div>
    </div>
  );
}

export function ProfileCard({ user }: ProfileCardProps) {
  const fullName =
    `${user.first_name} ${user.last_name}`.trim() || "کاربر Roomio";

  const initials =
    `${user.first_name?.[0] ?? ""}${user.last_name?.[0] ?? ""}` || "R";

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="flex flex-col gap-4 border-b border-border bg-primary/[0.04] p-6 sm:flex-row sm:items-center">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-primary/10 text-xl font-extrabold text-primary">
          {initials}
        </div>

        <div>
          <h2 className="text-lg font-bold">{fullName}</h2>

          <p className="mt-1 text-sm text-muted">
            Super Admin
          </p>

          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck size={14} />
            سوپر ادمین
          </span>
        </div>
      </div>

      <div className="grid gap-7 p-6 sm:grid-cols-2">
        <InfoItem
          icon={UserRound}
          label="نام و نام خانوادگی"
          value={fullName}
        />

        <InfoItem
          icon={Hash}
          label="نام کاربری"
          value={user.username || "در دسترس نیست"}
          ltr
        />

        <InfoItem
          icon={Mail}
          label="آدرس ایمیل"
          value={user.email}
          ltr
        />

        <InfoItem
          icon={ShieldCheck}
          label="نقش حساب"
          value="سوپر ادمین"
        />
      </div>
    </section>
  );
}