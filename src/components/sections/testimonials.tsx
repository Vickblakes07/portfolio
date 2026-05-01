import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const placeholders = [
  { name: "Francis", role: "Gym Owner", text: "He built a strong, energetic website for my gym that matches our brand perfectly. Members love how easy it is to use!" },
  { name: "Brenda", role: "Restaurant Owner", text: "Working with him was seamless. My restaurant website looks professional and makes it easy for customers to view our menu and book reservations." },
  { name: "Daniel", role: "Car Business Owner", text: "Professional, responsive, and detail-oriented. My automotive website now looks premium and trustworthy." },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted/30 py-24">
      <div className="container">
        <SectionHeading eyebrow="Testimonials" title="What people say" description="" />

        <div className="grid gap-6 md:grid-cols-3">
          {placeholders.map((t, i) => (
            <Animated key={i} delay={i * 0.1}>
              <Card className="h-full">
                <CardContent className="p-6">
                  <Quote className="mb-4 h-8 w-8 text-primary/40" />
                  <p className="mb-4 text-sm italic text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </CardContent>
              </Card>
            </Animated>
          ))}
        </div>
      </div>
    </section>
  );
}
