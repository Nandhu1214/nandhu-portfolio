import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import HoverPreview from "@/components/projects/HoverPreview";

/**
 * Project card. The play badge signals "open the film": clicking opens the project
 * page, where the thumbnail morphs into the film frame (shared <ViewTransition> name).
 * Hover: image zooms, the play ring fills and pulses, the title nudges forward with ↗.
 * The link is `relative` so its sr-only text is positioned inside the card; otherwise,
 * in the mobile swipe rail, off-screen sr-only spans escape the rail and widen the page.
 */
export default function ProjectCard({ project, sizes }) {
  // long films bring a short clip for the hover preview
  const preview = project.video?.preview ?? project.video;
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block rounded-[10px] outline-offset-4"
    >
      <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
        <div
          data-reveal-clip
          className={`relative overflow-hidden rounded-[10px] border border-cream/10 bg-deep-red/40 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] transition-shadow duration-700 group-hover:shadow-[0_30px_70px_-28px_rgba(163,60,39,0.55)] ${project.vertical ? "aspect-[9/16]" : "aspect-[16/10]"}`}
        >
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            fill
            sizes={sizes}
            quality={85}
            className="object-cover transition-transform duration-[1200ms] ease-cinematic group-hover:scale-[1.07]"
          />
          {preview?.src ? <HoverPreview src={preview.src} webm={preview.webm} /> : null}
          <div className="absolute inset-0 bg-gradient-to-t from-wine/45 via-transparent to-transparent transition-opacity duration-700 group-hover:opacity-40" />
          <div className="absolute inset-0 rounded-[10px] ring-1 ring-inset ring-cream/0 transition-[box-shadow] duration-500 group-hover:ring-ember/60" />

          <span className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full border border-cream/70 bg-wine/30 backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-cinematic group-hover:scale-110 group-hover:border-ember group-hover:bg-ember">
            {/* pulse ring — plays only while hovered/focused */}
            <span aria-hidden="true" className="play-pulse absolute inset-0 rounded-full border border-ember opacity-0" />
            <Play className="ml-0.5 size-4 fill-cream text-cream" strokeWidth={1.5} aria-hidden="true" />
          </span>

          {project.duration ? (
            <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full bg-wine/80 px-2.5 py-1 font-heading text-[0.72rem] font-semibold tabular-nums text-cream backdrop-blur-sm">
              {project.duration}
            </span>
          ) : null}

          <span aria-hidden="true" className="absolute right-3 top-4 -translate-y-1 font-heading text-[0.65rem] uppercase tracking-[0.22em] text-cream opacity-0 transition-[transform,opacity] duration-500 ease-cinematic group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            View project
          </span>
        </div>
      </ViewTransition>

      <div className="mt-3.5">
        <h3 className="text-balance font-heading text-[1.08rem] font-bold leading-snug text-cream transition-[color,transform] duration-500 ease-cinematic group-hover:translate-x-1 group-hover:text-ember group-focus-visible:text-ember">
          {project.title}
          {/* zero-width slot: the arrow appears on hover without reflowing the title */}
          <span aria-hidden="true" className="relative inline-block w-0">
            <ArrowUpRight
              strokeWidth={2}
              className="absolute -top-3.5 left-1.5 size-4 -translate-x-1 opacity-0 transition-[transform,opacity] duration-500 ease-cinematic group-hover:translate-x-0 group-hover:opacity-100"
            />
          </span>
        </h3>
        <p className="mt-1 text-[0.88rem] text-muted transition-colors duration-500 group-hover:text-cream/80">
          {project.category}
          {project.views ? ` · ${project.views} views` : null}
          {project.duration ? <span className="sr-only">, runtime {project.duration}</span> : null}
        </p>
      </div>
    </Link>
  );
}
