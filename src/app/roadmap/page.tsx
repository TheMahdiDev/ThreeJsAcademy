import type { Metadata } from "next";
import { RoadmapView } from "@/components/roadmap-view";

export const metadata: Metadata = {
  title: "نقشه راه Three.js",
  description:
    "نقشه راه کامل یادگیری Three.js به سبک roadmap.sh — از پیش‌نیازها تا شیدرها، فیزیک و React Three Fiber.",
};

export default function RoadmapPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold">نقشه راه Three.js</h1>
        <p className="text-muted-foreground mt-3 leading-8">
          مسیر یادگیری از صفر تا حرفه‌ای — ساختار برگرفته از سبک{" "}
          <span className="text-primary font-medium">roadmap.sh</span> و مستندات
          رسمی three.js. روی هر نود کلیک کن تا توضیح و لینک درس مرتبط را ببینی؛
          با پیشرفت در دوره، نودها را در{" "}
          <a href="/checklist" className="text-primary underline">
            چک‌لیست
          </a>{" "}
          تیک بزن.
        </p>
      </div>
      <RoadmapView />
    </div>
  );
}
