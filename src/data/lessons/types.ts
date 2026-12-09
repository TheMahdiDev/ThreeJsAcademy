export interface LessonSection {
  heading?: string;
  paragraphs?: string[];
  code?: { title?: string; code: string };
  list?: string[];
  tip?: string;
  warn?: string;
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  sections: LessonSection[];
}

export interface LessonModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: string;
  lessons: Lesson[];
}
