import type { Metadata } from "next";
import Container from "@/components/ui/container";
import PageHeader from "@/components/ui/page-header";
import { languages, profile } from "@/lib/data/profile";

export const metadata: Metadata = {
  title: "Contato",
  description: `Fale comigo por e-mail (${profile.email}), LinkedIn ou GitHub.`,
};

const channels = [
  { label: "E-mail", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "in/luan-alves", href: profile.linkedin },
  { label: "GitHub", value: "@LuanSilva9", href: profile.github },
];

export default function ContatoPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar"
        description={profile.availability}
      />

      <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-2">
        <ul className="space-y-4">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-border bg-panel px-6 py-5 transition-colors hover:border-accent"
              >
                <span>
                  <span className="block font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {channel.label}
                  </span>
                  <span className="mt-1 block text-sm">{channel.value}</span>
                </span>
                <span className="text-muted" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-6 text-sm leading-relaxed text-muted">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.15em] text-fg">
              Localização
            </h2>
            <p className="mt-2">{profile.location}</p>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.15em] text-fg">
              Idiomas
            </h2>
            <ul className="mt-2 space-y-1">
              {languages.map((language) => (
                <li key={language.name}>
                  {language.name} — {language.level}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.15em] text-fg">
              Disponibilidade
            </h2>
            <p className="mt-2">
              Período integral. Aberto a posições remotas internacionais.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
