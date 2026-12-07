import type { Metadata } from "next";
import { LoginForm } from "@/src/features/auth/loginForm";

export const metadata: Metadata = {
  title: "ورود به پنل",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">
      <section className="flex min-h-dvh flex-col px-6 py-7 sm:px-12 lg:px-16">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 grid-cols-2 gap-1 rounded-xl bg-primary p-2">
            <span className="row-span-2 rounded-sm bg-white" />
            <span className="rounded-sm bg-white" />
            <span className="rounded-sm bg-white" />
          </div>

          <div>
            <strong className="block text-xl font-extrabold">Roomio</strong>
            <span className="text-[11px] text-muted">پنل سوپر ادمین</span>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center py-12">
          <div className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-primary">
            SUPER ADMIN
          </div>

          <h1 className="text-3xl font-extrabold">خوش آمدید</h1>

          <p className="mt-3 text-sm leading-7 text-muted">
            برای ورود به حساب سوپر ادمین Roomio اطلاعات خود را وارد کنید.
          </p>

          <LoginForm />
        </div>

        <footer className="text-center text-[11px] text-muted">
          © Roomio · تمامی حقوق محفوظ است
        </footer>
      </section>

      <aside className="relative hidden min-h-dvh overflow-hidden bg-[#22245b] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-[520px] w-[520px] rounded-full border border-white/10" />

        <div className="relative z-10 text-left text-xs tracking-[0.25em] text-white/50">
          ROOMIO PLATFORM
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 h-1 w-12 rounded-full bg-indigo-300" />

          <h2 className="text-4xl font-extrabold leading-[1.7]">
            مدیریت یکپارچه اقامت
            <br />
            برای هر سازمان
          </h2>

          <p className="mt-5 max-w-md text-sm leading-8 text-white/65">
            Roomio زیرساختی امن و یکپارچه برای مدیریت سازمان‌ها و
            خدمات اقامتی فراهم می‌کند.
          </p>

          <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-lg">
              R
            </div>
            <div>
              <strong className="block text-sm">
                مدیریت متمرکز سازمان‌ها
              </strong>
              <span className="mt-1 block text-xs text-white/50">
                ساده، شفاف و قابل اعتماد
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-white/40">
          ROOMIO · SUPER ADMIN
        </div>
      </aside>
    </main>
  );
}