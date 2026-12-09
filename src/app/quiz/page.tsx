import type { Metadata } from "next";
import { QuizView } from "@/components/quiz-view";

export const metadata: Metadata = {
  title: "۱۰۰۰ تست چهارگزینه‌ای Three.js",
  description:
    "۱۰۰۰ تست چهارگزینه‌ای «خروجی کد زیر چیست» و مفاهیم Three.js — با جواب درست محاسبه‌شده توسط خود کتابخانه three.js و توضیح کامل.",
};

export default function QuizPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">۱۰۰۰ تست چهارگزینه‌ای</h1>
      <p className="text-muted-foreground mt-3 leading-8">
        تست‌ها در دو سبک: «خروجی کد زیر چیست؟» (با جواب‌هایی که با خود کتابخانه
        three.js محاسبه شده‌اند — نه حدس) و سؤالات مفهومی. فیلتر کن، جواب بده و
        توضیح را ببین؛ نتیجه‌ها ذخیره می‌شوند.
      </p>
      <QuizView />
    </div>
  );
}
