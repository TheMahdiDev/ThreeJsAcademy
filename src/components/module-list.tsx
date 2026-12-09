"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, Clock, BookOpen } from "lucide-react";
import type { LessonModule } from "@/data/lessons";
import { useProgress } from "@/lib/progress";

export function ModuleList({ modules }: { modules: LessonModule[] }) {
  const { progress } = useProgress();

  return (
    <div className="grid gap-4 md:grid-cols-2 mt-8">
      {modules.map((m, i) => {
        const done = m.lessons.filter((l) =>
          progress.lessons.includes(`${m.id}/${l.id}`)
        ).length;
        const pct = Math.round((done / m.lessons.length) * 100);
        return (
          <Link key={m.id} href={`/learn/${m.id}`} className="group">
            <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{m.icon}</span>
                  <Badge variant={pct === 100 ? "success" : "secondary"}>
                    {pct === 100 ? "تکمیل شد" : `${done}/${m.lessons.length} درس`}
                  </Badge>
                </div>
                <CardTitle className="mt-2 flex items-center gap-2">
                  <span className="text-muted-foreground text-sm font-mono">
                    {String(i).padStart(2, "0")}
                  </span>
                  {m.title}
                </CardTitle>
                <CardDescription className="leading-6">
                  {m.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" />
                    {m.lessons.reduce((s, l) => s + l.minutes, 0)} دقیقه
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="size-3.5" />
                    {m.lessons.length} درس
                  </span>
                </div>
                <Progress value={pct} />
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
