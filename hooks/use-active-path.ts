"use client";

import { usePathname } from "next/navigation";
import { useCallback } from "react";

/** Retorna um predicado que diz se um href do menu corresponde a rota atual. */
export function useActivePath() {
  const pathname = usePathname();

  return useCallback(
    (href: string) =>
      href === "/" ? pathname === "/" : pathname.startsWith(href),
    [pathname],
  );
}
