// ─── Types ────────────────────────────────────────────────────
export type ProjectStatus = "Closed — Won" | "In Progress" | "Exhibit A";

export interface Project {
  id: string;
  caseNumber: string;
  status: ProjectStatus;
  title: string;
  tagline: string;
  description: string;
  challenge: string;      // what problem it solved
  outcome: string;        // what you built / achieved
  tags: string[];
  liveUrl?: string;       // optional — ? means not required
  githubUrl?: string;     // optional
  year: string;
}

// ─── Data ─────────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: "restaurant-ms",
    caseNumber: "CASE FILE #001",
    status: "Closed — Won",
    title: "Restaurant Management System",
    tagline: "Full-stack platform built to survive a Friday night rush.",
    description:
      "A complete restaurant management platform covering orders, reservations, staff access control, inventory, delivery tracking, and a real-time sales dashboard.",
    challenge:
      "Restaurants deal with chaos — simultaneous orders, different staff roles, live inventory changes. The system needed to handle all of it without breaking under pressure.",
    outcome:
      "Built with the full MERN stack, Socket.io for real-time order updates, and a JWT-based RBAC system with distinct roles for admin, manager, chef, and delivery staff. Live dashboard updates without a single page refresh.",
    tags: ["React", "Node.js", "MongoDB", "Socket.io", "JWT", "Tailwind CSS", "Express"],
    githubUrl: "https://github.com/MohamedBediwe",
    year: "2025",
  },
  {
    id: "mern-learning",
    caseNumber: "CASE FILE #002",
    status: "Closed — Won",
    title: "MERN Learning Platform",
    tagline: "Six career paths. One app. Built from lived experience.",
    description:
      "A cross-platform coding education app modeled after a real mentorship experience. Six structured career paths, lesson series, progress tracking, and a full articles section.",
    challenge:
      "Existing platforms are either too generic or too expensive. The goal was a focused, structured learning experience for developers who learn the same way I did — through YouTube and documentation.",
    outcome:
      "Built with Expo React Native, runs on web, Android, and iOS from a single codebase. MongoDB backend with Mongoose, JWT auth, and a custom article system.",
    tags: ["React Native", "Expo", "Node.js", "MongoDB", "Mongoose", "JWT"],
    githubUrl: "https://github.com/MohamedBediwe",
    year: "2025",
  },
  {
    id: "roto-store",
    caseNumber: "CASE FILE #003",
    status: "Closed — Won",
    title: "Roto Store",
    tagline: "E-commerce with a GraphQL backbone and JWT security.",
    description:
      "A full e-commerce platform with product filtering, cart management, order placement, and a PHP + MySQL backend exposed through a custom GraphQL API.",
    challenge:
      "Building a type-safe API layer over a relational database without using an existing framework — just PHP, MySQL, and raw GraphQL schema design.",
    outcome:
      "Custom GraphQL server in PHP with QueryType and MutationType, JWT-based auth for orders, and a React frontend with full product filtering by category, company, price, and shipping. Deployed on Firebase.",
    tags: ["React", "PHP", "MySQL", "GraphQL", "JWT", "Firebase"],
    liveUrl: "https://roto-store.web.app",
    githubUrl: "https://github.com/MohamedBediwe",
    year: "2024",
  },
  {
    id: "dr-driving",
    caseNumber: "CASE FILE #004",
    status: "Closed — Won",
    title: "Dr. Driving 2 Clone",
    tagline: "A browser game that punishes the reckless.",
    description:
      "A top-down driving game built entirely in React with the Canvas API. Custom physics, a prize upgrade system, and a strict progression mechanic.",
    challenge:
      "Recreating the feel of a mobile game in a browser with no game engine — just React state, requestAnimationFrame, and the Canvas API.",
    outcome:
      "Smooth 60fps gameplay, collision detection, a coin economy, and an upgrade system where each prize tier has locked mechanics that unlock progressively. Pure React — zero game libraries.",
    tags: ["React", "Canvas API", "Game Logic", "CSS Animations", "requestAnimationFrame"],
    githubUrl: "https://github.com/MohamedBediwe",
    year: "2025",
  },
  {
    id: "portfolio",
    caseNumber: "CASE FILE #005",
    status: "Exhibit A",
    title: "This Portfolio",
    tagline: "If you're going to sell yourself, do it right.",
    description:
      "The site you're currently on. Built from scratch with Next.js 15, TypeScript, Tailwind CSS v4, and Motion. Cinematic, confident, and engineered to make an impression.",
    challenge:
      "Most developer portfolios look the same — dark background, blue accent, generic card grid. The goal was to build something that feels like a statement, not a template.",
    outcome:
      "Multi-page SPA with sliding page transitions, staggered Motion animations, a filtered stack grid, and a Saul Goodman x Jordan Belfort aesthetic that nobody forgets.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Motion", "pnpm"],
    liveUrl: "https://mohamed-bediwe.vercel.app",
    githubUrl: "https://github.com/MohamedBediwe",
    year: "2026",
  },
];