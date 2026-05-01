import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { experiences } from "@/data/experience";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="bg-muted/30 py-24">
      <div className="container">
        <SectionHeading eyebrow="Career" title="Experience" description="My professional journey so far." />

        <div className="relative mx-auto max-w-3xl">
          <div aria-hidden className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />

          {experiences.map((exp, i) => (
            <Animated key={exp.role} delay={i * 0.1}>
              <div className={`relative mb-10 flex flex-col gap-4 md:flex-row ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="md:w-1/2" />

                <div className="absolute left-4 -translate-x-1/2 md:left-1/2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground">
                    <Briefcase className="h-4 w-4" />
                  </div>
                </div>

                <div className="ml-12 md:ml-0 md:w-1/2 md:px-6">
                  <div className="rounded-xl border bg-card p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{exp.period}</p>
                    <h3 className="mt-1 text-lg font-bold">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                    <p className="mt-2 text-sm">{exp.description}</p>
                  </div>
                </div>
              </div>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
}
