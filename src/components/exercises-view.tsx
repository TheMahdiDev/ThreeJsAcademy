"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { CodeBlock } from "@/components/code-block";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProgress, has } from "@/lib/progress";
import { ChevronLeft, ChevronRight, Loader2, Search, Zap } from "lucide-react";

interface Exercise {
  id: number;
  topic: string;
  difficulty: number;
  title: string;
  description: string;
  steps: string[];
  starterCode: string;
  solutionCode: string;
  hints: string[];
}

interface ExerciseData {
  total: number;
  byTopic: Record<string, number>;
  exercises: Exercise[];
}

const PAGE_SIZE = 15;
const DIFF_LABEL = ["", "آسان", "متوسط", "دشوار"];

export function ExercisesView() {
  const [data, setData] = useState<ExerciseData | null>(null);
  const [topic, setTopic] = useState("all");
  const [diff, setDiff] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<number | null>(null);
  const { progress, toggle } = useProgress();

  useEffect(() => {
    fetch("/data/exercises.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim();
    return data.exercises.filter((e) => {
      if (topic !== "all" && e.topic !== topic) return false;
      if (diff !== "all" && String(e.difficulty) !== diff) return false;
      if (q && !e.title.includes(q) && !e.description.includes(q)) return false;
      return true;
    });
  }, [data, topic, diff, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const solved = useMemo(
    () => Object.keys(progress.exercises).length || progress.exercises.length,
    [progress]
  );

  const toggleSolved = useCallback(
    (id: number) => {
      toggle("exercises", String(id));
    },
    [toggle]
  );

  if (!data) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
        در حال بارگذاری تمرین‌ها…
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <Card className="border-primary/30">
        <CardContent className="py-3 flex items-center justify-between flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">
            مجموعاً <span className="text-primary font-bold">{data.total}</span>{" "}
            تمرین • حل‌شده توسط تو:{" "}
            <span className="text-success font-bold">
              {typeof solved === "number" ? solved : progress.exercises.length}
            </span>
          </span>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="جستجو در عنوان و توضیح…"
            className="pr-9"
          />
        </div>
        <Select
          value={topic}
          onValueChange={(v) => {
            setTopic(v);
            setPage(0);
          }}
        >
          <SelectTrigger className="w-52">
            <SelectValue placeholder="موضوع" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه موضوعات</SelectItem>
            {Object.keys(data.byTopic).map((t) => (
              <SelectItem key={t} value={t}>
                {t} ({data.byTopic[t]})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={diff}
          onValueChange={(v) => {
            setDiff(v);
            setPage(0);
          }}
        >
          <SelectTrigger className="w-36">
            <SelectValue placeholder="سطح" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه سطوح</SelectItem>
            <SelectItem value="1">آسان</SelectItem>
            <SelectItem value="2">متوسط</SelectItem>
            <SelectItem value="3">دشوار</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {pageItems.map((ex) => {
          const open = openId === ex.id;
          const isSolved = progress.exercises.includes(String(ex.id));
          return (
            <Card key={ex.id} className={open ? "border-primary/50" : ""}>
              <CardContent className="py-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    checked={isSolved}
                    onCheckedChange={() => toggleSolved(ex.id)}
                    className="mt-1.5"
                  />
                  <button
                    className="flex-1 text-right cursor-pointer"
                    onClick={() => setOpenId(open ? null : ex.id)}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-bold">{ex.title}</span>
                      <Badge variant="purple">{ex.topic}</Badge>
                      <Badge
                        variant={
                          ex.difficulty === 3
                            ? "destructive"
                            : ex.difficulty === 2
                              ? "warning"
                              : "success"
                        }
                      >
                        {DIFF_LABEL[ex.difficulty]}
                      </Badge>
                      {isSolved && <Badge variant="success">حل شد ✓</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground leading-7">
                      {ex.description}
                    </p>
                  </button>
                </div>

                {open && (
                  <div className="mt-5 border-t border-border pt-5 space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">
                        گام‌های حل
                      </h4>
                      <ol className="space-y-2">
                        {ex.steps.map((s, i) => (
                          <li key={i} className="flex gap-3 text-sm leading-7">
                            <span className="size-6 rounded-full bg-primary/15 border border-primary/40 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {ex.hints.length > 0 && (
                      <div className="rounded-lg border border-warning/30 bg-warning/5 p-3">
                        <h4 className="text-sm font-semibold text-warning mb-1 flex items-center gap-1">
                          <Zap className="size-3.5" />
                          نکات
                        </h4>
                        <ul className="text-sm leading-7 space-y-1">
                          {ex.hints.map((h, i) => (
                            <li key={i}>• {h}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Tabs defaultValue="starter">
                      <TabsList>
                        <TabsTrigger value="starter">کد شروع</TabsTrigger>
                        <TabsTrigger value="solution">راه‌حل کامل</TabsTrigger>
                      </TabsList>
                      <TabsContent value="starter">
                        <CodeBlock code={ex.starterCode} title="starter.js" />
                      </TabsContent>
                      <TabsContent value="solution">
                        <CodeBlock code={ex.solutionCode} title="solution.js" />
                      </TabsContent>
                    </Tabs>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
        >
          <ChevronRight className="size-4" />
          قبلی
        </Button>
        <span className="text-sm text-muted-foreground">
          صفحه {page + 1} از {pageCount} ({filtered.length} تمرین)
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= pageCount - 1}
          onClick={() => setPage((p) => p + 1)}
        >
          بعدی
          <ChevronLeft className="size-4" />
        </Button>
      </div>
    </div>
  );
}
