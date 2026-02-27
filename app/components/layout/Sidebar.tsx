"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "../../hooks/useProgress";
import { modules } from "../../data/modules";
import { MODULE_COLORS } from "../../lib/constants";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/lessons", label: "Lessons", icon: "📚" },
  { href: "/playground", label: "Playground", icon: "🛝" },
  { href: "/achievements", label: "Achievements", icon: "🏆" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { progress } = useProgress();

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto">
      <nav className="p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 mt-4">
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
          Modules
        </h3>
        <div className="space-y-1">
          {modules.map((mod, i) => {
            const lessonsInModule = mod.lessonIds;
            const completed = lessonsInModule.filter((id) =>
              progress.completedLessons.includes(id)
            ).length;
            const total = lessonsInModule.length;
            const color = MODULE_COLORS[i % MODULE_COLORS.length];

            return (
              <Link
                key={mod.id}
                href={`/lessons/${mod.id}`}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <div
                  className={`w-2 h-2 rounded-full ${color.bg}`}
                />
                <span className="flex-1 truncate text-zinc-700 dark:text-zinc-300">
                  {mod.title}
                </span>
                <span className="text-xs text-zinc-400">
                  {completed}/{total}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
