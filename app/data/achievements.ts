export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  condition: "manual"; // all checked programmatically in components
}

export const achievements: Achievement[] = [
  {
    id: "first-steps",
    title: "First Steps",
    description: "Complete your first lesson",
    emoji: "👶",
    condition: "manual",
  },
  {
    id: "module-1-complete",
    title: "Foundation Builder",
    description: "Complete all lessons in Module 1",
    emoji: "🏗️",
    condition: "manual",
  },
  {
    id: "module-2-complete",
    title: "Function Master",
    description: "Complete all lessons in Module 2",
    emoji: "⚙️",
    condition: "manual",
  },
  {
    id: "module-3-complete",
    title: "Generic Guru",
    description: "Complete all lessons in Module 3",
    emoji: "🧬",
    condition: "manual",
  },
  {
    id: "module-4-complete",
    title: "Class Act",
    description: "Complete all lessons in Module 4",
    emoji: "🏛️",
    condition: "manual",
  },
  {
    id: "module-5-complete",
    title: "Pattern Pro",
    description: "Complete all lessons in Module 5",
    emoji: "🌍",
    condition: "manual",
  },
  {
    id: "perfect-quiz",
    title: "Perfect Score",
    description: "Get 100% on any quiz",
    emoji: "💯",
    condition: "manual",
  },
  {
    id: "boss-slayer",
    title: "Boss Slayer",
    description: "Complete your first boss challenge",
    emoji: "👾",
    condition: "manual",
  },
  {
    id: "all-bosses",
    title: "Boss Destroyer",
    description: "Complete all 5 boss challenges",
    emoji: "🏆",
    condition: "manual",
  },
  {
    id: "streak-3",
    title: "On Fire",
    description: "Maintain a 3-day streak",
    emoji: "🔥",
    condition: "manual",
  },
  {
    id: "streak-7",
    title: "Week Warrior",
    description: "Maintain a 7-day streak",
    emoji: "⚡",
    condition: "manual",
  },
  {
    id: "xp-1000",
    title: "XP Hunter",
    description: "Earn 1,000 XP",
    emoji: "⭐",
    condition: "manual",
  },
  {
    id: "xp-5000",
    title: "XP Master",
    description: "Earn 5,000 XP",
    emoji: "🌟",
    condition: "manual",
  },
  {
    id: "all-lessons",
    title: "TypeScript Wizard",
    description: "Complete all 25 lessons",
    emoji: "🧙",
    condition: "manual",
  },
  {
    id: "ten-exercises",
    title: "Code Warrior",
    description: "Complete 10 code exercises",
    emoji: "⚔️",
    condition: "manual",
  },
];
