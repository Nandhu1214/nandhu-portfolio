import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { getSiteUrl } from "@/lib/site-url";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveals from "@/components/effects/Reveals";
import RevealText from "@/components/effects/RevealText";
import WorkGrid, { WorkFilters, WorkList } from "@/components/work/WorkGrid";
import { projects } from "@/data/projects";
import { services } from "@/data/content";
import { driveArchive } from "@/data/site";

export const metadata = {
  title: "All Work — 3D, 2D Motion & AI Video Projects",
  description:
    "Browse every project by Nandhu: 3D product and technical animation, 2D motion explainers, kinetic typography, logo animation and AI-assisted video.",
  ...(getSiteUrl() ? { alternates: { canonical: "/work" } } : {}),
  openGraph: { url: "/work", title: "All Work | Nandhu", type: "website" },
};

// Only what a card needs crosses to the client.
const cards = projects.map(({ slug, title, category, duration, thumbnail, thumbnailAlt, video, services: tags }) => ({
  slug,
  title,
  category,
  duration,
  thumbnail,
  thumbnailAlt,
  video: video?.src ? { src: video.src, webm: video.webm } : null,
  services: tags,
}));

const filters = [
  { id: "all", label: "All", count: cards.length },
  ...services.map((s) => ({ id: s.id, label: s.title, count: cards.filter((c) => c.services.includes(s.id)).length })),
];

export default function WorkIndexPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative isolate min-h-screen overflow-hidden bg-wine pb-24 lg:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70vh] bg-[radial-gradient(70%_60%_at_20%_0%,rgba(163,60,39,0.4),transparent_70%)]"
        />
        <header className="container-x pt-[calc(var(--nav-h)+56px)] lg:pt-[calc(var(--nav-h)+80px)]">
          <span aria-hidden="true" className="mb-6 block h-px w-16 bg-burnt" />
          <RevealText
            as="h1"
            className="heading-xl text-[clamp(2.8rem,9vw,5.5rem)]"
            lineClassName="whitespace-nowrap"
            lines={["All", { text: "work.", highlight: true }]}
          />
          <p className="mt-6 max-w-[36rem] text-pretty text-[1.05rem] leading-relaxed text-cream/85">
            Every film in one place: 3D, 2D motion and AI-assisted pieces. Filter by service, or open any project to watch it.
          </p>
          <a
            href={driveArchive.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-medium text-cream/80 transition-colors hover:text-ember"
          >
            <ArrowUpRight
              aria-hidden="true"
              className="size-7 text-ember transition-transform duration-500 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.25}
            />
            {driveArchive.label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </header>

        <section aria-labelledby="work-list-title" data-reveal-skip className="container-x mt-12 lg:mt-16">
          <h2 id="work-list-title" className="sr-only">
            Projects
          </h2>
          <Suspense
            fallback={
              <>
                <WorkFilters filters={filters} active="all" />
                <div className="mt-12">
                  <WorkList items={cards} />
                </div>
              </>
            }
          >
            <WorkGrid projects={cards} filters={filters} />
          </Suspense>
        </section>
        <Reveals />
      </main>
      <Footer />
    </>
  );
}
