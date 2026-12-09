import { modulesPart1 } from "./part1";
import { modulesPart2 } from "./part2";
import { modulesPart3 } from "./part3";
import type { LessonModule } from "./types";

export type { LessonModule, Lesson, LessonSection } from "./types";

export const lessonModules: LessonModule[] = [
  ...modulesPart1,
  ...modulesPart2,
  ...modulesPart3,
];

export function getModule(id: string) {
  return lessonModules.find((m) => m.id === id);
}

export const totalLessons = lessonModules.reduce(
  (sum, m) => sum + m.lessons.length,
  0
);

export const totalMinutes = lessonModules.reduce(
  (sum, m) => sum + m.lessons.reduce((s, l) => s + l.minutes, 0),
  0
);
