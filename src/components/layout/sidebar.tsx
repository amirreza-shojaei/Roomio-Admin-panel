
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Grid2X2,
  LifeBuoy,
  LockKeyhole,
  LogOut,
  UserRound,
  X,
} from "lucide-react";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const links = [
  {
    title: "داشبورد",
    items: [
      { label: "نمای کلی", href: "/dashboard", icon: Grid2X2 },
    ],
  },
  {
    title: "مدیریت پلتفرم",
    items: [
      { label: "سازمان‌ها", href: "/organizations", icon: Building2 },
    ],
  },
];

export function Sidebar({ open, onClose, onLogout }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <button
          aria-label="بستن منو"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[264px] flex-col border-l border-border bg-surface px-4 pb-5 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-5 flex h-[82px] shrink-0 items-center gap-3 border-b border-border px-2">
          <div className="grid h-9 w-9 grid-cols-2 gap-[3px] rounded-xl bg-primary p-2 shadow-lg shadow-indigo-500/20">
            <span className="row-span-2 rounded-sm bg-white" />
            <span className="rounded-sm bg-white" />
            <span className="rounded-sm bg-white" />
          </div>

          <div className="flex-1">
            <strong className="block text-xl font-extrabold tracking-tight">
              Roomio
            </strong>
            <span className="text-[11px] text-muted">
              پنل سوپر ادمین
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="بستن"
            className="rounded-lg p-2 text-muted hover:bg-background lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto">
          {links.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 pt-1 text-[11px] font-semibold text-muted/70">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href));

                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`relative flex h-11 items-center gap-3 rounded-lg px-3 text-[13px] transition ${
                        active
                          ? "bg-primary/10 font-bold text-primary"
                          : "text-muted hover:bg-background hover:text-foreground"
                      }`}
                    >
                      {active && (
                        <span className="absolute -right-4 h-6 w-[3px] rounded-l bg-primary" />
                      )}
                      <Icon size={19} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <p className="mb-2 px-3 pt-1 text-[11px] font-semibold text-muted/70">
              حساب کاربری
            </p>

            <Link
              href="/profile"
              onClick={onClose}
              className={`flex h-11 items-center gap-3 rounded-lg px-3 text-[13px] transition ${
                pathname === "/profile"
                  ? "bg-primary/10 font-bold text-primary"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <UserRound size={19} />
              پروفایل من
            </Link>

            <Link
              href="/change-password"
              onClick={onClose}
              className={`flex h-11 items-center gap-3 rounded-lg px-3 text-[13px] transition ${
                pathname === "/change-password"
                  ? "bg-primary/10 font-bold text-primary"
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              <LockKeyhole size={19} />
              تغییر رمز عبور
            </Link>
          </div>
        </nav>

        <div className="mt-4 shrink-0">
          
          <button
            type="button"
            onClick={onLogout}
            className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-semibold text-red-500 transition hover:bg-red-500/10"
          >
            <LogOut size={19} />
            خروج از حساب
          </button>
        </div>
      </aside>
    </>
  );
}