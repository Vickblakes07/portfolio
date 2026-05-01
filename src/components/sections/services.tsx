import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";
import { Code2, Server, Database, Palette, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = { Code2, Server, Database, Palette };

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="container">
        <SectionHeading eyebrow="Services" title="What I can do for you" description="Offerings tailored to ship great products." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon] || Code2;
            return (
              <Animated key={s.title} delay={i * 0.1}>
                <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                    <p className="text-sm text-muted-foreground">{s.description}</p>
                  </CardContent>
                </Card>
              </Animated>
            );
          })}
        </div>
      </div>
    </section>
  );
}
