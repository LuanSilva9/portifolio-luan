import type { ReactNode } from "react";

export default function Badge({
  children,
  variant = "neutral",
}: {
  children: ReactNode;
  variant?: "neutral" | "primary";
}) {
  const styles =
    variant === "primary"
      ? "border-accent-line bg-accent-soft text-accent"
      : "border-border bg-bg-subtle text-muted";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-1 font-mono text-xs ${styles}`}
    >
      {children}
    </span>
  );
}
