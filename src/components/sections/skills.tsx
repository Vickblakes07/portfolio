import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/data/skills";
import { Layout, Server, Database, Wrench } from "lucide-react";

const icons = { Frontend: Layout, Backend: Server, Database: Database, Tools: Wrench };

export function Skills() {
  return (
    <section id="skills" className="bg-muted/30 py-24">
      <div className="container">
        <SectionHeading eyebrow="Skills" title="My tech stack" description="Tools and technologies I use to bring ideas to life." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category];
            return (
              <Animated key={group.category} delay={i * 0.1}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{group.category}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {group.items.map((s) => (
                      <Badge key={s.name} variant="secondary">{s.name}</Badge>
                    ))}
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
