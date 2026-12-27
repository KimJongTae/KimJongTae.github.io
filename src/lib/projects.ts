import type { Category, Project } from "@/lib/types";

export type Filter = Category | "all";

export function matchesCategory(
  project: Pick<Project, "category">,
  filter: Filter
): boolean {
  return filter === "all" || project.category === filter;
}

export function countByCategory(
  projects: readonly Pick<Project, "category">[]
): Record<Filter, number> {
  const counts: Record<Filter, number> = {
    all: projects.length,
    salesforce: 0,
    erp: 0,
    etc: 0,
  };
  for (const { category } of projects) counts[category] += 1;
  return counts;
}
