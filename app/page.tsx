"use client";

import Link from "next/link";
import { useProgress } from "./hooks/useProgress";
import { modules } from "./data/modules";
import { MODULE_COLORS } from "./lib/constants";
import { getLevel, getNextLevel, getLevelProgress } from "./lib/xp";
import Card from "./components/ui/Card";
import ProgressRing from "./components/ui/ProgressRing";

export default function Dashboard() {
  const { progress } = useProgress();
  const level = getLevel(progress.xp);
  const nextLevel = getNextLevel(progress.xp);
  const levelProgress = getLevelProgress(progress.xp);
  const totalLessons = 25;
  const completedCount = progress.completedLessons.length;
  const overallProgress = Math.round((completedCount / totalLessons) * 100);

  // Find the next uncompleted lesson
  const allLessonIds = modules.flatMap((m) => m.lessonIds);
  const nextLessonId = allLessonIds.find(
    (id) => !progress.completedLessons.includes(id)
  );
  const nextLessonModule = nextLessonId
    ? modules.find((m) => m.lessonIds.includes(nextLessonId))
    : null;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Hero */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <ProgressRing progress={overallProgress} size={80} strokeWidth={6}>
          <span className="text-lg font-bold">{overallProgress}%</span>
        </ProgressRing>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Welcome back!</h1>
          <p className="text-zinc-500 mt-1">
            {completedCount === 0
              ? "Start your TypeScript journey today!"
              : `You've completed ${completedCount} of ${totalLessons} lessons`}
          </p>
          <div className="flex items-center gap-4 mt-3">
            <div className="text-sm">
              <span className="text-zinc-400">Level:</span>{" "}
              <span className="font-medium">{level.name}</span>
            </div>
            {nextLevel && (
              <div className="text-sm text-zinc-400">
                {nextLevel.minXP - progress.xp} XP to {nextLevel.name}
              </div>
            )}
          </div>
        </div>
        {nextLessonId && nextLessonModule && (
          <Link
            href={`/lessons/${nextLessonModule.id}/${nextLessonId}`}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            {completedCount === 0 ? "Start Learning" : "Continue"} {"→"}
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <div className="text-2xl font-bold text-blue-600">{progress.xp}</div>
          <div className="text-sm text-zinc-500">Total XP</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-emerald-600">
            {completedCount}
          </div>
          <div className="text-sm text-zinc-500">Lessons Done</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-amber-600">
            {progress.streak}
          </div>
          <div className="text-sm text-zinc-500">Day Streak</div>
        </Card>
        <Card>
          <div className="text-2xl font-bold text-purple-600">
            {progress.achievements.length}
          </div>
          <div className="text-sm text-zinc-500">Achievements</div>
        </Card>
      </div>

      {/* Modules */}
      <div>
        <h2 className="text-lg font-bold mb-4">Modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, i) => {
            const color = MODULE_COLORS[i % MODULE_COLORS.length];
            const modCompleted = mod.lessonIds.filter((id) =>
              progress.completedLessons.includes(id)
            ).length;
            const modTotal = mod.lessonIds.length;
            const modProgress = Math.round((modCompleted / modTotal) * 100);

            return (
              <Link key={mod.id} href={`/lessons/${mod.id}`}>
                <Card hover className="h-full">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{mod.emoji}</span>
                    <ProgressRing progress={modProgress} size={36} strokeWidth={3}>
                      <span className="text-[10px]">{modProgress}%</span>
                    </ProgressRing>
                  </div>
                  <h3 className="font-semibold mb-1">{mod.title}</h3>
                  <p className="text-sm text-zinc-500 mb-3">
                    {mod.description}
                  </p>
                  <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${color.bg} transition-all duration-500`}
                      style={{ width: `${modProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-zinc-400 mt-2">
                    {modCompleted}/{modTotal} lessons
                  </p>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent achievements */}
      {progress.achievements.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Recent Achievements</h2>
            <Link
              href="/achievements"
              className="text-sm text-blue-500 hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {progress.achievements.slice(-5).map((id) => (
              <div
                key={id}
                className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-4 py-2 text-sm font-medium animate-bounce-in"
              >
                {id}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
