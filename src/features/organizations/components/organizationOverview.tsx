import { CalendarDays, Building2, Mail, MapPin, Phone } from "lucide-react";
import type { Organization } from "../types/organization";

interface Props {
  organization: Organization;
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] text-muted">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-foreground">
          {value || "ثبت نشده"}
        </p>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function OrganizationOverview({ organization }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-bold text-foreground">
            اطلاعات و مشخصات سازمان
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            اطلاعات اصلی و راه‌های ارتباطی
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2">
          <InfoItem
            icon={Building2}
            label="نام سازمان"
            value={organization.name}
          />
          <InfoItem
            icon={Building2}
            label="نوع سازمان"
            value={
              organization.organization_type === "UNIVERSITY"
                ? "دانشگاه"
                : organization.organization_type === "PRIVATE_OPERATOR"
                  ? "اپراتور خصوصی"
                  : "مالک حقیقی"
            }
          />
          <InfoItem
            icon={Mail}
            label="ایمیل تماس"
            value={organization.contact_email ?? ""}
          />
          <InfoItem
            icon={Phone}
            label="شماره تماس"
            value={organization.contact_phone ?? ""}
          />
          <div className="sm:col-span-2">
            <InfoItem
              icon={MapPin}
              label="آدرس"
              value={organization.address ?? ""}
            />
          </div>
        </div>

        <div className="border-t border-border px-5 py-4">
          <p className="text-[10px] text-muted">توضیحات</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-foreground">
            {organization.description || "توضیحاتی ثبت نشده است."}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-bold text-foreground">
            اطلاعات سیستمی
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            مشخصات ثبت و آخرین به‌روزرسانی
          </p>
        </div>

        <div className="space-y-5 p-5">
          <InfoItem
            icon={CalendarDays}
            label="تاریخ ایجاد"
            value={formatDate(organization.created_at)}
          />
          <InfoItem
            icon={CalendarDays}
            label="آخرین به‌روزرسانی"
            value={formatDate(organization.updated_at)}
          />
          <InfoItem
            icon={Building2}
            label="شناسه ایجادکننده"
            value={String(organization.created_by)}
          />
          <InfoItem
            icon={Building2}
            label="وضعیت سازمان"
            value={organization.is_active ? "فعال" : "غیرفعال"}
          />
        </div>
      </section>
    </div>
  );
}