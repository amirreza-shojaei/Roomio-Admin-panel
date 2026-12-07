import type { Metadata } from "next";
import {
  Building2,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "سازمان‌ها",
};

export default function OrganizationsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span>مدیریت پلتفرم</span>
            <span>/</span>
            <span className="font-semibold text-foreground">سازمان‌ها</span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold">
            مدیریت سازمان‌ها
          </h2>

          <p className="mt-1 text-xs text-muted">
            مشاهده و مدیریت سازمان‌های ثبت‌شده در Roomio
          </p>
        </div>

        <button
          type="button"
          disabled
          className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white opacity-50"
        >
          <Plus size={17} />
          ایجاد سازمان جدید
        </button>
      </div>

      <div className="rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex h-10 flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3">
            <Search size={17} className="text-muted" />
            <input
              disabled
              placeholder="جست‌وجوی نام سازمان، ایمیل یا شماره تماس..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-muted"
            />
          </div>

          <button
            type="button"
            disabled
            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-4 text-xs text-muted opacity-50"
          >
            <SlidersHorizontal size={16} />
            فیلترها
          </button>
        </div>

        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Building2 size={26} />
          </div>

          <h3 className="text-sm font-bold">
            اطلاعات سازمان‌ها هنوز بارگذاری نشده است
          </h3>

          <p className="mt-2 max-w-sm text-xs leading-6 text-muted">
            پس از اتصال این صفحه به API سازمان‌ها، فهرست، جست‌وجو،
            فیلترها و عملیات مدیریتی در این قسمت فعال خواهند شد.
          </p>
        </div>
      </div>
    </div>
  );
}