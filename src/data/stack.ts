// ─── Types ────────────────────────────────────────────────────
export type StackCategory = "Frontend" | "Backend" | "Database" | "DevOps" | "Tools";

export interface StackItem {
  name: string;
  role: string;        // the Saul Goodman nickname
  icon: string;        // emoji for now, swap for SVG icons later
  category: StackCategory;
  description: string;
}

// ─── Data ─────────────────────────────────────────────────────
export const STACK: StackItem[] = [
  {
    name: "React",
    role: "The Closer",
    icon: "⚛️",
    category: "Frontend",
    description: "Component-based UI. Fast, declarative, and the industry standard.",
  },
  {
    name: "Next.js",
    role: "The Strategist",
    icon: "▲",
    category: "Frontend",
    description: "Full-stack React framework. SSR, routing, and performance out of the box.",
  },
  {
    name: "TypeScript",
    role: "The Enforcer",
    icon: "🔷",
    category: "Frontend",
    description: "Typed JavaScript. Catches bugs before they run. Non-negotiable.",
  },
  {
    name: "Tailwind CSS",
    role: "The Stylist",
    icon: "🌊",
    category: "Frontend",
    description: "Utility-first CSS. Ships faster, looks sharper, no naming wars.",
  },
  {
    name: "Node.js",
    role: "The Muscle",
    icon: "🟢",
    category: "Backend",
    description: "JavaScript on the server. Event-driven, non-blocking, built to scale.",
  },
  {
    name: "Express",
    role: "The Fixer",
    icon: "🚂",
    category: "Backend",
    description: "Minimal web framework for Node. Routes, middleware, done.",
  },
  {
    name: "MongoDB",
    role: "The Vault",
    icon: "🍃",
    category: "Database",
    description: "Document database. Flexible schema, scales horizontally, pairs with Mongoose.",
  },
  {
    name: "Mongoose",
    role: "The Translator",
    icon: "🗂️",
    category: "Database",
    description: "ODM for MongoDB. Schemas, validation, and populate() — all typed.",
  },
  {
    name: "JWT & Auth",
    role: "The Gatekeeper",
    icon: "🔐",
    category: "Backend",
    description: "Stateless authentication. Role-based access control. Nobody gets in uninvited.",
  },
  {
    name: "Socket.io",
    role: "The Wire",
    icon: "⚡",
    category: "Backend",
    description: "Real-time bidirectional events. Live orders, live updates, live everything.",
  },
  {
    name: "Git & GitHub",
    role: "The Historian",
    icon: "🔀",
    category: "Tools",
    description: "Version control. Every commit tells a story. Every branch is a strategy.",
  },
  {
    name: "Docker",
    role: "The Container",
    icon: "🐋",
    category: "DevOps",
    description: "Containerized environments. Runs the same everywhere. No more 'works on my machine'.",
  },
];

// ─── Helper ───────────────────────────────────────────────────
export const CATEGORIES: StackCategory[] = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps",
  "Tools",
];