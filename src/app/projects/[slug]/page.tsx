import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectReader } from "@/components/project-reader";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project ? `آموزش ساخت ${project.title}` : "پروژه یافت نشد",
    description: project?.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav className="text-sm text-muted-foreground flex items-center gap-1 mb-6 flex-wrap">
        <Link href="/projects" className="hover:text-foreground">
          پروژه‌های گیتهاب
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{project.title}</span>
      </nav>

      <div className="flex items-start gap-4">
        <span className="text-5xl">{project.emoji}</span>
        <div>
          <h1 className="text-3xl font-extrabold">
            آموزش ساخت {project.title}
          </h1>
          <p className="text-muted-foreground mt-2 leading-8">
            {project.summary}
          </p>
        </div>
      </div>

      <ProjectReader project={project} />

      <div className="flex justify-between gap-4 mt-12">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="text-sm text-primary hover:underline"
          >
            → پروژه قبلی: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="text-sm text-primary hover:underline"
          >
            پروژه بعدی: {next.title} ←
          </Link>
        )}
      </div>
    </div>
  );
}
