import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5" }, { name: "CSS3" }, { name: "JavaScript" },
      { name: "TypeScript" }, { name: "React" }, { name: "Next.js" },
      { name: "Tailwind CSS" }, { name: "shadcn/ui" }, { name: "Framer Motion" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js" }, { name: "Express" }, { name: "REST APIs" },
      { name: "GraphQL" }, { name: "Authentication" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB" }, { name: "Supabase" }, { name: "PostgreSQL" }, { name: "Prisma" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git" }, { name: "GitHub" }, { name: "VS Code" },
      { name: "Vercel" }, { name: "Postman" }, { name: "Figma" },
    ],
  },
];
