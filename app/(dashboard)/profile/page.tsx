import type { Metadata } from "next";
import { ProfilePage } from "@/src/features/profile/profilePage";

export const metadata: Metadata = {
  title: "پروفایل من",
};

export default function Page() {
  return <ProfilePage />;
}