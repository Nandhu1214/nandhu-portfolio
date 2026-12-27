"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProjectCard from "@/components/projects/ProjectCard";

const CARD_SIZES = "(min-width: 1024px) 19vw, (min-width: 640px) 320px, 90vw";

/** Filter chips. Each chip is a real link (URL holds the state), so it can be shared, bookmarked and opened in a new tab. */
export function WorkFilters({ filters, active }) {
  // "All" plus a single service would only repeat itself
  if (filters.length < 3) return null;
  return (
    <nav aria-label="Filter work by service" className="flex flex-wrap gap-2.5">
      {filters.map((f) => {
        const isActive = f.id === active;
        return (
          <Link
            key={f.id}
            href={f.id === "all" ? "/work" : `/work?service=${f.id}`}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-heading text-[0.9rem] font-medium transition-colors ${
              isActive ? "border-cream bg-cream text-wine" : "border-cream/35 text-cream hover:border-ember hover:text-ember"
            }`}
          >
            {f.label}
            <span className={`tabular-nums ${isActive ? "text-wine/60" : "text-muted"}`}>{f.count}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function WorkList({ items }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:max-w-[42rem] sm:grid-cols-2 lg:max-w-none lg:grid-cols-5 lg:gap-x-5">
      {items.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} sizes={CARD_SIZES} />
        </li>
      ))}
    </ul>
  );
}

/** Reads ?service= and renders the filtered archive. Rendered inside <Suspense> by the page. */
export default function WorkGrid({ projects, filters }) {
  const params = useSearchParams();
  const requested = params.get("service");
  const active = filters.some((f) => f.id === requested) ? requested : "all";
  const items = active === "all" ? projects : projects.filter((p) => p.services.includes(active));
  return (
    <>
      <WorkFilters filters={filters} active={active} />
      <p className="sr-only" aria-live="polite">
        Showing {items.length} {items.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-12">
        <WorkList items={items} />
      </div>
    </>
  );
}
