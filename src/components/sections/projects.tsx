"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import { ExternalLink, Github, Star } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { Animated } from "@/components/animated";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects, allTech } from "@/data/projects";

export function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" className="py-24">
      <div className="container">
        <SectionHeading eyebrow="Portfolio" title="Featured projects" description="A selection of work I&apos;m proud of." />

        {/* Featured grid */}
        <div className="mb-16 grid gap-6 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Animated key={p.id} delay={i * 0.1}>
              <ProjectCard project={p} featured />
            </Animated>
          ))}
        </div>

        {/* Filter */}
        <Animated>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            <Button
              variant={filter === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("All")}
            >
              All
            </Button>
            {allTech.map((t) => (
              <Button
                key={t}
                variant={filter === t ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(t)}
              >
                {t}
              </Button>
            ))}
          </div>
        </Animated>

        {/* All projects */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-8 text-center text-muted-foreground">No projects match this filter.</p>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, featured }: { project: typeof projects[number]; featured?: boolean }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {featured && (
          <Badge className="absolute left-3 top-3 gap-1">
            <Star className="h-3 w-3" /> Featured
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
          ))}
        </div>

        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium text-foreground">Features & challenges</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {project.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <p className="mt-2"><strong className="text-foreground">Challenge:</strong> {project.challenges}</p>
        </details>

        <div className="mt-auto flex gap-2 pt-2">
          {project.liveUrl && (
            <Button asChild size="sm" className="flex-1">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" /> Live
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild size="sm" variant="outline" className="flex-1">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" /> Code
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
