"use client";

import type { Project } from "@/data/projects";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, ExternalLink, Clock } from "lucide-react";

export function ProjectReader({ project }: { project: Project }) {
  return (
    <div className="mt-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Star className="size-5 text-warning" />
            الهام از پروژه واقعی گیتهاب
          </CardTitle>
        </CardHeader>
        <CardContent>
          <a
            href={project.inspiration.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-2 border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
          >
            <div>
              <div className="font-mono text-sm" dir="ltr">
                {project.inspiration.name}
              </div>
              <p className="text-sm text-muted-foreground mt-1 leading-6">
                {project.inspiration.note}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Badge variant="warning">{project.inspiration.stars}</Badge>
              <ExternalLink className="size-4 text-muted-foreground" />
            </div>
          </a>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <Badge variant="secondary">
              <Clock className="size-3" />
              زمان تقریبی: {project.hours}
            </Badge>
            {project.skills.map((s) => (
              <Badge key={s} variant="outline">
                {s}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-8">
        {project.steps.map((step, i) => (
          <section key={i} className="border-t border-border pt-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="size-8 rounded-full bg-primary/15 border border-primary/40 text-primary text-sm font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <h2 className="text-xl font-bold">{step.title}</h2>
            </div>
            <p className="text-foreground/90 leading-8">{step.body}</p>
            {step.code && <CodeBlock code={step.code} title={`گام ${i + 1}`} />}
          </section>
        ))}
      </div>
    </div>
  );
}
