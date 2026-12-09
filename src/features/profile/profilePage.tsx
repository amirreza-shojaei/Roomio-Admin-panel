"use client";

import { UserRound } from "lucide-react";
import { useAuthStore } from "@/src/features/auth/store/authStore";
import { ProfileCard } from "./components/profileCard";

export function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-muted">
        اطلاعات حساب کاربری در دسترس نیست.
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <UserRound size={21} />
        </div>

        <div>
          <h2 className="text-xl font-bold">پروفایل من</h2>
          <p className="mt-1 text-sm text-muted">
            اطلاعات حساب سوپر ادمین شما
          </p>
        </div>
      </div>

      <ProfileCard user={user} />
    </div>
  );
}