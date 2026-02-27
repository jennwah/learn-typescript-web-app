"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { createElement } from "react";
import { type ProgressData, loadProgress, saveProgress } from "../lib/storage";
import {
  XP_PER_LESSON,
  XP_PER_EXERCISE,
  XP_PER_QUIZ_QUESTION,
  XP_PER_BOSS_CHALLENGE,
} from "../lib/constants";

interface XPEvent {
  amount: number;
  id: number;
}

interface ProgressContextType {
  progress: ProgressData;
  addXP: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
  completeExercise: (exerciseId: string) => void;
  recordQuizScore: (quizId: string, correct: number) => void;
  completeBossChallenge: (moduleId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  xpEvents: XPEvent[];
  clearXPEvent: (id: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

let xpEventId = 0;

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>(loadProgress);
  const [xpEvents, setXPEvents] = useState<XPEvent[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveProgress(progress);
  }, [progress, mounted]);

  // Streak tracking
  useEffect(() => {
    if (!mounted) return;
    const today = new Date().toISOString().split("T")[0];
    if (progress.lastActiveDate === today) return;

    setProgress((prev) => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      const newStreak =
        prev.lastActiveDate === yesterdayStr ? prev.streak + 1 : 1;
      return { ...prev, streak: newStreak, lastActiveDate: today };
    });
  }, [mounted, progress.lastActiveDate]);

  const addXP = useCallback((amount: number) => {
    const id = ++xpEventId;
    setXPEvents((prev) => [...prev, { amount, id }]);
    setProgress((prev) => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const clearXPEvent = useCallback((id: number) => {
    setXPEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const completeLesson = useCallback(
    (lessonId: string) => {
      setProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
        };
      });
      addXP(XP_PER_LESSON);
    },
    [addXP]
  );

  const completeExercise = useCallback(
    (exerciseId: string) => {
      setProgress((prev) => {
        if (prev.exerciseCompleted[exerciseId]) return prev;
        return {
          ...prev,
          exerciseCompleted: { ...prev.exerciseCompleted, [exerciseId]: true },
        };
      });
      addXP(XP_PER_EXERCISE);
    },
    [addXP]
  );

  const recordQuizScore = useCallback(
    (quizId: string, correct: number) => {
      setProgress((prev) => {
        const prevScore = prev.quizScores[quizId] ?? 0;
        if (correct <= prevScore) return prev;
        return {
          ...prev,
          quizScores: { ...prev.quizScores, [quizId]: correct },
        };
      });
      addXP(correct * XP_PER_QUIZ_QUESTION);
    },
    [addXP]
  );

  const completeBossChallenge = useCallback(
    (moduleId: string) => {
      setProgress((prev) => {
        if (prev.bossCompleted.includes(moduleId)) return prev;
        return {
          ...prev,
          bossCompleted: [...prev.bossCompleted, moduleId],
        };
      });
      addXP(XP_PER_BOSS_CHALLENGE);
    },
    [addXP]
  );

  const unlockAchievement = useCallback((achievementId: string) => {
    setProgress((prev) => {
      if (prev.achievements.includes(achievementId)) return prev;
      return {
        ...prev,
        achievements: [...prev.achievements, achievementId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh: ProgressData = {
      completedLessons: [],
      xp: 0,
      achievements: [],
      streak: 0,
      lastActiveDate: "",
      exerciseCompleted: {},
      quizScores: {},
      bossCompleted: [],
    };
    setProgress(fresh);
    saveProgress(fresh);
  }, []);

  return createElement(
    ProgressContext.Provider,
    {
      value: {
        progress,
        addXP,
        completeLesson,
        completeExercise,
        recordQuizScore,
        completeBossChallenge,
        unlockAchievement,
        xpEvents,
        clearXPEvent,
        resetProgress,
      },
    },
    children
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
