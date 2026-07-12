import Link from "next/link";
import Container from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-32">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="mt-4 text-3xl font-medium tracking-tight">
        Página não encontrada
      </h1>
      <p className="mt-4 text-muted">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
      >
        Voltar ao início
      </Link>
    </Container>
  );
}
