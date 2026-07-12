import type { Metadata } from "next";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import Reveal from "@/components/ui/reveal";
import { certifications } from "@/lib/data/certifications";

export const metadata: Metadata = {
  title: "Certificados",
  description:
    "Certificações em Talend, Qlik Sense, Spring Boot, AWS, SAP, segurança com OWASP e linguagem C.",
};

export default function CertificadosPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Certificados"
        title="Formação contínua"
        description="Cursos e treinamentos concluídos, do ETL com Talend à segurança de aplicações com OWASP."
      />

      <ul className="py-16 sm:py-20">
        {certifications.map((certification, index) => (
          <li key={certification.name}>
            <Reveal delay={Math.min(index, 8) * 30}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-4">
                <div>
                  <p className="text-sm font-medium">{certification.name}</p>
                  <p className="mt-1 text-sm text-muted">
                    {certification.issuer}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted">
                  {certification.year}
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Container>
  );
}
