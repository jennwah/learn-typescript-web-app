"use client";

import Link from "next/link";
import { useProgress } from "../../hooks/useProgress";
import { getLevel, getLevelProgress } from "../../lib/xp";

export default function Header() {
  const { progress } = useProgress();
  const level = getLevel(progress.xp);
  const levelProgress = getLevelProgress(progress.xp);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 h-14 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">TS</span>
          <span className="hidden sm:inline text-blue-600">TypeScript Learner</span>
        </Link>

        <div className="flex items-center gap-4">
          {progress.streak > 0 && (
            <div className="flex items-center gap-1 text-sm font-medium">
              <span>{"🔥"}</span>
              <span>{progress.streak}</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-zinc-500">{level.name}</div>
              <div className="text-sm font-bold">{progress.xp} XP</div>
            </div>
            <div className="w-24 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500 animate-progress-fill"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>

          <Link
            href="/achievements"
            className="text-xl hover:scale-110 transition-transform"
            title="Achievements"
          >
            {"🏆"}
          </Link>
        </div>
      </div>
    </header>
  );
}
