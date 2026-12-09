import type { Metadata } from "next";
import { ModuleList } from "@/components/module-list";
import { lessonModules, totalLessons, totalMinutes } from "@/data/lessons";

export const metadata: Metadata = {
  title: "آموزش کامل Three.js",
  description:
    "دوره کامل و گام‌به‌گام Three.js به فارسی — از نصب تا شیدرها، فیزیک و React Three Fiber با ده‌ها نمونه کد.",
};

export default function LearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">دوره کامل Three.js</h1>
      <p className="text-muted-foreground mt-3 leading-8 max-w-3xl">
        {lessonModules.length} ماژول و {totalLessons} درس ساختاریافته — هر درس
        با توضیح مفهومی، نمونه کد کامل و نکته حرفه‌ای. درس‌ها را که خواندی، تیک
        «خواندم» را بزن تا پیشرفتت ذخیره شود.
      </p>
      <div className="flex gap-3 mt-4 text-sm">
        <span className="rounded-md bg-secondary px-3 py-1.5">
          حدود {Math.round(totalMinutes / 60)} ساعت مطالعه
        </span>
        <span className="rounded-md bg-secondary px-3 py-1.5">
          سطح: مبتدی → پیشرفته
        </span>
      </div>
      <ModuleList modules={lessonModules} />
    </div>
  );
}
