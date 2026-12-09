import type { Metadata } from "next";
import { ExercisesView } from "@/components/exercises-view";

export const metadata: Metadata = {
  title: "تمرین‌های گام‌به‌گام Three.js",
  description:
    "هزاران تمرین گام‌به‌گام Three.js با کد شروع، راه‌حل کامل و نکات — فیلتر بر اساس موضوع و سطح.",
};

export default function ExercisesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">تمرین‌های گام‌به‌گام</h1>
      <p className="text-muted-foreground mt-3 leading-8">
        هزاران تمرین عملی — هر تمرین با شرح دقیق، گام‌های مرحله‌به‌مرحله، کد
        شروع، راه‌حل کامل و نکات. تمرینی را که حل کردی تیک بزن.
      </p>
      <ExercisesView />
    </div>
  );
}
