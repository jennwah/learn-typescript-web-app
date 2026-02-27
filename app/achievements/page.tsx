"use client";

import { useProgress } from "../hooks/useProgress";
import { achievements } from "../data/achievements";
import { getLevel, getNextLevel, getLevelProgress } from "../lib/xp";
import Card from "../components/ui/Card";
import ProgressRing from "../components/ui/ProgressRing";

export default function AchievementsPage() {
  const { progress } = useProgress();
  const level = getLevel(progress.xp);
  const nextLevel = getNextLevel(progress.xp);
  const levelProgress = getLevelProgress(progress.xp);

  const unlocked = achievements.filter((a) =>
    progress.achievements.includes(a.id)
  );
  const locked = achievements.filter(
    (a) => !progress.achievements.includes(a.id)
  );

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Achievements & Stats</h1>
        <p className="text-zinc-500 mt-1">
          Track your progress and collect badges
        </p>
      </div>

      {/* Level card */}
      <Card className="flex items-center gap-6">
        <ProgressRing progress={levelProgress} size={72} strokeWidth={5}>
          <span className="text-xl">{"⭐"}</span>
        </ProgressRing>
        <div className="flex-1">
          <h2 className="text-lg font-bold">{level.name}</h2>
          <p className="text-sm text-zinc-500">
            {progress.xp} XP earned
            {nextLevel && ` · ${nextLevel.minXP - progress.xp} XP to ${nextLevel.name}`}
          </p>
          <div className="mt-2 w-full max-w-sm h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <div className="text-2xl mb-1">{"📚"}</div>
            <div className="text-xl font-bold">{progress.completedLessons.length}</div>
            <div className="text-xs text-zinc-500">Lessons</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-2xl mb-1">{"💻"}</div>
            <div className="text-xl font-bold">
              {Object.keys(progress.exerciseCompleted).length}
            </div>
            <div className="text-xs text-zinc-500">Exercises</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-2xl mb-1">{"👾"}</div>
            <div className="text-xl font-bold">
              {progress.bossCompleted.length}
            </div>
            <div className="text-xs text-zinc-500">Bosses</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-2xl mb-1">{"🔥"}</div>
            <div className="text-xl font-bold">{progress.streak}</div>
            <div className="text-xs text-zinc-500">Day Streak</div>
          </div>
        </Card>
      </div>

      {/* Unlocked achievements */}
      {unlocked.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-4">
            Unlocked ({unlocked.length}/{achievements.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {unlocked.map((a) => (
              <Card key={a.id} className="flex items-center gap-3 animate-bounce-in">
                <span className="text-3xl">{a.emoji}</span>
                <div>
                  <h3 className="font-medium text-sm">{a.title}</h3>
                  <p className="text-xs text-zinc-500">{a.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Locked achievements */}
      <div>
        <h2 className="text-lg font-bold mb-4">
          Locked ({locked.length})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locked.map((a) => (
            <Card key={a.id} className="flex items-center gap-3 opacity-50">
              <span className="text-3xl grayscale">{"🔒"}</span>
              <div>
                <h3 className="font-medium text-sm">{a.title}</h3>
                <p className="text-xs text-zinc-500">{a.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
