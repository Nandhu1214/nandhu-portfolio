import { Suspense, ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Reveals from "@/components/effects/Reveals";
import RevealText from "@/components/effects/RevealText";
import ProjectVideo from "@/components/projects/ProjectVideo";
import Button, { Magnetic } from "@/components/ui/Button";
import { projects, getProject, getAdjacentProject } from "@/data/projects";
import { projectCta, site } from "@/data/site";
import { getSiteUrl, jsonLdScript } from "@/lib/site-url";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    ...(getSiteUrl() ? { alternates: { canonical: `/work/${project.slug}` } } : {}),
    openGraph: {
      title: `${project.title} | Nandhu`,
      type: "article",
      description: project.summary,
      url: `/work/${project.slug}`,
      // JPEG 1200×630 share cards (public/og) — WebP previews are not rendered everywhere
      images: [{ url: `/og/${project.slug}.jpg`, width: 1200, height: 630, alt: project.thumbnailAlt }],
    },
  };
}

/**
 * Static shell (nav, footer, backdrop) renders immediately; the slug-dependent
 * content awaits `params` inside <Suspense>, so client navigation is instant.
 */
export default function ProjectPage({ params }) {
  return (
    <>
      <Navbar />
      <main id="main" className="relative isolate overflow-hidden bg-wine">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90vh] bg-[radial-gradient(70%_60%_at_30%_0%,rgba(163,60,39,0.45),transparent_70%),radial-gradient(50%_50%_at_100%_10%,rgba(89,28,24,0.8),transparent_70%)]"
        />
        <Suspense fallback={<ProjectSkeleton />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

/** Vertical (Shorts) films sit in a centred column that fits the screen height. */
const VERTICAL_FILM = "mx-auto w-full max-w-[clamp(280px,44svh,420px)]";

/** Same footprint as the real header + film, so nothing shifts when content arrives. */
function ProjectSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project…" className="container-x pt-[calc(var(--nav-h)+48px)] lg:pt-[calc(var(--nav-h)+72px)]">
      <div className="h-4 w-28 rounded bg-cream/10" />
      <div className="mt-8 h-[clamp(5rem,14vw,12rem)] max-w-[52rem] rounded bg-cream/[0.06]" />
      <div className={`mt-12 aspect-[9/16] rounded-[12px] bg-cream/[0.04] lg:mt-16 ${VERTICAL_FILM}`} />
    </div>
  );
}

async function ProjectContent({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getAdjacentProject(slug);
  const index = projects.findIndex((p) => p.slug === slug);

  const base = getSiteUrl();
  const abs = (path) => (base ? `${base}${path}` : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": project.video ? "VideoObject" : "CreativeWork",
        name: project.title,
        description: project.summary,
        genre: project.category,
        image: abs(project.thumbnail),
        ...(project.video
          ? {
              thumbnailUrl: abs(project.thumbnail),
              uploadDate: project.video.uploadDate,
              duration: `PT${project.duration.replace(":", "M")}S`,
              ...(project.video.youtubeId
                ? { embedUrl: `https://www.youtube-nocookie.com/embed/${project.video.youtubeId}` }
                : { contentUrl: abs(project.video.src) }),
            }
          : {}),
        creator: { "@type": "Person", name: site.name },
        ...(project.year ? { dateCreated: String(project.year) } : {}),
        ...(base ? { url: abs(`/work/${project.slug}`) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", ...(base ? { item: abs("/") } : {}) },
          { "@type": "ListItem", position: 2, name: "Work", ...(base ? { item: abs("/work") } : {}) },
          { "@type": "ListItem", position: 3, name: project.title },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      {/* Header */}
        <header className="container-x pt-[calc(var(--nav-h)+48px)] lg:pt-[calc(var(--nav-h)+72px)]">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-cream"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            All projects
          </Link>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow mb-4">
                Project {String(index + 1).padStart(2, "0")} · {project.category}
              </p>
              <RevealText as="h1" className="heading-xl max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)]" lines={[project.title]} />
            </div>
            <dl className="flex gap-10 font-heading text-sm">
              <div>
                <dt className="eyebrow mb-1 text-[0.6rem]">Discipline</dt>
                <dd className="text-cream">{project.discipline}</dd>
              </div>
              {project.views && (
                <div>
                  <dt className="eyebrow mb-1 text-[0.6rem]">Instagram views</dt>
                  <dd className="tabular-nums text-cream">{project.views}</dd>
                </div>
              )}
              {project.duration && (
                <div>
                  <dt className="eyebrow mb-1 text-[0.6rem]">Runtime</dt>
                  <dd className="tabular-nums text-cream">{project.duration}</dd>
                </div>
              )}
            </dl>
          </div>
        </header>

        {/* Film */}
        <section aria-label="Film" className="container-x mt-12 lg:mt-16">
          {/* same name as the card thumbnail → the thumbnail morphs into this frame on navigation */}
          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <div className={project.vertical ? VERTICAL_FILM : undefined}>
              <ProjectVideo project={project} />
            </div>
          </ViewTransition>
        </section>

        {/* Story */}
        <section aria-labelledby="overview" className="container-x mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[minmax(220px,0.8fr)_2fr] lg:gap-20">
          <div>
            <span aria-hidden="true" className="mb-5 block h-px w-14 bg-burnt" />
            <h2 id="overview" className="heading-xl text-3xl">
              Overview
            </h2>
          </div>
          <div>
            <p className="font-heading text-[clamp(1.3rem,2.2vw,1.85rem)] font-medium leading-snug text-cream">
              {project.summary}
            </p>
            {project.originalTitle && (
              <p lang="ml" className="mt-4 text-muted">
                {project.originalTitle}
              </p>
            )}
            {project.description.map((para, i) => (
              <p key={i} className="mt-6 max-w-[62ch] leading-relaxed text-cream/75">
                {para}
              </p>
            ))}
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Craft">
              {project.tools.map((t) => (
                <li key={t} className="rounded-full border border-cream/25 px-4 py-1.5 font-heading text-xs text-cream/85">
                  {t}
                </li>
              ))}
            </ul>
            {project.source && (
              <a
                href={project.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 items-center font-heading text-sm text-cream/80 underline underline-offset-4 transition-colors hover:text-ember"
              >
                {project.source.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.credits && (
              <div className="mt-8 max-w-[62ch] border-t border-line pt-5 text-xs leading-relaxed text-muted">
                {project.credits.models && (
                  <p className="mb-2">
                    3D models from Sketchfab, modified,{" "}
                    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ember">
                      CC BY 4.0
                    </a>
                    : {project.credits.models.join("; ")}.
                  </p>
                )}
                <p>{project.credits.note}</p>
              </div>
            )}
          </div>
        </section>

        {/* Creative process */}
        {project.process?.length > 0 && (
        <section aria-labelledby="process" className="container-x mt-20 lg:mt-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(220px,0.8fr)_2fr] lg:gap-20">
            <div>
              <span aria-hidden="true" className="mb-5 block h-px w-14 bg-burnt" />
              <h2 id="process" className="heading-xl text-3xl">
                Creative
                <br />
                process
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {project.process.map((step, i) => (
                <li key={step.title} className="rounded-[10px] border border-cream/10 bg-[linear-gradient(180deg,rgba(89,28,24,0.45),rgba(53,18,14,0.3))] p-6" data-reveal>
                  <span className="font-heading text-sm font-bold tabular-nums text-ember">0{i + 1}</span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-cream">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        )}

        {/* Supporting imagery */}
        {project.gallery?.length > 0 && (
          <section aria-label="Stills" className="container-x mt-20 lg:mt-28">
            <div className={project.vertical ? "grid grid-cols-2 gap-4 md:grid-cols-4" : "grid gap-4 md:grid-cols-2"}>
              {project.gallery.map((src, i) => (
                <div key={src + i} data-reveal-clip className={`relative overflow-hidden rounded-[10px] border border-cream/10 ${project.vertical ? "aspect-[9/16]" : "aspect-video"}`}>
                  <Image src={src} alt={`${project.title} — still ${i + 1}`} fill sizes={project.vertical ? "(min-width: 768px) 25vw, 50vw" : "(min-width: 768px) 50vw, 100vw"} quality={85} className="object-cover" />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted/70">Stills from the film.</p>
          </section>
        )}

        {/* Next project + CTA */}
        <section aria-label="Next project" className="container-x mt-24 pb-24 lg:mt-32 lg:pb-32">
          <div className="hairline mb-12" />
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <Link href={`/work/${next.slug}`} className="group flex items-center gap-6">
              <div className={`relative hidden shrink-0 overflow-hidden rounded-md sm:block ${next.vertical ? "aspect-[9/16] w-24" : "aspect-[16/10] w-48"}`}>
                <Image src={next.thumbnail} alt="" fill sizes="192px" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              </div>
              <div>
                <p className="eyebrow mb-2">Next project</p>
                <p className="flex items-center gap-3 font-heading text-[clamp(1.6rem,3.4vw,2.6rem)] font-bold uppercase leading-none text-cream transition-colors group-hover:text-ember">
                  {next.title}
                  <ArrowUpRight className="size-7 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
                </p>
              </div>
            </Link>
            <Magnetic><Button href={projectCta.href} size="lg">
              {projectCta.label}
            </Button></Magnetic>
          </div>
        </section>
      <Reveals />
    </>
  );
}
