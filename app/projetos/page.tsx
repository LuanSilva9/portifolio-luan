import type { Metadata } from "next";
import ProjectList from "@/components/sections/project-list";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Sistemas em produção na Copasul, projetos acadêmicos e experimentos de baixo nível em C e Go.",
};

export default function ProjetosPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Projetos"
        title="O que eu construí"
        description="Sistemas que rodam em produção na cooperativa, projetos acadêmicos e experimentos de baixo nível feitos por curiosidade."
      />

      <div className="py-16 sm:py-20">
        <ProjectList projects={projects} />
      </div>
    </Container>
  );
}
