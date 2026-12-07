"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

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

  const title = pathname.startsWith("/organizations")
    ? "سازمان‌ها"
    : "نمای کلی";

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="min-h-dvh lg:mr-[264px]">
        <Header
          title={title}
          theme={theme}
          onThemeChange={changeTheme}
          onMenuClick={() => setMobileOpen(true)}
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


/**
 * "use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { apiFetch } from "@/src/lib/api";
import { clearSession, getSession } from "@/src/lib/authStorage";

type MeResponse = {
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    role: string;
  };
};

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authorized, setAuthorized] = useState(false);

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}, [theme]);

  useEffect(() => {
    let cancelled = false;

    async function verifySession() {
      const session = getSession();

      if (!session) {
        router.replace("/login");
        return;
      }

      if (session.user.must_change_password) {
        router.replace("/change-password");
        return;
      }

      try {
        const result = await apiFetch<MeResponse>(
          "/accounts/api/v1/me/"
        );

        if (result.user.role !== "SUPER_ADMIN") {
          clearSession();
          router.replace("/login");
          return;
        }

        if (!cancelled) {
          setAuthorized(true);
        }
      } catch {
        clearSession();
        router.replace("/login");
      }
    }

    void verifySession();

    return () => {
      cancelled = true;
    };
  }, [router]);

function changeTheme(next: "light" | "dark") {
  setTheme(next);
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  localStorage.setItem("roomio-theme", next);
}

  function logout() {
    clearSession();
    router.replace("/login");
  }

  const title = pathname.startsWith("/organizations")
    ? "سازمان‌ها"
    : "نمای کلی";

  if (!authorized) {
    return (
      <div className="grid min-h-dvh place-items-center bg-background">
        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
          در حال بررسی دسترسی...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Sidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onLogout={logout}
      />

      <main className="min-h-dvh lg:mr-[264px]">
        <Header
          title={title}
          theme={theme}
          onThemeChange={changeTheme}
          onMenuClick={() => setMobileOpen(true)}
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
 */