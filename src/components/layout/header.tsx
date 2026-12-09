
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  UserRound,
  LockKeyhole,
  LogOut,
} from "lucide-react";

import type { AuthUser } from "@/src/features/auth/types";

type HeaderProps = {
  title: string;
  theme: "light" | "dark";
  user: AuthUser | null;
  onThemeChange: (theme: "light" | "dark") => void;
  onMenuClick: () => void;
  onLogout: () => void;
};

export function Header({
  title,
  theme,
  user,
  onThemeChange,
  onMenuClick,
  onLogout,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const fullName =
    `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim() ||
    "حساب کاربری";

  const initials =
    `${user?.first_name?.[0] ?? ""}${user?.last_name?.[0] ?? ""}` || "R";

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="باز کردن منو"
          className="rounded-lg p-2 text-muted hover:bg-background lg:hidden"
        >
          <Menu size={21} />
        </button>

        <h1 className="text-base font-bold">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled
          className="hidden h-[38px] w-[230px] items-center gap-2 rounded-lg border border-border bg-background px-3 text-right text-xs text-muted sm:flex"
        >
          <Search size={17} />
          <span className="flex-1">جست‌وجو...</span>
          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px]">
            ⌘ K
          </kbd>
        </button>

        <div className="flex h-[38px] items-center rounded-lg border border-border bg-background p-1">
          <button
            onClick={() => onThemeChange("light")}
            aria-label="حالت روشن"
            aria-pressed={theme === "light"}
            className={`grid h-7 w-7 place-items-center rounded-md ${
              theme === "light"
                ? "bg-surface text-primary shadow-sm"
                : "text-muted"
            }`}
          >
            <Sun size={16} />
          </button>

          <button
            onClick={() => onThemeChange("dark")}
            aria-label="حالت تاریک"
            aria-pressed={theme === "dark"}
            className={`grid h-7 w-7 place-items-center rounded-md ${
              theme === "dark"
                ? "bg-surface text-primary shadow-sm"
                : "text-muted"
            }`}
          >
            <Moon size={16} />
          </button>
        </div>

        <button
          type="button"
          disabled
          aria-label="اعلان‌ها"
          className="relative grid h-[38px] w-[38px] place-items-center rounded-lg border border-border bg-surface text-muted opacity-60"
        >
          <Bell size={19} />
        </button>

        {/* Account dropdown */}
        <div ref={dropdownRef} className="relative mr-1">
          <button
            type="button"
            aria-expanded={dropdownOpen}
            aria-haspopup="menu"
            onClick={() => setDropdownOpen((open) => !open)}
            className="flex h-11 items-center gap-2 rounded-xl border-r border-border pr-3 transition hover:bg-background"
          >
            <div className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
              {initials}
            </div>

            <div className="hidden text-right sm:block">
              <strong className="block max-w-[130px] truncate text-xs">
                {fullName}
              </strong>
              <span className="text-[10px] text-muted">
                سوپر ادمین
              </span>
            </div>

            <ChevronDown
              size={15}
              className={`text-muted transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div
              role="menu"
              className="absolute left-0 top-[calc(100%+12px)] z-50 w-[240px] overflow-hidden rounded-xl border border-border bg-surface shadow-xl shadow-black/10"
            >
              <div className="border-b border-border bg-background/70 p-4">
                <p className="truncate text-sm font-bold">{fullName}</p>
                <p className="mt-1 truncate text-xs text-muted" dir="ltr">
                  {user?.email || ""}
                </p>
                <span className="mt-3 inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
                  سوپر ادمین
                </span>
              </div>

              <div className="space-y-1 p-2">
                <Link
                  href="/profile"
                  role="menuitem"
                  onClick={() => setDropdownOpen(false)}
                  className="flex h-10 items-center gap-3 rounded-lg px-3 text-xs text-foreground transition hover:bg-background"
                >
                  <UserRound size={17} className="text-muted" />
                  مشاهده پروفایل
                </Link>

                <Link
                  href="/change-password"
                  role="menuitem"
                  onClick={() => setDropdownOpen(false)}
                  className="flex h-10 items-center gap-3 rounded-lg px-3 text-xs text-foreground transition hover:bg-background"
                >
                  <LockKeyhole size={17} className="text-muted" />
                  تغییر رمز عبور
                </Link>

                <div className="my-1 border-t border-border" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={onLogout}
                  className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
                >
                  <LogOut size={17} />
                  خروج از حساب کاربری
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
