import type { Metadata } from "next";
import { ChecklistView } from "@/components/checklist-view";

export const metadata: Metadata = {
  title: "چک‌لیست پیشرفت",
  description:
    "چک‌لیست خفن پیشرفت مسیر Three.js — تیک بزن، XP بگیر و پیشرفت مسیرت را ببین. ذخیره خودکار در مرورگر.",
};

export default function ChecklistPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">چک‌لیست پیشرفت مسیر</h1>
      <p className="text-muted-foreground mt-3 leading-8">
        هر آیتم را که تمام کردی تیک بزن؛ پیشرفتت در مرورگر ذخیره می‌شود و XP
        می‌گیری. این چک‌لیست دقیقاً همان مسیر نقشه راه است — از پایه تا پروژه‌های
        حرفه‌ای.
      </p>
      <ChecklistView />
    </div>
  );
}
