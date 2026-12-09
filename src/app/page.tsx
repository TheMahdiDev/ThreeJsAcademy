"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/lib/progress";
import { lessonModules, totalLessons } from "@/data/lessons";
import { projects } from "@/data/projects";
import { checklistGroups } from "@/data/checklist";
import { roadmapStages } from "@/data/roadmap";
import {
  Map,
  BookOpen,
  Rocket,
  ClipboardCheck,
  ListChecks,
  Dumbbell,
  Boxes,
  ChevronLeft,
  Sparkles,
} from "lucide-react";

const sections = [
  {
    href: "/roadmap",
    icon: Map,
    title: "نقشه راه",
    desc: "مسیر کامل یادگیری به سبک roadmap.sh — ۱۰ مرحله از پیش‌نیازها تا WebGPU",
    color: "text-violet-300",
  },
  {
    href: "/learn",
    icon: BookOpen,
    title: "آموزش کامل",
    desc: "دوره ساخت‌یافته فارسی — هر درس با توضیح مفهومی و کد کامل",
    color: "text-blue-300",
  },
  {
    href: "/projects",
    icon: Rocket,
    title: "پروژه‌های گیتهاب",
    desc: "۸ پروژه خفن از awesome-threejs با آموزش گام‌به‌گام ساخت",
    color: "text-cyan-300",
  },
  {
    href: "/checklist",
    icon: ClipboardCheck,
    title: "چک‌لیست پیشرفت",
    desc: "آیتم‌ها را تیک بزن، XP بگیر و سطحت را بالا ببر",
    color: "text-pink-300",
  },
  {
    href: "/quiz",
    icon: ListChecks,
    title: "۱۰۰۰ تست چهارگزینه‌ای",
    desc: "«خروجی کد زیر چیست؟» با جواب‌های محاسبه‌شده توسط خود three.js",
    color: "text-amber-300",
  },
  {
    href: "/exercises",
    icon: Dumbbell,
    title: "تمرین‌های گام‌به‌گام",
    desc: "هزاران تمرین عملی با کد شروع، راه‌حل و نکات",
    color: "text-green-300",
  },
];

export default function Home() {
  const { progress } = useProgress();

  const stats = useMemo(() => {
    const checklistTotal = checklistGroups.reduce((s, g) => s + g.items.length, 0);
    const checklistDone = progress.checklist.length;
    const quizAnswered = Object.keys(progress.quiz).length;
    const quizCorrect = Object.values(progress.quiz).filter(Boolean).length;
    return {
      checklistTotal,
      checklistDone,
      checklistPct: checklistTotal
        ? Math.round((checklistDone / checklistTotal) * 100)
        : 0,
      quizAnswered,
      quizPct: quizAnswered ? Math.round((quizCorrect / quizAnswered) * 100) : 0,
      lessonsDone: progress.lessons.length,
      exercisesSolved: progress.exercises.length,
    };
  }, [progress]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 70% 20%, rgba(139,92,246,0.35), transparent), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(59,130,246,0.2), transparent)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <Badge variant="purple" className="mb-4">
            <Sparkles className="size-3.5" />
            جامع‌ترین مرجع فارسی Three.js
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Three.js را{" "}
            <span className="text-primary">خیلی کامل</span> یاد بگیر
          </h1>
          <p className="text-muted-foreground mt-5 max-w-2xl mx-auto leading-8 text-lg">
            نقشه راه، دوره گام‌به‌گام، پروژه‌های خفن گیتهاب، چک‌لیست پیشرفت،
            ۱۰۰۰ تست چهارگزینه‌ای و هزاران تمرین — همه در یک مسیر منسجم.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Button asChild size="lg">
              <Link href="/roadmap">
                شروع از نقشه راه
                <ChevronLeft className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/learn">
                <BookOpen className="size-4" />
                رفتن سراغ درس‌ها
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
            {[
              { n: roadmapStages.length, l: "مرحله نقشه راه" },
              { n: totalLessons, l: "درس کامل فارسی" },
              { n: "۱۰۰۰", l: "تست چهارگزینه‌ای" },
              { n: projects.length, l: "پروژه گیتهابی" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-xl border border-border bg-card/60 backdrop-blur p-4"
              >
                <div className="text-3xl font-extrabold text-primary">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="group">
              <Card className="h-full transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.12)]">
                <CardHeader>
                  <span
                    className={`size-11 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-2`}
                  >
                    <s.icon className={`size-5 ${s.color}`} />
                  </span>
                  <CardTitle>{s.title}</CardTitle>
                  <CardDescription className="leading-6">
                    {s.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-sm text-primary group-hover:underline flex items-center gap-1">
                    برو به بخش
                    <ChevronLeft className="size-3.5" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Personal progress */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <Card className="border-primary/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Boxes className="size-5 text-primary" />
              پیشرفت شخصی تو
            </CardTitle>
            <CardDescription>
              در همین مرورگر ذخیره می‌شود — بدون ثبت‌نام
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ProgressStat
              label="چک‌لیست مسیر"
              value={stats.checklistPct}
              detail={`${stats.checklistDone} از ${stats.checklistTotal} آیتم`}
            />
            <ProgressStat
              label="درس‌های خوانده‌شده"
              value={totalLessons ? Math.round((stats.lessonsDone / totalLessons) * 100) : 0}
              detail={`${stats.lessonsDone} از ${totalLessons} درس`}
            />
            <ProgressStat
              label="تست‌های پاسخ‌داده"
              value={stats.quizAnswered ? Math.round((stats.quizAnswered / 1000) * 100) : 0}
              detail={`${stats.quizAnswered} از ۱۰۰۰ تست • دقت ${stats.quizPct}%`}
            />
            <ProgressStat
              label="تمرین‌های حل‌شده"
              value={stats.exercisesSolved ? Math.min(100, Math.round((stats.exercisesSolved / 100) * 100)) : 0}
              detail={`${stats.exercisesSolved} تمرین حل‌شده`}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function ProgressStat({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-primary font-bold">{value}%</span>
      </div>
      <Progress value={value} />
      <p className="text-xs text-muted-foreground mt-2">{detail}</p>
    </div>
  );
}
