import type { Metadata } from "next";
import { ChangePasswordPage } from "@/src/features/profile/changePasswordPage";

export const metadata: Metadata = {
  title: "تغییر رمز عبور",
};

export default function Page() {
  return <ChangePasswordPage />;
}