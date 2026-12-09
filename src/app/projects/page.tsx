import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "آموزش ساخت پروژه‌های خفن گیتهاب",
  description:
    "آموزش گام‌به‌گام ساخت پروژه‌های معروف Three.js برگرفته از لیست awesome-threejs و ریپوهای پرستاره گیتهاب.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">پروژه‌های خفن — گام به گام بساز</h1>
      <p className="text-muted-foreground mt-3 leading-8 max-w-3xl">
        ۸ پروژه منتخب از{" "}
        <a
          href="https://github.com/AxiomeCG/awesome-threejs"
          target="_blank"
          rel="noreferrer"
          className="text-primary underline"
        >
          لیست awesome-threejs گیتهاب
        </a>{" "}
        و ریپوهای معروف. هر پروژه: الگوی inspiration واقعی، مهارت‌ها، گام‌های
        مرحله‌به‌مرحله با کد کامل.
      </p>
      <ProjectList projects={projects} />
    </div>
  );
}
