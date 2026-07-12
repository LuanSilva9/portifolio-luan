"use client";

import ProjectCard from "@/components/sections/project-card";
import Reveal from "@/components/ui/reveal";
import { useProjectFilter, type Filter } from "@/hooks/use-project-filter";
import { categoryLabels } from "@/lib/data/projects";
import type { Project } from "@/lib/types";

function labelFor(filter: Filter) {
  return filter === "todos" ? "Todos" : categoryLabels[filter];
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  const { filter, setFilter, filters, visible } = useProjectFilter(projects);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
              filter === item
                ? "border-accent bg-accent-soft text-accent"
                : "border-border text-muted hover:border-accent/50 hover:text-fg"
            }`}
          >
            {labelFor(item)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.slug} delay={index * 40} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
