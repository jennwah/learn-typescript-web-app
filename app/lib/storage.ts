import { STORAGE_KEY } from "./constants";

export interface ProgressData {
  completedLessons: string[];
  xp: number;
  achievements: string[];
  streak: number;
  lastActiveDate: string;
  exerciseCompleted: Record<string, boolean>;
  quizScores: Record<string, number>;
  bossCompleted: string[];
}

const defaultProgress: ProgressData = {
  completedLessons: [],
  xp: 0,
  achievements: [],
  streak: 0,
  lastActiveDate: "",
  exerciseCompleted: {},
  quizScores: {},
  bossCompleted: [],
};

export function loadProgress(): ProgressData {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(data: ProgressData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable
  }
}
