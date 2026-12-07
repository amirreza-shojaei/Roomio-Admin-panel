"use client";

import Link from "next/link";
import { ArrowRight, Building2, Pencil, Power } from "lucide-react";
import type { Organization } from "../types/organization";

interface Props {
  organization: Organization;
  onToggleStatus: () => void;
  onEdit: () => void;
  busy?: boolean;
}

const typeLabels = {
  UNIVERSITY: "دانشگاه",
  PRIVATE_OPERATOR: "اپراتور خصوصی",
  INDIVIDUAL_OWNER: "مالک حقیقی",
};

export default function OrganizationDetailHeader({
  organization,
  onToggleStatus,
  onEdit,
  busy = false,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[11px] text-muted">
        <Link href="/organizations" className="transition hover:text-primary">
          سازمان‌ها
        </Link>
        <span>/</span>
        <span className="font-semibold text-foreground">
          جزئیات سازمان
        </span>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Building2 size={23} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-foreground">
              {organization.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">
                {typeLabels[organization.organization_type]}
              </span>

              <span
                className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                  organization.is_active
                    ? "bg-emerald-500/10 text-emerald-600"
                    : "bg-amber-500/10 text-amber-600"
                }`}
              >
                {organization.is_active ? "فعال" : "غیرفعال"}
              </span>

              <span className="text-[10px] text-muted">
                شناسه: {organization.id}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onEdit}
            disabled={busy}
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-xs font-semibold text-foreground transition hover:bg-background disabled:opacity-50"
          >
            <Pencil size={15} />
            ویرایش اطلاعات
          </button>

          <button
            type="button"
            onClick={onToggleStatus}
            disabled={busy}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition disabled:opacity-50 ${
              organization.is_active
                ? "bg-amber-500/10 text-amber-600 hover:bg-amber-500/20"
                : "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20"
            }`}
          >
            <Power size={15} />
            {organization.is_active ? "غیرفعال کردن" : "فعال کردن"}
          </button>
        </div>
      </div>
    </div>
  );
}