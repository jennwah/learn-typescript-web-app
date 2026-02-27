export const STORAGE_KEY = "ts-learner-progress";

export const XP_PER_LESSON = 100;
export const XP_PER_EXERCISE = 25;
export const XP_PER_QUIZ_QUESTION = 10;
export const XP_PER_BOSS_CHALLENGE = 200;

export const LEVELS = [
  { name: "Type Novice", minXP: 0 },
  { name: "Type Apprentice", minXP: 500 },
  { name: "Type Warrior", minXP: 1500 },
  { name: "Type Master", minXP: 3500 },
  { name: "Type Wizard", minXP: 6000 },
  { name: "Type Architect", minXP: 9000 },
] as const;

export const MODULE_COLORS = [
  { bg: "bg-blue-500", text: "text-blue-500", light: "bg-blue-100 dark:bg-blue-900/30" },
  { bg: "bg-purple-500", text: "text-purple-500", light: "bg-purple-100 dark:bg-purple-900/30" },
  { bg: "bg-amber-500", text: "text-amber-500", light: "bg-amber-100 dark:bg-amber-900/30" },
  { bg: "bg-emerald-500", text: "text-emerald-500", light: "bg-emerald-100 dark:bg-emerald-900/30" },
  { bg: "bg-rose-500", text: "text-rose-500", light: "bg-rose-100 dark:bg-rose-900/30" },
] as const;
