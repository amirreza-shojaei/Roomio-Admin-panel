"use client";

import { LockKeyhole } from "lucide-react";
import { ChangePasswordForm } from "./components/changePasswordForm";

export function ChangePasswordPage() {
  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
          <LockKeyhole size={21} />
        </div>

        <div>
          <h2 className="text-xl font-bold">تغییر رمز عبور</h2>

          <p className="mt-1 text-sm text-muted">
            برای حفظ امنیت حساب، یک رمز عبور قدرتمند انتخاب کنید.
          </p>
        </div>
      </div>

      <ChangePasswordForm />
    </div>
  );
}