"use client";

import { useEffect, useState, useCallback } from "react";

const KEY = "threejs-academy-progress-v1";

export interface ProgressState {
  /** lesson ids marked as read: "module-1/lesson-2" */
  lessons: string[];
  /** checklist item ids marked done */
  checklist: string[];
  /** quiz results: qid -> wasCorrect */
  quiz: Record<string, boolean>;
  /** exercise ids marked solved */
  exercises: string[];
}

const empty: ProgressState = {
  lessons: [],
  checklist: [],
  quiz: {},
  exercises: [],
};

function read(): ProgressState {
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

function write(state: ProgressState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("ta-progress", { detail: state }));
  } catch {
    /* ignore */
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(empty);

  useEffect(() => {
    setState(read());
    const onUpdate = (e: Event) => setState((e as CustomEvent).detail);
    window.addEventListener("ta-progress", onUpdate);
    return () => window.removeEventListener("ta-progress", onUpdate);
  }, []);

  const toggle = useCallback(
    (bucket: "lessons" | "checklist" | "exercises", id: string) => {
      const s = read();
      const arr = s[bucket];
      const next = arr.includes(id)
        ? arr.filter((x) => x !== id)
        : [...arr, id];
      write({ ...s, [bucket]: next });
    },
    []
  );

  const recordQuiz = useCallback((id: string, correct: boolean) => {
    const s = read();
    write({ ...s, quiz: { ...s.quiz, [id]: correct } });
  }, []);

  const reset = useCallback(() => write(empty), []);

  return { progress: state, toggle, recordQuiz, reset };
}

export function has(state: ProgressState, bucket: "lessons" | "checklist" | "exercises", id: string) {
  return state[bucket].includes(id);
}
