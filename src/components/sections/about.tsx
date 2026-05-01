import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Rocket, Users } from "lucide-react";

const stats = [
  { icon: Code2, label: "5+ Years", desc: "Building products" },
  { icon: Rocket, label: "30+ Projects", desc: "Shipped to production" },
  { icon: Users, label: "20+ Clients", desc: "Across the globe" },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container">
        <SectionHeading eyebrow="About Me" title="My story" description="A short look at who I am and what I do." />

        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <Animated>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m a full-stack developer with a passion for crafting digital experiences that are
              fast, accessible, and beautiful. I&apos;ve spent the last 5+ years working with startups
              and agencies, helping them ship products users love.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              My toolbox spans the full stack — from React and Next.js on the frontend to Node.js,
              Express, MongoDB and Supabase on the backend. I care deeply about clean code,
              performance, and developer experience.
            </p>
          </Animated>

          <div className="grid gap-4">
            {stats.map((s, i) => (
              <Animated key={s.label} delay={i * 0.1}>
                <Card>
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold">{s.label}</p>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </Animated>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
