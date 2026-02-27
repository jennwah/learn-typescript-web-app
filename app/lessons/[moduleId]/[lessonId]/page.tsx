"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useProgress } from "../../../hooks/useProgress";
import { getLessonById, lessons } from "../../../data/lessons";
import { modules } from "../../../data/modules";
import ConceptExplainer from "../../../components/lesson/ConceptExplainer";
import CodePlayground from "../../../components/lesson/CodePlayground";
import Quiz from "../../../components/lesson/Quiz";
import TypeChallenge from "../../../components/lesson/TypeChallenge";
import BossChallenge from "../../../components/lesson/BossChallenge";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import ConfettiEffect from "../../../components/ui/ConfettiEffect";

type Tab = "learn" | "practice" | "quiz" | "type-challenge" | "boss";

export default function LessonPage({
  params,
}: {
  params: Promise<{ moduleId: string; lessonId: string }>;
}) {
  const { moduleId, lessonId } = use(params);
  const {
    progress,
    completeLesson,
    completeExercise,
    recordQuizScore,
    completeBossChallenge,
    unlockAchievement,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<Tab>("learn");
  const [lessonDone, setLessonDone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const lesson = getLessonById(lessonId);
  const mod = modules.find((m) => m.id === moduleId);

  const isCompleted = progress.completedLessons.includes(lessonId);

  // Find next lesson
  const allLessonIds = modules.flatMap((m) => m.lessonIds);
  const currentIndex = allLessonIds.indexOf(lessonId);
  const nextLessonId =
    currentIndex < allLessonIds.length - 1
      ? allLessonIds[currentIndex + 1]
      : null;
  const nextLessonModule = nextLessonId
    ? modules.find((m) => m.lessonIds.includes(nextLessonId))
    : null;
  const prevLessonId = currentIndex > 0 ? allLessonIds[currentIndex - 1] : null;
  const prevLessonModule = prevLessonId
    ? modules.find((m) => m.lessonIds.includes(prevLessonId))
    : null;

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      completeLesson(lessonId);
      setShowConfetti(true);
      setLessonDone(true);

      // Check achievements
      if (progress.completedLessons.length === 0) {
        unlockAchievement("first-steps");
      }
      if (mod) {
        const modLessons = mod.lessonIds;
        const willComplete = modLessons.every(
          (id) => id === lessonId || progress.completedLessons.includes(id)
        );
        if (willComplete) {
          unlockAchievement(`module-${mod.id}-complete`);
        }
      }
      const allDone = allLessonIds.every(
        (id) => id === lessonId || progress.completedLessons.includes(id)
      );
      if (allDone) {
        unlockAchievement("all-lessons");
      }

      // XP achievements
      const newXP = progress.xp + 100;
      if (newXP >= 1000 && progress.xp < 1000) unlockAchievement("xp-1000");
      if (newXP >= 5000 && progress.xp < 5000) unlockAchievement("xp-5000");
    }
  };

  const handleExerciseComplete = (exerciseId: string) => {
    completeExercise(exerciseId);
    const exerciseDoneCount =
      Object.keys(progress.exerciseCompleted).length + 1;
    if (exerciseDoneCount >= 10) unlockAchievement("ten-exercises");
  };

  const handleQuizComplete = (quizId: string, correct: number) => {
    recordQuizScore(quizId, correct);
    if (lesson && correct === lesson.quiz.length) {
      unlockAchievement("perfect-quiz");
    }
  };

  const handleBossComplete = (modId: string) => {
    completeBossChallenge(modId);
    if (progress.bossCompleted.length === 0) unlockAchievement("boss-slayer");
    if (progress.bossCompleted.length === 4) unlockAchievement("all-bosses");
  };

  if (!lesson || !mod) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-xl font-bold">Lesson not found</h1>
        <Link href="/lessons" className="text-blue-500 hover:underline mt-2 inline-block">
          Back to lessons
        </Link>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "learn", label: "Learn", icon: "📖" },
    { id: "practice", label: "Practice", icon: "💻" },
    { id: "quiz", label: "Quiz", icon: "❓" },
    ...(lesson.typeChallenge
      ? [{ id: "type-challenge" as Tab, label: "Type Challenge", icon: "🧩" }]
      : []),
    ...(lesson.bossChallenge
      ? [{ id: "boss" as Tab, label: "Boss", icon: "👾" }]
      : []),
  ];

  const lessonNumber = currentIndex + 1;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <ConfettiEffect active={showConfetti} />

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/lessons" className="hover:text-zinc-700 dark:hover:text-zinc-300">
          Lessons
        </Link>
        <span>/</span>
        <Link
          href={`/lessons/${moduleId}`}
          className="hover:text-zinc-700 dark:hover:text-zinc-300"
        >
          Module {moduleId}
        </Link>
        <span>/</span>
        <span className="text-zinc-700 dark:text-zinc-300">
          Lesson {lessonNumber}
        </span>
      </div>

      {/* Title */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{mod.emoji}</span>
            <h1 className="text-xl font-bold">{lesson.title}</h1>
          </div>
          <p className="text-zinc-500 text-sm">{lesson.description}</p>
        </div>
        <div className="flex items-center gap-2">
          {isCompleted && <Badge variant="success">Completed</Badge>}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-zinc-200 dark:border-zinc-800 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[400px]">
        {activeTab === "learn" && (
          <div className="space-y-6">
            <ConceptExplainer steps={lesson.explainer} />
            {!isCompleted && (
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <Button onClick={handleCompleteLesson} size="lg">
                  Mark as Complete (+100 XP)
                </Button>
              </div>
            )}
          </div>
        )}

        {activeTab === "practice" && (
          <CodePlayground
            exercise={lesson.exercise}
            onComplete={handleExerciseComplete}
          />
        )}

        {activeTab === "quiz" && (
          <Quiz
            questions={lesson.quiz}
            quizId={`quiz-${lesson.id}`}
            onComplete={handleQuizComplete}
          />
        )}

        {activeTab === "type-challenge" && lesson.typeChallenge && (
          <TypeChallenge
            challenge={lesson.typeChallenge}
            onComplete={handleExerciseComplete}
          />
        )}

        {activeTab === "boss" && lesson.bossChallenge && (
          <BossChallenge
            challenge={lesson.bossChallenge}
            onComplete={handleBossComplete}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
        {prevLessonId && prevLessonModule ? (
          <Link
            href={`/lessons/${prevLessonModule.id}/${prevLessonId}`}
            className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            {"←"} Previous Lesson
          </Link>
        ) : (
          <div />
        )}
        {nextLessonId && nextLessonModule ? (
          <Link
            href={`/lessons/${nextLessonModule.id}/${nextLessonId}`}
            className="text-sm text-blue-500 hover:text-blue-600 font-medium"
          >
            Next Lesson {"→"}
          </Link>
        ) : (
          <Link
            href="/achievements"
            className="text-sm text-blue-500 hover:text-blue-600 font-medium"
          >
            View Achievements {"→"}
          </Link>
        )}
      </div>
    </div>
  );
}
