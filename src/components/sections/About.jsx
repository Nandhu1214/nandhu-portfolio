import Image from "next/image";
import RevealText from "@/components/effects/RevealText";
import { about } from "@/data/content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden border-t border-line bg-[#3a120e] pt-20 lg:pt-0">
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -inset-y-[8%] inset-x-0 -z-10 bg-[radial-gradient(55%_100%_at_18%_60%,rgba(150,40,30,0.7),transparent_70%),radial-gradient(45%_80%_at_95%_70%,rgba(163,60,39,0.35),transparent_70%),linear-gradient(180deg,#2c0d0a,#4a150f)]"
      />

      {/* decorative camera — wide screens only */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-4 bottom-0 top-[6%] -z-10 hidden w-[24%] xl:block" data-reveal>
        <div className="relative h-full w-full" data-parallax="12">
          <Image
            src={about.decoration}
            alt=""
            fill
            sizes="30vw"
            className="object-contain object-right-bottom [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,black_30%),linear-gradient(180deg,transparent_18%,black_34%)]"
          />
        </div>
      </div>

      <div className="container-x grid items-center gap-12 lg:min-h-[440px] lg:grid-cols-[0.95fr_1.1fr] lg:gap-14 xl:grid-cols-[0.85fr_1.15fr_0.4fr]">
        {/* circular portrait with the head breaking the frame */}
        <div className="relative mx-auto w-full max-w-[420px] self-end lg:-mb-[14%] lg:mx-0 lg:max-w-[480px]" data-portrait-reveal>
          <span aria-hidden="true" data-bracket className="absolute -left-2 -top-6 h-8 w-12 border-l border-t border-burnt" />
          <div className="relative aspect-square" data-parallax="6">
            <div data-disc className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#a33c27_0%,#6b1d17_45%,#3a110d_100%)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]" />
            {/* left-hand arc around the disc; pathLength=1 lets the reveal draw it via stroke-dashoffset */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -left-[4%] top-[2%] h-[96%] w-[96%] overflow-visible">
              <path
                data-arc
                d="M29.3 94.4 A49 49 0 0 1 29.3 5.6"
                fill="none"
                stroke="rgb(163 60 39 / 0.65)"
                strokeWidth="1.25"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="0"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {/* Head breaks out above the circle; shoulders are clipped to it.
                Mask = (everything above the circle's centre line) ∪ (the circle). */}
            <div
              className="absolute inset-x-[6%] bottom-[6%] top-[-9.84%]"
              style={{
                maskImage:
                  "linear-gradient(to bottom, #000 57.6%, transparent 57.6%), radial-gradient(circle closest-side at 50% 57.6%, #000 99.4%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 57.6%, transparent 57.6%), radial-gradient(circle closest-side at 50% 57.6%, #000 99.4%, transparent 100%)",
              }}
            >
              <Image
                src={about.portrait}
                alt={about.portraitAlt}
                data-figure
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                quality={85}
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="relative lg:py-12">
          <p className="eyebrow mb-5">
            {about.eyebrow}
          </p>
          <RevealText
            as="h2"
            id="about-title"
            className="heading-xl text-[clamp(1.75rem,7.6vw,3rem)] leading-[1.04] lg:text-[clamp(2.4rem,3.35vw,3.4rem)]"
            lineClassName="whitespace-nowrap"
            lines={[about.headline[0], { text: about.headline[1], highlight: true }]}
          />
          <p className="mt-6 max-w-[31rem] text-pretty text-[1.05rem] leading-relaxed text-cream/90 lg:text-[1.15rem]">
            {about.body}
          </p>
          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Disciplines">
            {about.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-cream/45 px-5 py-2 font-heading text-[0.95rem] font-medium text-cream transition-colors hover:border-ember hover:text-ember"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
