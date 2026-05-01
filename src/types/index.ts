export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  features: string[];
  challenges: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Database" | "Tools";
  items: { name: string; level?: number }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}
