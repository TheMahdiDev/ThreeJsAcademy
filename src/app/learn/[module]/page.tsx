import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getModule, lessonModules } from "@/data/lessons";
import { LessonReader } from "@/components/lesson-reader";

export const instant = false;

export function generateStaticParams() {
  return lessonModules.map((m) => ({ module: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module: moduleId } = await params;
  const mod = getModule(moduleId);
  return {
    title: mod ? mod.title : "ماژول یافت نشد",
    description: mod?.description,
  };
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: moduleId } = await params;
  const mod = getModule(moduleId);
  if (!mod) notFound();

  const index = lessonModules.findIndex((m) => m.id === mod.id);
  const prev = lessonModules[index - 1];
  const next = lessonModules[index + 1];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-sm text-muted-foreground flex items-center gap-1 mb-6 flex-wrap">
        <Link href="/learn" className="hover:text-foreground">
          آموزش کامل
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{mod.title}</span>
      </nav>

      <div className="flex items-start gap-4">
        <span className="text-5xl">{mod.icon}</span>
        <div>
          <h1 className="text-3xl font-extrabold">{mod.title}</h1>
          <p className="text-muted-foreground mt-2 leading-8">
            {mod.description}
          </p>
          <div className="flex gap-2 mt-3">
            <span className="rounded-md bg-secondary px-3 py-1 text-xs">
              سطح: {mod.level}
            </span>
            <span className="rounded-md bg-secondary px-3 py-1 text-xs">
              {mod.lessons.length} درس
            </span>
            <span className="rounded-md bg-secondary px-3 py-1 text-xs">
              {mod.lessons.reduce((s, l) => s + l.minutes, 0)} دقیقه
            </span>
          </div>
        </div>
      </div>

      <LessonReader moduleId={mod.id} lessons={mod.lessons} />

      <div className="flex justify-between gap-4 mt-12">
        {prev ? (
          <Link
            href={`/learn/${prev.id}`}
            className="text-sm text-primary hover:underline"
          >
            → ماژول قبلی: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/learn/${next.id}`}
            className="text-sm text-primary hover:underline"
          >
            ماژول بعدی: {next.title} ←
          </Link>
        )}
      </div>
    </div>
  );
}
