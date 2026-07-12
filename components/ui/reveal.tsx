"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
