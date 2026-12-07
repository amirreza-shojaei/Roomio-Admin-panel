
import type { CreateOrganizationAdminPayload } from "../types/organization";

interface Props {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  values: CreateOrganizationAdminPayload;
  onChange: (
    field: keyof CreateOrganizationAdminPayload,
    value: string,
  ) => void;
  disabled?: boolean;
}

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-2 block text-xs font-semibold text-foreground";

export default function InitialAdminFields({
  enabled,
  onEnabledChange,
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
            مدیر اولیه سازمان
          </h3>
          <p className="mt-1 text-[10px] text-muted">
            در صورت نیاز، حساب مدیر سازمان را هم ایجاد کنید.
          </p>
        </div>

        {/* Toggle */}
        <button
          type="button"
          disabled={disabled}
          role="switch"
          aria-checked={enabled}
          aria-label="ایجاد مدیر اولیه سازمان"
          onClick={() => onEnabledChange(!enabled)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            enabled ? "bg-primary" : "bg-border"
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
              enabled ? "right-1" : "left-1"
            }`}
          />
        </button>
      </div>

      {/* Admin fields */}
      {enabled && (
        <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>نام کاربری *</label>
            <input
              required
              maxLength={80}
              disabled={disabled}
              className={inputClass}
              placeholder="نام کاربری مدیر"
              value={values.username}
              onChange={(e) => onChange("username", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>ایمیل *</label>
            <input
              required
              type="email"
              disabled={disabled}
              className={inputClass}
              placeholder="admin@example.com"
              value={values.email}
              onChange={(e) => onChange("email", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>نام *</label>
            <input
              required
              maxLength={100}
              disabled={disabled}
              className={inputClass}
              placeholder="نام مدیر"
              value={values.first_name}
              onChange={(e) => onChange("first_name", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>نام خانوادگی *</label>
            <input
              required
              maxLength={100}
              disabled={disabled}
              className={inputClass}
              placeholder="نام خانوادگی مدیر"
              value={values.last_name}
              onChange={(e) => onChange("last_name", e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className={labelClass}>کد ملی *</label>
            <input
              required
              inputMode="numeric"
              minLength={10}
              maxLength={10}
              disabled={disabled}
              className={inputClass}
              placeholder="کد ملی ده رقمی"
              value={values.national_id}
              onChange={(e) =>
                onChange(
                  "national_id",
                  e.target.value.replace(/\D/g, "").slice(0, 10),
                )
              }
            />

            <p className="mt-2 text-[11px] leading-6 text-amber-600 dark:text-amber-400">
              کد ملی به‌عنوان رمز عبور اولیه مدیر تنظیم می‌شود و مدیر باید
              در اولین ورود آن را تغییر دهد.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
