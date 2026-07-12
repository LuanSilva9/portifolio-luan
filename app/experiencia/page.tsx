import type { Metadata } from "next";
import ExperienceItem from "@/components/sections/experience-item";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import Reveal from "@/components/ui/reveal";
import { experiences } from "@/lib/data/experience";

export const metadata: Metadata = {
  title: "Experiência",
  description:
    "Trajetória na Copasul: do estágio em TI ao desenvolvimento de sistemas críticos e à estruturação do setor de dados.",
};

export default function ExperienciaPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Experiência"
        title="Trajetória"
        description="Da geração de relatórios em Python no estágio à liderança técnica do BI de Faturamento — tudo dentro da cadeia agrícola da Copasul."
      />

      <div className="py-16 sm:py-20">
        {experiences.map((experience, index) => (
          <Reveal key={experience.role} delay={index * 60}>
            <ExperienceItem experience={experience} />
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
