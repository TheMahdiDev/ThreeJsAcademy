"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProgress } from "@/lib/progress";
import { Check, X, Shuffle, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

interface Quiz {
  id: number;
  topic: string;
  difficulty: number;
  question: string;
  code: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface QuizData {
  total: number;
  byTopic: Record<string, number>;
  questions: Quiz[];
}

const DIFF_LABEL = ["", "آسان", "متوسط", "دشوار"];

export function QuizView() {
  const [data, setData] = useState<QuizData | null>(null);
  const [topic, setTopic] = useState("all");
  const [diff, setDiff] = useState("all");
  const [page, setPage] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const { progress, recordQuiz } = useProgress();

  useEffect(() => {
    fetch("/data/quizzes.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.questions.filter(
      (q) =>
        (topic === "all" || q.topic === topic) &&
        (diff === "all" || String(q.difficulty) === diff)
    );
  }, [data, topic, diff]);

  const current = filtered[page];
  const myAnswer = current ? picked[current.id] : undefined;
  const revealed = myAnswer !== undefined;

  const stats = useMemo(() => {
    const answered = Object.keys(progress.quiz).length;
    const correct = Object.values(progress.quiz).filter(Boolean).length;
    return {
      answered,
      correct,
      pct: answered ? Math.round((correct / answered) * 100) : 0,
    };
  }, [progress]);

  const pick = useCallback(
    (idx: number) => {
      if (!current || revealed) return;
      setPicked((p) => ({ ...p, [current.id]: idx }));
      recordQuiz(String(current.id), idx === current.answer);
    },
    [current, revealed, recordQuiz]
  );

  if (!data) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-muted-foreground">
        <Loader2 className="size-5 animate-spin" />
        در حال بارگذاری ۱۰۰۰ سؤال…
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="py-3 text-center">
            <div className="text-2xl font-extrabold">{stats.answered}</div>
            <div className="text-xs text-muted-foreground">پاسخ‌داده</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 text-center">
            <div className="text-2xl font-extrabold text-success">
              {stats.pct}%
            </div>
            <div className="text-xs text-muted-foreground">دقت کل</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="py-3 text-center">
            <div className="text-2xl font-extrabold text-primary">
              {filtered.length}
            </div>
            <div className="text-xs text-muted-foreground">
              سؤال در فیلتر فعلی
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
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
          <SelectTrigger className="w-40">
            <SelectValue placeholder="سطح" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">همه سطوح</SelectItem>
            <SelectItem value="1">آسان</SelectItem>
            <SelectItem value="2">متوسط</SelectItem>
            <SelectItem value="3">دشوار</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setPage(randInt(0, filtered.length - 1))}
        >
          <Shuffle className="size-3.5" />
          سؤال تصادفی
        </Button>

        <span className="text-sm text-muted-foreground mr-auto">
          سؤال {page + 1} از {filtered.length}
        </span>
      </div>

      {current ? (
        <Card>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="purple">{current.topic}</Badge>
              <Badge
                variant={
                  current.difficulty === 3
                    ? "destructive"
                    : current.difficulty === 2
                      ? "warning"
                      : "success"
                }
              >
                {DIFF_LABEL[current.difficulty]}
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">
                #{current.id}
              </span>
            </div>

            <p className="text-lg font-semibold leading-9">{current.question}</p>

            {current.code && (
              <CodeBlock code={current.code} title="کد سؤال" />
            )}

            <div className="grid gap-2">
              {current.options.map((opt, idx) => {
                const isMine = myAnswer === idx;
                const isCorrect = idx === current.answer;
                let cls =
                  "border-border hover:border-primary/60 hover:bg-accent/50";
                if (revealed && isCorrect)
                  cls = "border-success/60 bg-success/10";
                else if (revealed && isMine && !isCorrect)
                  cls = "border-destructive/60 bg-destructive/10";
                else if (revealed) cls = "border-border opacity-60";

                return (
                  <button
                    key={idx}
                    disabled={revealed}
                    onClick={() => pick(idx)}
                    className={`flex items-start gap-3 rounded-lg border p-3 text-right transition-all cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span
                      className={`size-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${
                        revealed && isCorrect
                          ? "border-success text-success bg-success/20"
                          : revealed && isMine
                            ? "border-destructive text-destructive bg-destructive/20"
                            : "border-border text-muted-foreground"
                      }`}
                    >
                      {revealed && isCorrect ? (
                        <Check className="size-3.5" />
                      ) : revealed && isMine ? (
                        <X className="size-3.5" />
                      ) : (
                        ["الف", "ب", "ج", "د"][idx]
                      )}
                    </span>
                    <span
                      dir={isCode(opt) ? "ltr" : "rtl"}
                      className={`text-sm leading-7 flex-1 ${isCode(opt) ? "code-font" : ""}`}
                    >
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {revealed && (
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant={myAnswer === current.answer ? "success" : "destructive"}
                  >
                    {myAnswer === current.answer ? "درست جواب دادی!" : "نادرست"}
                  </Badge>
                </div>
                <p className="text-sm leading-7">{current.explanation}</p>
              </div>
            )}

            <div className="flex justify-between pt-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
              >
                <ChevronRight className="size-4" />
                قبلی
              </Button>
              <Button
                size="sm"
                disabled={page >= filtered.length - 1}
                onClick={() => setPage((p) => Math.min(filtered.length - 1, p + 1))}
              >
                بعدی
                <ChevronLeft className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            سؤالی با این فیلترها پیدا نشد.
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function isCode(s: string) {
  return /^[\(\"\[#\-\d]/.test(s) || s.includes(":");
}

function randInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1));
}
