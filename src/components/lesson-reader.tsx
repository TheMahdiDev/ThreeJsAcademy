"use client";

import type { Lesson } from "@/data/lessons";
import { CodeBlock, InlineCode } from "@/components/code-block";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useProgress, has } from "@/lib/progress";
import { Lightbulb, AlertTriangle } from "lucide-react";

export function LessonReader({
  moduleId,
  lessons,
}: {
  moduleId: string;
  lessons: Lesson[];
}) {
  const { progress, toggle } = useProgress();

  return (
    <div className="mt-10 space-y-12">
      {lessons.map((lesson, li) => {
        const id = `${moduleId}/${lesson.id}`;
        const isDone = has(progress, "lessons", id);
        return (
          <article key={lesson.id} className="border-t border-border pt-8">
            <header className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="text-xs text-muted-foreground font-mono mb-1">
                  درس {li + 1} — {lesson.minutes} دقیقه
                </div>
                <h2 className="text-2xl font-bold">{lesson.title}</h2>
              </div>
              <label className="flex items-center gap-2 cursor-pointer select-none shrink-0">
                <Checkbox
                  checked={isDone}
                  onCheckedChange={() => toggle("lessons", id)}
                />
                <span className={`text-sm ${isDone ? "text-success" : "text-muted-foreground"}`}>
                  {isDone ? "خواندم" : "خواندم؟"}
                </span>
              </label>
            </header>

            <div className="space-y-6">
              {lesson.sections.map((section, si) => (
                <section key={si}>
                  {section.heading && (
                    <h3 className="text-lg font-semibold text-primary mb-3">
                      {section.heading}
                    </h3>
                  )}
                  {section.paragraphs?.map((p, pi) => (
                    <p key={pi} className="text-foreground/90 leading-8 mb-3">
                      {p}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2 my-4">
                      {section.list.map((item, ii) => (
                        <li key={ii} className="flex items-start gap-2 leading-7">
                          <span className="text-primary mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
                          <span className="text-foreground/90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.code && (
                    <CodeBlock
                      code={section.code.code}
                      title={section.code.title}
                    />
                  )}
                  {section.tip && (
                    <div className="flex gap-3 rounded-lg border border-success/30 bg-success/5 p-4 my-4">
                      <Lightbulb className="size-5 text-success shrink-0 mt-0.5" />
                      <p className="text-sm leading-7">{section.tip}</p>
                    </div>
                  )}
                  {section.warn && (
                    <div className="flex gap-3 rounded-lg border border-warning/30 bg-warning/5 p-4 my-4">
                      <AlertTriangle className="size-5 text-warning shrink-0 mt-0.5" />
                      <p className="text-sm leading-7">{section.warn}</p>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
