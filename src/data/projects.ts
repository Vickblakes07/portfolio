import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Fitness & Gym Website",
    description: "Modern gym platform with class schedules, membership plans, trainer profiles, and online booking.",
    image: "/images/gyms.jpg",
    tech: ["Next.js", "TypeScript", "Tailwind", "Supabase", "Paystack"],
    features: [ "Role-based access", "Paystack subscriptions", "Export to CSV"],
    challenges: "Optimized large dataset rendering with virtualization and server components.",
    liveUrl: "https://iron-gym-seven.vercel.app",
    repoUrl: "https://github.com/Vickblakes07/iron-gym",
    featured: true,
  },
  {
     id: "2",
  title: "Food Restaurant Website",
  description: "Modern restaurant platform with online reservations, digital menu, food ordering, and customer reviews.",
  image: "/images/restaurant.jpg",
  tech: ["Next.js", "React", "Node.js", "MongoDB", "Paystack"],
  features: [
    "Online table reservations",
    "Digital menu display",
    "Food ordering system",
    "Customer reviews"
  ],
  challenges: "Built a seamless ordering and reservation system with real-time menu updates and optimized performance.",
    liveUrl: "https://food-pay-beige.vercel.app/",
    repoUrl: "https://github.com/Vickblakes07/food-order",
    featured: true,
  },
  {
   id: "3",
  title: "Employment Job Portal",
  description: "Full-stack recruitment platform with job listings, applicant tracking, employer dashboard, and application management.",
  image: "/images/employment.jpg",
  tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
  features: [
    "Job posting & listings",
    "Employer dashboard",
    "Applicant tracking",
    "Resume uploads"
  ],
  challenges: "Built a scalable system for managing job applications, employer profiles, and candidate filtering.",

    liveUrl: "https://hireflowhub.vercel.app",
    repoUrl: "https://github.com/Vickblakes07/job-portal",
    featured: true,
  },
  {
    id: "4",
  title: "E-Commerce Website",
  description: "Modern online store with product listings, shopping cart, checkout flow, and order management.",
  image: "/images/ecommerce.jpg",
  tech: ["JavaScript", "HTML", "CSS", "Fake API"],
  features: [
    "Product catalog",
    "Shopping cart",
    "Checkout system",
    "Order history"
  ],
  challenges: "Built dynamic product filtering, cart state management, and integrated fake API data for product handling.",
    liveUrl: "https://victorshop.netlify.app",
    repoUrl: "https://github.com/Vickblakes07/react-eccomerce",
  },
  {
     id: "5",
  title: "Expense Tracker App",
  description: "Smart expense management application for tracking income, expenses, and budgeting with real-time financial insights.",
  image: "/images/expense-tracker.jpg",
  tech: ["React", "CSS", "JavaScript"],
  features: [
    "Income & expense tracking",
    "Budget planning",
    "Transaction history",
    "Real-time balance updates"
  ],
  challenges: "Implemented state management for dynamic financial calculations and local data persistence for seamless user experience.",
    liveUrl: "https://expenses-xcmd.vercel.app/",
    repoUrl: "https://github.com/Vickblakes07/expenses",
  },
  {
     id: "6",
  title: "Personal Portfolio Website",
  description: "Responsive portfolio website for showcasing projects, skills, and contact information with a clean modern design.",
  image: "/images/portfolio.jpg",
  tech: ["HTML", "CSS", "JavaScript"],
  features: [
    "Responsive design",
    "Project showcase",
    "Contact form",
    "Smooth animations"
  ],
  challenges: "Built a fully responsive layout and interactive UI using only vanilla JavaScript and custom CSS.",
    liveUrl: "https://danielcodess.netlify.app",
    repoUrl: "https://github.com/Vickblakes07/portfolio",
  },
];

export const allTech = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
