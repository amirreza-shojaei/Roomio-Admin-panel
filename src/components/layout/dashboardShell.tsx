
"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useAuthStore } from "@/src/features/auth/store/authStore";

function DashboardShellContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileOpen, setMobileOpen] = useState(false);


  useEffect(() => {
    const saved = localStorage.getItem("roomio-theme");
    const initial = saved === "dark" ? "dark" : "light";

    document.documentElement.dataset.theme = initial;
    document.documentElement.style.colorScheme = initial;
  }, []);

  function changeTheme(next: "light" | "dark") {
    setTheme(next);

    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;

    localStorage.setItem("roomio-theme", next);
  }

  function handleLogout() {
    logout();
    setMobileOpen(false);
    router.replace("/login");
    router.refresh();
  }

  const title = pathname.startsWith("/organizations")
    ? "سازمان‌ها"
    : pathname === "/profile"
      ? "پروفایل من"
      : pathname === "/change-password"
        ? "تغییر رمز عبور"
        : "نمای کلی";

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />

      <main className="min-h-dvh lg:mr-[264px]">
        <Header
          title={title}
          theme={theme}
          user={user}
          onThemeChange={changeTheme}
          onMenuClick={() => setMobileOpen(true)}
          onLogout={handleLogout}
        />

        <div className="mx-auto w-full max-w-[1500px] px-4 py-6 md:px-8 md:py-7">
          <div className="animate-[fade-up_.25s_ease]">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-dvh place-items-center bg-background">
          <div className="text-sm text-muted">
            در حال بارگذاری...
          </div>
        </div>
      }
    >
      <DashboardShellContent>
        {children}
      </DashboardShellContent>
    </Suspense>
  );
}