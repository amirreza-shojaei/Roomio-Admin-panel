import { Providers } from "@/src/providers/authProviders";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Roomio | Super Admin",
    template: "%s | Roomio Super Admin",
  },
  description: "پنل مدیریت مرکزی پلتفرم Roomio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
