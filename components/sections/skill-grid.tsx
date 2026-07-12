import Badge from "@/components/ui/badge";
import Reveal from "@/components/ui/reveal";
import type { SkillGroup } from "@/lib/types";

export default function SkillGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {groups.map((group, index) => (
        <Reveal key={group.title} delay={index * 40}>
          <div
            className={`h-full rounded-lg border bg-panel p-6 ${
              group.primary ? "border-accent-line" : "border-border"
            }`}
          >
            <h3
              className={`font-mono text-xs uppercase tracking-[0.15em] ${
                group.primary ? "text-accent" : "text-muted"
              }`}
            >
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Badge variant={group.primary ? "primary" : "neutral"}>
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
