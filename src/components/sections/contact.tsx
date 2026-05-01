"use client";
import { Mail, Linkedin, Github } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Let's work together" description="Have a project in mind? Reach out directly via email or social links." />

        <div className="mx-auto max-w-2xl">
          <Animated>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-xl font-semibold">Get in touch</h3>
                <p className="text-muted-foreground">
                  I&apos;m always open to discussing new opportunities, freelance work, or just a friendly chat.
                </p>
              </div>

              <div className="space-y-4">
                <a href="mailto:hello@yourname.dev" className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent">
                  <div className="rounded-md bg-primary/10 p-2 text-primary"><Mail className="h-5 w-5" /></div>
                  <div>
                    <p className="text-sm font-semibold">Email</p>
                    <p className="text-sm text-muted-foreground">victorolatunji17@gmail.com</p>
                  </div>
                </a>
                <a href="https://linkedin.com/in/olatunji-victor" className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent">
                  <div className="rounded-md bg-primary/10 p-2 text-primary"><Linkedin className="h-5 w-5" /></div>
                  <div>
                    <p className="text-sm font-semibold">LinkedIn</p>
                    <p className="text-sm text-muted-foreground">linkedin.com/in/olatunji-victor</p>
                  </div>
                </a>
                <a href="https://github.com/Vickblakes07" className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent">
                  <div className="rounded-md bg-primary/10 p-2 text-primary"><Github className="h-5 w-5" /></div>
                  <div>
                    <p className="text-sm font-semibold">GitHub</p>
                    <p className="text-sm text-muted-foreground">https://github.com/Vickblakes07</p>
                  </div>
                </a>
              </div>
            </div>
          </Animated>
        </div>
      </div>
    </section>
  );
}
