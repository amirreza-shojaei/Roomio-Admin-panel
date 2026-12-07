
import type { CreateOrganizationPayload } from "../types/organization";

interface Props {
  values: CreateOrganizationPayload;
  onChange: (field: keyof CreateOrganizationPayload, value: string) => void;
  disabled?: boolean;
}

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-2 block text-xs font-semibold text-foreground";

export default function OrganizationFormFields({
  values,
  onChange,
  disabled = false,
}: Props) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm shadow-black/[0.02]">
      {/* Card heading */}
      <div className="flex min-h-[68px] items-center justify-between border-b border-border px-5 py-3">
        <div>
          <h3 className="text-sm font-bold text-foreground">
            اطلاعات سازمان
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            اطلاعات اصلی و مشخصات تماس سازمان را وارد کنید.
          </p>
        </div>
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>نام سازمان *</label>
          <input
            required
            maxLength={150}
            disabled={disabled}
            className={inputClass}
            placeholder="نام سازمان را وارد کنید"
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>نوع سازمان *</label>
          <select
            required
            disabled={disabled}
            className={inputClass}
            value={values.organization_type}
            onChange={(e) =>
              onChange("organization_type", e.target.value)
            }
          >
            <option value="UNIVERSITY">دانشگاه</option>
            <option value="PRIVATE_OPERATOR">اپراتور خصوصی</option>
            <option value="INDIVIDUAL_OWNER">مالک حقیقی</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>ایمیل تماس</label>
          <input
            type="email"
            disabled={disabled}
            className={inputClass}
            placeholder="info@example.com"
            value={values.contact_email ?? ""}
            onChange={(e) => onChange("contact_email", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>شماره تماس</label>
          <input
            type="tel"
            maxLength={20}
            disabled={disabled}
            className={inputClass}
            placeholder="شماره تماس سازمان"
            value={values.contact_phone ?? ""}
            onChange={(e) => onChange("contact_phone", e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>آدرس</label>
          <input
            disabled={disabled}
            className={inputClass}
            placeholder="آدرس سازمان"
            value={values.address ?? ""}
            onChange={(e) => onChange("address", e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>توضیحات</label>
          <textarea
            rows={4}
            disabled={disabled}
            className={`${inputClass} resize-y`}
            placeholder="توضیحات تکمیلی درباره سازمان..."
            value={values.description ?? ""}
            onChange={(e) => onChange("description", e.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
