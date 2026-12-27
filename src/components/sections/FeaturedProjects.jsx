import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import RevealText from "@/components/effects/RevealText";
import { featuredProjects, projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line bg-wine py-16 lg:py-14">
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -inset-y-[8%] inset-x-0 bg-[radial-gradient(60%_60%_at_0%_0%,rgba(89,28,24,0.6),transparent_70%)]"
      />
      <div className="container-x relative grid gap-10 lg:grid-cols-[minmax(210px,0.75fr)_4fr] lg:gap-10 xl:gap-12">
        <div className="lg:pt-4">
          <div>
            <span aria-hidden="true" className="mb-6 block h-px w-16 bg-burnt" />
            <RevealText
              as="h2"
              id="work-title"
              className="heading-xl text-[clamp(2.3rem,9vw,3.4rem)] lg:text-[clamp(2.2rem,3.1vw,3.1rem)]"
              lineClassName="whitespace-nowrap"
              lines={["Featured", "Projects"]}
            />
            {/* the reference's orange ↗ under the title is the way into the full archive */}
            <Link
              href="/work"
              className="group mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-medium text-cream/80 transition-colors hover:text-ember"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="size-7 text-ember transition-transform duration-500 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.25}
              />
              All work ({projects.length})
            </Link>
          </div>
        </div>

        {/* mobile: swipeable rail · tablet: 2×2 · desktop: 4 across */}
        <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-2 sm:mx-auto sm:grid sm:max-w-[42rem] sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:max-w-none lg:grid-cols-4 lg:gap-x-5">
          {featuredProjects.map((p) => (
            <li key={p.slug} className="w-[68%] shrink-0 snap-start sm:w-auto" data-reveal>
              <ProjectCard project={p} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 320px, 68vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
