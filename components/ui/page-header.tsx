export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="border-b border-border py-16 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">{description}</p>
    </header>
  );
}
