"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/types";

export type Filter = ProjectCategory | "todos";

/** Filtro de projetos por categoria, com a lista de filtros derivada dos proprios dados. */
export function useProjectFilter(projects: Project[]) {
  const [filter, setFilter] = useState<Filter>("todos");

  const filters = useMemo<Filter[]>(() => {
    const categories = new Set(projects.map((project) => project.category));
    return ["todos", ...Array.from(categories)];
  }, [projects]);

  const visible = useMemo(
    () =>
      filter === "todos"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  return { filter, setFilter, filters, visible };
}
