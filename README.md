# Full-Stack Developer Portfolio

Modern, responsive portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **Lucide Icons**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

---

## 📦 What to install (terminal commands)

If you want to scaffold from scratch instead of using this folder, run:

```bash
# Create the app
npx create-next-app@latest my-portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd my-portfolio

# Core deps
npm install framer-motion lucide-react next-themes react-hook-form zod @hookform/resolvers sonner clsx tailwind-merge class-variance-authority

# shadcn/ui
npx shadcn@latest init -d
npx shadcn@latest add button card input textarea label badge tabs separator sheet dropdown-menu sonner form
```

Then copy the files from this folder into your project (overwrite when asked).

---

## 📁 Folder Structure

```
my-portfolio/
├── public/
│   └── projects/              # project screenshots (add your own)
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout + SEO metadata
│   │   ├── page.tsx           # Home (assembles all sections)
│   │   ├── globals.css        # Tailwind + design tokens
│   │   ├── loading.tsx        # Loading state
│   │   ├── error.tsx          # Error state
│   │   ├── not-found.tsx      # 404
│   │   ├── sitemap.ts         # SEO sitemap
│   │   ├── robots.ts          # SEO robots
│   │   └── api/contact/route.ts  # Contact form endpoint
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   └── theme-provider.tsx
│   │   ├── sections/
│   │   │   ├── hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── projects.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── services.tsx
│   │   │   ├── testimonials.tsx
│   │   │   └── contact.tsx
│   │   ├── ui/                # shadcn components
│   │   ├── theme-toggle.tsx
│   │   ├── section-heading.tsx
│   │   └── animated.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   └── services.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── validations.ts
│   └── types/
│       └── index.ts
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

## ✨ Features

- ✅ Next.js 14 App Router + TypeScript
- ✅ Dark/light mode (`next-themes`)
- ✅ Framer Motion animations
- ✅ Responsive mobile-first navbar with sheet menu
- ✅ Project filtering by tech + featured projects
- ✅ Contact form with `react-hook-form` + `zod` validation
- ✅ SEO metadata, sitemap, robots
- ✅ Loading / error / 404 states
- ✅ Accessible (semantic HTML, focus states, alt text)

---

## 🛠 Customize

1. Edit `src/data/*.ts` — your projects, skills, experience, services.
2. Edit `src/components/sections/hero.tsx` — name, title, intro.
3. Replace `public/projects/*.jpg` with your screenshots.
4. Update `src/app/layout.tsx` metadata (title, description, URL).
5. Drop your CV at `public/cv.pdf`.

---

## 🚢 Deploy

Push to GitHub and import to **Vercel** — zero config.

```bash
git init && git add . && git commit -m "init"
# create repo on github, then:
git remote add origin <your-repo-url>
git push -u origin main
```
