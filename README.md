# آکادمی Three.js — ThreeJsAcademy

جامع‌ترین مرجع فارسی یادگیری [Three.js](https://threejs.org) با رابط کاربری [shadcn/ui](https://ui.shadcn.com) و ساخته‌شده با Next.js (App Router) و Tailwind CSS v4.

## بخش‌های سایت

| بخش | آدرس | توضیح |
| --- | --- | --- |
| نقشه راه | `/roadmap` | مسیر یادگیری برگرفته از ساختار roadmap.sh |
| آموزش گام‌به‌گام | `/learn` | درس‌نامه کامل سه‌بخشی Three.js به فارسی |
| پروژه‌های عملی | `/projects` | آموزش ساخت گام‌به‌گام پروژه‌های منتخب GitHub (awesome-threejs) |
| چک‌لیست پیشرفت | `/checklist` | نمایش پیشرفت یادگیری با ذخیره‌سازی محلی (localStorage) |
| آزمون چهارگزینه‌ای | `/quiz` | ۱٬۰۰۰ سؤال «خروجی این کد چیست؟» با پاسخ محاسبه‌شده توسط خود three.js |
| تمرین‌های گام‌به‌گام | `/exercises` | هزاران تمرین سه‌بخشی با راهنمای گام‌به‌گام و کد حل کامل |

## اجرای محلی

```bash
npm install
npm run dev
```

سپس [http://localhost:3000](http://localhost:3000) را باز کنید.

> **نکته:** فایل‌های داده (`public/data/quizzes.json` و `public/data/exercises.json`) به‌صورت خودکار در زمان اجرا/بیلد تولید می‌شوند و در ریپو نگهداری نمی‌شوند.

## تولید داده‌ها

داده‌های آزمون و تمرین‌ها به‌صورت برنامه‌ای تولید می‌شوند و خروجی **کاملاً بازتولید‌پذیر (deterministic)** است:

```bash
npm run data:generate   # تولید دستی هر دو فایل داده
```

- `scripts/generate-quizzes.mjs` — دقیقاً ۱٬۰۰۰ سؤال چهارگزینه‌ای فارسی؛ پاسخ درست هر سؤال با اجرای واقعی کتابخانه three.js در Node محاسبه می‌شود (هیچ پاسخی حدس زده نمی‌شود). RNG سید‌دار `mulberry32` → خروجی تکرار‌پذیر.
- `scripts/generate-exercises.mjs` — هزاران تمرین گام‌به‌گام در سه بخش با صورت مسئله، فهرست گام‌ها، کد شروع و کد حل کامل.

اسکریپت‌ها با pre-hook های npm اجرا می‌شوند:

| اسکریپت | زمان اجرا |
| --- | --- |
| `predev` | قبل از هر `npm run dev` — تولید داده در صورت نیاز |
| `prebuild` | قبل از هر `npm run build` — تولید داده برای بیلد نهایی |

## ساختار پروژه

```
├── scripts/                  # مولدهای داده (quizzes / exercises)
├── public/data/              # خروجی تولیدی (git-ignore شده)
└── src/
    ├── app/                  # روت‌های App Router (learn, roadmap, projects, quiz, checklist, exercises)
    ├── components/           # کامپوننت‌های سایت + کامپوننت‌های shadcn/ui
    ├── data/                 # درس‌نامه، نقشه راه، چک‌لیست و داده پروژه‌ها (TypeScript)
    └── lib/                  # ابزارها و مدیریت پیشرفت (localStorage)
```

## استقرار روی Vercel

پروژه بدون هیچ متغیر محیطی روی Vercel مستقر می‌شود:

1. ریپو را در [vercel.com/new](https://vercel.com/new) ایمپورت کنید.
2. فریم‌ورک Next.js به‌صورت خودکار شناسایی می‌شود؛ تنظیمات پیش‌فرض کافی است.
3. `npm run build` از طریق `prebuild` ابتدا داده‌ها را تولید و سپس بیلد می‌گیرد.

## فناوری‌ها

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** + **shadcn/ui** (Radix UI)
- **Three.js** + TypeScript
- فونت [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — طراحی کامل RTL فارسی
