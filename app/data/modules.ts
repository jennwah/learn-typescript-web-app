export interface Module {
  id: string;
  title: string;
  description: string;
  emoji: string;
  lessonIds: string[];
}

export const modules: Module[] = [
  {
    id: "1",
    title: "TypeScript Foundations",
    description: "Learn the basics: types, annotations, arrays, objects, and unions",
    emoji: "🏗️",
    lessonIds: ["1-1", "1-2", "1-3", "1-4", "1-5"],
  },
  {
    id: "2",
    title: "Functions & Interfaces",
    description: "Master function types, interfaces, enums, and when to use each",
    emoji: "⚙️",
    lessonIds: ["2-1", "2-2", "2-3", "2-4", "2-5"],
  },
  {
    id: "3",
    title: "Generics",
    description: "Unlock the power of generic types, constraints, and utility types",
    emoji: "🧬",
    lessonIds: ["3-1", "3-2", "3-3", "3-4", "3-5"],
  },
  {
    id: "4",
    title: "Classes & Modules",
    description: "Object-oriented TypeScript: classes, inheritance, and module systems",
    emoji: "🏛️",
    lessonIds: ["4-1", "4-2", "4-3", "4-4", "4-5"],
  },
  {
    id: "5",
    title: "Real-World Patterns",
    description: "Advanced patterns: assertions, template literals, decorators, and more",
    emoji: "🌍",
    lessonIds: ["5-1", "5-2", "5-3", "5-4", "5-5"],
  },
];
