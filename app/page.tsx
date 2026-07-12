import Link from "next/link";
import Hero from "@/components/sections/hero";
import ProjectCard from "@/components/sections/project-card";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { experiences } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";

const featured = projects.slice(0, 4);
const current = experiences.filter((experience) => experience.current);

export default function Home() {
  return (
    <Container>
      <Hero />

      <Section
        title="O que eu faço hoje"
        description={`Na ${profile.company}, acumulo duas frentes: desenvolvimento de software interno e engenharia de dados.`}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {current.map((experience, index) => (
            <Reveal key={experience.role} delay={index * 60}>
              <div className="h-full rounded-lg border border-border bg-panel p-6">
                <h3 className="font-medium tracking-tight">
                  {experience.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted">
                  {experience.period}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {experience.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Link
          href="/experiencia"
          className="mt-6 inline-flex text-sm text-accent hover:underline"
        >
          Ver trajetória completa →
        </Link>
      </Section>

      <Section
        title="Projetos em destaque"
        description="Sistemas que rodam em produção na cooperativa e projetos pessoais de estudo."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Link
          href="/projetos"
          className="mt-6 inline-flex text-sm text-accent hover:underline"
        >
          Ver todos os projetos →
        </Link>
      </Section>
    </Container>
  );
}
