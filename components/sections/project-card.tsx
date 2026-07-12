import Badge from "@/components/ui/badge";
import { categoryLabels } from "@/lib/data/projects";
import { primaryStack } from "@/lib/data/skills";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-panel p-6 transition-colors hover:border-accent-line">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-medium tracking-tight">{project.name}</h3>
          <p className="mt-1 font-mono text-xs text-muted">
            {categoryLabels[project.category]} · {project.context}
          </p>
        </div>

        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Repositório de ${project.name}`}
            className="text-muted transition-colors hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        ) : null}
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge variant={primaryStack.includes(tech) ? "primary" : "neutral"}>
              {tech}
            </Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
