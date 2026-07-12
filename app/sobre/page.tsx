import type { Metadata } from "next";
import SkillGrid from "@/components/sections/skill-grid";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import Section from "@/components/ui/section";
import { education } from "@/lib/data/experience";
import { languages, profile } from "@/lib/data/profile";
import { skillGroups } from "@/lib/data/skills";

export const metadata: Metadata = {
  title: "Sobre",
  description: profile.summary,
};

export default function SobrePage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Sobre"
        title={profile.fullName}
        description={`${profile.role} · ${profile.degree} formado pelo IFMS`}
      />

      <Section title="Resumo">
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted">
          <p>{profile.summary}</p>
          <p>{profile.summarySecondary}</p>
          <p>{profile.interests}</p>
        </div>
      </Section>

      <Section
        title="Stack"
        description="O ecossistema Java é a base do meu trabalho. Go, engenharia de dados e sistemas corporativos completam a atuação."
      >
        <SkillGrid groups={skillGroups} />
      </Section>

      <Section title="Formação">
        <div className="space-y-8">
          {education.map((item) => (
            <div key={item.course}>
              <p className="font-mono text-xs text-muted">{item.period}</p>
              <h3 className="mt-2 font-medium tracking-tight">{item.course}</h3>
              <p className="mt-1 text-sm text-muted">{item.school}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Idiomas">
        <ul className="space-y-3">
          {languages.map((language) => (
            <li key={language.name} className="flex flex-wrap gap-x-3 text-sm">
              <span className="font-medium">{language.name}</span>
              <span className="text-muted">{language.level}</span>
            </li>
          ))}
        </ul>
      </Section>
    </Container>
  );
}
