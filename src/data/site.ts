export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

export interface TechnologyChip {
  label?: string;
  tone?: "light" | "dark";
  size?: "compact" | "wide";
}

export interface WorkHistoryItem {
  id: string;
  company: string;
  role?: string;
  period?: string;
  description?: string;
}

export interface AboutCategory {
  id: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  technologies: string[];
  description: string;
}

export interface Value {
  title: string;
  description: string;
}

export const navigationItems: NavigationItem[] = [
  { label: "About", href: "#about" },
  { label: "Tech", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Work History", href: "#work-history" },
];

export const technologyRows: TechnologyChip[][] = [
  [
    { label: "MONGODB", size: "wide" },
    {},
    { label: "NEXT" },
    {},
  ],
  [
    {},
    { label: "TYPESCRIPT", size: "wide" },
    {},
    { label: "FULL STACK", tone: "dark", size: "wide" },
  ],
  [
    { label: "PERFORMANCE", size: "wide" },
    {},
    { label: "NODE" },
    {},
  ],
];

export const aboutCategories: AboutCategory[] = [
  { id: "education", label: "Education" },
  { id: "work-history", label: "Work History" },
  { id: "interests", label: "Interests" },
];

export const workHistory: WorkHistoryItem[] = [
  { id: "solvo-lab", company: "Solvo Lab" },
  {
    id: "revsmith",
    company: "RevSmith",
    role: "Full Stack Engineer",
    period: "Sep 2024 - Nov 2025",
    description:
      "Every project ships with optimized load times, low LCP scores, and clean Core Web Vitals. Fast isn't a bonus — it's the baseline.",
  },
  { id: "informia-tech", company: "Informia Tech" },
  { id: "freelance", company: "FreeLance" },
];

export const projects: Project[] = [
  {
    id: "airswipe",
    title: "AIRSWIPE",
    technologies: ["Gestures API", "Chrome Extension", "JS"],
    description:
      "Scroll any webpage hands-free using hand gestures — built as a browser extension.",
  },
];

export const values: Value[] = [
  {
    title: "OBSESSIVE ABOUT PERFORMANCE",
    description:
      "Every project ships with optimized load times, low LCP scores, and clean Core Web Vitals. Fast isn't a bonus — it's the baseline.",
  },
  {
    title: "SECURE BY DEFAULT",
    description:
      "APIs are server-side. Auth is handled properly. No shortcuts with sensitive data. I build like it's going to production — because it is.",
  },
  {
    title: "CLEAR COMMUNICATION",
    description:
      "I don't disappear mid-project. You get regular updates, clean code, and honest timelines. No ghost deliveries.",
  },
  {
    title: "FULLSTACK, NO HANDOFFS",
    description:
      "Frontend, backend, deployment — I handle the full picture. No waiting on another developer to connect the dots. You get one person who owns the entire build.",
  },
];
