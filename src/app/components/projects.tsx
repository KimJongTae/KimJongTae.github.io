"use client";

import { useState } from "react";
import { DateRange } from "@/components/ui/date-range";
import { CATEGORY_LABELS } from "@/data/resume-data";
import { countByCategory, type Filter, matchesCategory } from "@/lib/projects";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS = [["all", "전체"], ...Object.entries(CATEGORY_LABELS)] as [
  Filter,
  string,
][];

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = countByCategory(projects);

  return (
    <>
      <fieldset className="flex flex-wrap gap-2 print:hidden">
        <legend className="sr-only">프로젝트 분류</legend>
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn(
              "h-9 rounded-full border px-3.5 text-sm transition-colors",
              filter === key
                ? "border-foreground bg-foreground text-background"
                : "text-body hover:bg-muted hover:text-foreground"
            )}
          >
            {label} <span className="tabular-nums">{counts[key]}</span>
          </button>
        ))}
      </fieldset>
      <ul className="divide-y">
        {projects.map((project) => (
          <li
            key={`${project.start}-${project.title}`}
            data-project={project.category}
            data-filtered-out={!matchesCategory(project, filter)}
            className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[1fr_auto] print:break-inside-avoid print:grid-cols-[1fr_auto] print:gap-y-0 print:py-[3px]"
          >
            <h3 className="text-[15px] font-medium leading-snug print:text-[10.5px]">
              {project.title}
            </h3>
            <DateRange start={project.start} end={project.end} />
            <p className="text-[13px] text-body sm:col-span-2 print:col-span-2 print:text-[9.5px] print:leading-tight">
              {project.client} · {project.role} · {project.tech}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
