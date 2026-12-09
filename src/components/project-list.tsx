"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ExternalLink, Clock } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 mt-8">
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className="group">
          <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="text-4xl">{p.emoji}</span>
                <div className="flex gap-2">
                  <Badge variant="purple">{p.level}</Badge>
                  <Badge variant="secondary">
                    <Clock className="size-3" />
                    {p.hours}
                  </Badge>
                </div>
              </div>
              <CardTitle className="mt-2">{p.title}</CardTitle>
              <CardDescription className="leading-6">
                {p.summary}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-lg p-3">
                <Star className="size-4 text-warning shrink-0" />
                <span className="font-mono text-xs" dir="ltr">
                  {p.inspiration.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({p.inspiration.stars})
                </span>
                <ExternalLink className="size-3.5 mr-auto" />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {p.skills.map((s) => (
                  <Badge key={s} variant="outline" className="text-[11px]">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
