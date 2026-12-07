"use client";

import {
  Bell,
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
} from "lucide-react";

type HeaderProps = {
  title: string;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
  onMenuClick: () => void;
};

export function Header({
  title,
  theme,
  onThemeChange,
  onMenuClick,
}: HeaderProps) {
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

        <div className="mr-1 hidden h-10 items-center gap-2 border-r border-border pr-3 sm:flex">
          <div className="grid h-[34px] w-[34px] place-items-center rounded-lg bg-primary/10 font-bold text-primary">
            —
          </div>
          <div>
            <strong className="block text-xs">حساب کاربری</strong>
            <span className="text-[10px] text-muted">سوپر ادمین</span>
          </div>
          <ChevronDown size={15} className="text-muted" />
        </div>
      </div>
    </header>
  );
}