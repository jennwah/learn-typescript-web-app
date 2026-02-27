"use client";

import { use } from "react";
import Link from "next/link";
import { useProgress } from "../../hooks/useProgress";
import { modules } from "../../data/modules";
import { getLessonsByModule } from "../../data/lessons";
import { MODULE_COLORS } from "../../lib/constants";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import ProgressRing from "../../components/ui/ProgressRing";

export default function ModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = use(params);
  const { progress } = useProgress();

  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-xl font-bold">Module not found</h1>
      </div>
    );
  }

  const colorIndex = modules.indexOf(mod);
  const color = MODULE_COLORS[colorIndex % MODULE_COLORS.length];
  const lessons = getLessonsByModule(moduleId);
  const completed = mod.lessonIds.filter((id) =>
    progress.completedLessons.includes(id)
  ).length;
  const modProgress = Math.round((completed / mod.lessonIds.length) * 100);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="flex items-start gap-4">
        <div
          className={`w-16 h-16 rounded-xl ${color.light} flex items-center justify-center text-3xl`}
        >
          {mod.emoji}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">
            Module {mod.id}: {mod.title}
          </h1>
          <p className="text-zinc-500 mt-1">{mod.description}</p>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex-1 max-w-xs h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${color.bg} transition-all duration-500`}
                style={{ width: `${modProgress}%` }}
              />
            </div>
            <span className="text-sm text-zinc-500">
              {completed}/{mod.lessonIds.length} complete
            </span>
          </div>
        </div>
        <ProgressRing progress={modProgress} size={56} strokeWidth={4}>
          <span className="text-sm font-bold">{modProgress}%</span>
        </ProgressRing>
      </div>

      <div className="space-y-3">
        {lessons.map((lesson, i) => {
          const isCompleted = progress.completedLessons.includes(lesson.id);
          const isBoss = i === lessons.length - 1;
          const lessonNumber = parseInt(mod.id) * 5 - 5 + i + 1;

          return (
            <Link
              key={lesson.id}
              href={`/lessons/${moduleId}/${lesson.id}`}
            >
              <Card hover className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    isCompleted
                      ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
                      : `${color.light} ${color.text}`
                  }`}
                >
                  {isCompleted ? "✓" : lessonNumber}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium">{lesson.title}</h3>
                  <p className="text-sm text-zinc-500 truncate">
                    {lesson.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isBoss && (
                    <Badge variant="warning">
                      {"👾"} Boss
                    </Badge>
                  )}
                  {isCompleted && <Badge variant="success">Done</Badge>}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
