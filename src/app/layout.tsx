import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "آکادمی Three.js | یادگیری کامل و گام‌به‌گام Three.js به فارسی",
    template: "%s | آکادمی Three.js",
  },
  description:
    "جامع‌ترین مرجع فارسی یادگیری Three.js: نقشه راه، آموزش گام‌به‌گام، آموزش ساخت پروژه‌های خفن گیتهاب، چک‌لیست پیشرفت، ۱۰۰۰ تست چهارگزینه‌ای و هزاران تمرین گام‌به‌گام.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8 mt-16">
          <div className="max-w-6xl mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              آکادمی Three.js — ساخته‌شده برای جامعه فارسی‌زبان توسعه‌دهندگان وب
              سه‌بعدی
            </p>
            <p className="mt-2 text-xs">
              نقشه راه برگرفته از ساختار roadmap.sh و مستندات رسمی three.js •
              پروژه‌ها از لیست awesome-threejs گیتهاب
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
