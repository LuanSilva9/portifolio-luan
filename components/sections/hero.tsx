import Link from "next/link";
import Badge from "@/components/ui/badge";
import { facts, profile } from "@/lib/data/profile";
import { primaryStack, supportingStack } from "@/lib/data/skills";

export default function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        Disponível para novas oportunidades
      </p>

      <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl">
        {profile.headline}
      </h1>

      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        {profile.intro}
      </p>

      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        No dia a dia, desenvolvo APIs REST e microsserviços em Java e Spring
        Boot, integrações com o Oracle E-Business Suite e os pipelines de dados
        que sustentam as decisões da cooperativa.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/projetos"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
        >
          Ver projetos
        </Link>
        <Link
          href="/contato"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          Entrar em contato
        </Link>
      </div>

      <dl className="mt-16 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-lg font-medium tracking-tight text-accent">
              {fact.value}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">
              {fact.label}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
          Stack principal
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {primaryStack.map((tech) => (
            <li key={tech}>
              <Badge variant="primary">{tech}</Badge>
            </li>
          ))}
        </ul>

        <ul className="mt-3 flex flex-wrap gap-2">
          {supportingStack.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
