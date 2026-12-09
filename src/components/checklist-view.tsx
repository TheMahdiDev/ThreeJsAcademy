"use client";

import { useMemo, useState } from "react";
import { checklistGroups } from "@/data/checklist";
import { useProgress, has } from "@/lib/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Zap, RotateCcw } from "lucide-react";

function ProgressRing({ pct, size = 120 }: { pct: number; size?: number }) {
  const r = (size - 14) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="shrink-0">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="var(--secondary)"
        strokeWidth="10"
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="var(--primary)"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * pct) / 100}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--foreground)"
        fontSize="22"
        fontWeight="800"
      >
        {pct}%
      </text>
    </svg>
  );
}

const LEVELS = [
  { at: 0, name: "نوآموز" },
  { at: 100, name: "کاوشگر" },
  { at: 250, name: "سازنده" },
  { at: 450, name: "حرفه‌ای" },
  { at: 700, name: "استاد سه‌بعدی" },
];

export function ChecklistView() {
  const { progress, toggle, reset } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => {
    const allItems = checklistGroups.flatMap((g) => g.items);
    const doneItems = allItems.filter((i) => has(progress, "checklist", i.id));
    const xp = doneItems.reduce((s, i) => s + (i.reward || 10), 0);
    const level = [...LEVELS].reverse().find((l) => xp >= l.at)!;
    return {
      total: allItems.length,
      done: doneItems.length,
      xp,
      level: level.name,
      nextLevel: LEVELS[LEVELS.indexOf(level) + 1],
      pct: Math.round((doneItems.length / allItems.length) * 100),
    };
  }, [progress]);

  return (
    <div className="mt-8 space-y-6">
      <Card className="glow border-primary/30">
        <CardContent className="flex flex-col sm:flex-row items-center gap-6 py-2">
          <ProgressRing pct={stats.pct} />
          <div className="flex-1 w-full">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Badge variant="purple" className="text-sm px-3 py-1">
                سطح: {stats.level}
              </Badge>
              <Badge variant="warning" className="text-sm px-3 py-1">
                <Zap className="size-3.5" />
                {stats.xp} XP
              </Badge>
              <span className="text-sm text-muted-foreground">
                {stats.done} از {stats.total} آیتم تکمیل شده
              </span>
              {confirmReset ? (
                <span className="flex items-center gap-2 text-xs">
                  مطمئنی؟
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      reset();
                      setConfirmReset(false);
                    }}
                  >
                    حذف همه پیشرفت
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmReset(false)}
                  >
                    انصراف
                  </Button>
                </span>
              ) : (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw className="size-3.5" />
                  ریست
                </Button>
              )}
            </div>
            <Progress value={stats.pct} className="h-3" />
            {stats.nextLevel && (
              <p className="text-xs text-muted-foreground mt-2">
                {stats.nextLevel.at - stats.xp} XP تا سطح «{stats.nextLevel.name}»
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {checklistGroups.map((group) => {
        const done = group.items.filter((i) =>
          has(progress, "checklist", i.id)
        ).length;
        const pct = Math.round((done / group.items.length) * 100);
        return (
          <Card key={group.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{group.icon}</span>
                  {group.title}
                </CardTitle>
                <Badge variant={pct === 100 ? "success" : "secondary"}>
                  {done}/{group.items.length}
                </Badge>
              </div>
              <Progress value={pct} className="mt-3" />
            </CardHeader>
            <CardContent>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const checked = has(progress, "checklist", item.id);
                  return (
                    <li
                      key={item.id}
                      className={`flex items-start gap-3 rounded-lg p-2.5 transition-colors ${
                        checked ? "bg-success/5" : "hover:bg-accent/50"
                      }`}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => toggle("checklist", item.id)}
                        className="mt-0.5"
                      />
                      <span
                        className={`text-sm leading-7 flex-1 ${
                          checked
                            ? "text-muted-foreground line-through"
                            : "text-foreground"
                        }`}
                      >
                        {item.text}
                      </span>
                      <span className="flex items-center gap-2 shrink-0">
                        {item.link && (
                          <a
                            href={item.link}
                            className="text-xs text-primary hover:underline"
                          >
                            برو
                          </a>
                        )}
                        <Badge variant="outline" className="text-[10px]">
                          <Zap className="size-2.5" />
                          {item.reward}
                        </Badge>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
