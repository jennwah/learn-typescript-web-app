"use client";

import Link from "next/link";
import { useProgress } from "../hooks/useProgress";
import { modules } from "../data/modules";
import { MODULE_COLORS } from "../lib/constants";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

export default function LessonsPage() {
  const { progress } = useProgress();

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">All Lessons</h1>
        <p className="text-zinc-500 mt-1">
          25 lessons across 5 modules to master TypeScript
        </p>
      </div>

      {modules.map((mod, i) => {
        const color = MODULE_COLORS[i % MODULE_COLORS.length];
        const modCompleted = mod.lessonIds.filter((id) =>
          progress.completedLessons.includes(id)
        ).length;

        return (
          <div key={mod.id}>
            <Link
              href={`/lessons/${mod.id}`}
              className="flex items-center gap-3 mb-4 group"
            >
              <div
                className={`w-10 h-10 rounded-lg ${color.light} flex items-center justify-center text-xl`}
              >
                {mod.emoji}
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold group-hover:text-blue-500 transition-colors">
                  Module {mod.id}: {mod.title}
                </h2>
                <p className="text-sm text-zinc-500">
                  {modCompleted}/{mod.lessonIds.length} lessons completed
                </p>
              </div>
              {modCompleted === mod.lessonIds.length && (
                <Badge variant="success">Complete</Badge>
              )}
            </Link>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ml-[52px]">
              {mod.lessonIds.map((lessonId, j) => {
                const isCompleted =
                  progress.completedLessons.includes(lessonId);
                const lessonNum = j + 1;
                const isBoss = j === mod.lessonIds.length - 1;

                return (
                  <Link
                    key={lessonId}
                    href={`/lessons/${mod.id}/${lessonId}`}
                  >
                    <Card hover className="relative">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            isCompleted
                              ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600"
                              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                          }`}
                        >
                          {isCompleted ? "✓" : lessonNum}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            Lesson {parseInt(mod.id) * 5 - 5 + lessonNum}
                          </p>
                        </div>
                        {isBoss && (
                          <span className="text-sm" title="Boss Challenge">
                            {"👾"}
                          </span>
                        )}
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
