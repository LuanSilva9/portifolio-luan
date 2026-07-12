import Badge from "@/components/ui/badge";
import type { Experience } from "@/lib/types";

export default function ExperienceItem({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <article className="relative border-l border-border pb-12 pl-6 last:pb-0 sm:pl-8">
      <span
        className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${
          experience.current ? "bg-accent" : "bg-border"
        }`}
        aria-hidden="true"
      />

      <p className="font-mono text-xs text-muted">{experience.period}</p>
      <h3 className="mt-2 font-medium tracking-tight">{experience.role}</h3>
      <p className="mt-1 text-sm text-muted">{experience.company}</p>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {experience.summary}
      </p>

      <ul className="mt-4 space-y-2">
        {experience.highlights.map((highlight) => (
          <li
            key={highlight}
            className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-2.5 before:h-px before:w-2 before:bg-accent"
          >
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2">
        {experience.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
