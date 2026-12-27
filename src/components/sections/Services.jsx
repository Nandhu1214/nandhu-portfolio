import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading, { Rule } from "@/components/ui/SectionHeading";
import { services } from "@/data/content";
import { projects } from "@/data/projects";

/**
 * One shared hover rhythm (timing, border, title, arrow) with a move per discipline:
 * 3D pushes in with a slight tilt (a camera move), 2D slides sideways (layers),
 * AI brightens and saturates (generation lighting up).
 */
const IMAGE_HOVER = {
  "3d": "group-hover:scale-[1.09] group-hover:-rotate-[1.2deg]",
  "2d": "group-hover:scale-[1.07] group-hover:-translate-x-[3%]",
  ai: "group-hover:scale-[1.05] group-hover:brightness-125 group-hover:saturate-[1.35]",
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative border-t border-line bg-burgundy py-16 lg:py-14">
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -inset-y-[8%] inset-x-0 bg-[radial-gradient(50%_70%_at_100%_100%,rgba(163,60,39,0.25),transparent_70%)]"
      />
      <div className="container-x relative grid gap-10 lg:grid-cols-[minmax(210px,0.75fr)_4fr] lg:gap-10 xl:gap-12">
        <SectionHeading eyebrow="Services" id="services-title" lines={["What", "I create."]} className="lg:pt-6">
          <Rule />
        </SectionHeading>

        <ul className="grid gap-5 md:grid-cols-3 md:gap-4 xl:gap-5">
          {services.map((s) => {
            // no films for this service yet → take the visitor to the contact section instead
            const hasWork = projects.some((p) => p.services.includes(s.id));
            return (
            <li key={s.id} data-reveal>
              <Link
                href={hasWork ? `/work?service=${s.id}` : "#contact"}
                className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-cream/20 bg-[linear-gradient(180deg,rgba(89,28,24,0.55),rgba(33,11,9,0.9))] shadow-[inset_0_1px_0_rgba(248,229,203,0.08)] transition-[border-color,transform,box-shadow] duration-500 ease-cinematic hover:-translate-y-1 hover:border-ember/50 hover:shadow-[0_30px_60px_-30px_rgba(163,60,39,0.6)]">
                <div data-reveal-clip className="relative aspect-[16/9] overflow-hidden md:aspect-[4/3] lg:aspect-[2.2/1]">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 768px) 28vw, 100vw"
                    quality={85}
                    className={`object-cover transition-[transform,filter] duration-[1200ms] ease-cinematic ${IMAGE_HOVER[s.id] ?? "group-hover:scale-[1.06]"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#2a0e0b]" />
                </div>
                <div className="relative flex flex-1 flex-col px-6 pb-5 pt-3 lg:px-6">
                  <h3 className="relative font-heading text-[1.15rem] font-bold uppercase tracking-[0.03em] text-cream transition-colors duration-500 group-hover:text-ember">
                    {s.title}
                    <ArrowUpRight className="ml-2 inline-block size-5 align-[-0.15em] text-cream/85 transition-[transform,color] duration-500 ease-cinematic group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember" strokeWidth={1.75} aria-hidden="true" />
                  </h3>
                  <span aria-hidden="true" className="mt-2.5 block h-px w-12 origin-left scale-x-0 bg-ember transition-transform duration-700 ease-cinematic group-hover:scale-x-100" />
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-muted transition-colors duration-500 group-hover:text-cream/85">
                    {s.text}
                    <span className="sr-only">{hasWork ? " See related work." : " Enquire about this service."}</span>
                  </p>
                </div>
              </Link>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
