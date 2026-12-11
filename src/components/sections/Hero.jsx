import Image from "next/image";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import Button, { Magnetic } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import HeroRibbon from "@/components/effects/HeroRibbon";
import HeroMotion from "@/components/sections/HeroMotion";
import { specializations } from "@/data/site";

const PORTRAIT = "/images/profile/nandhu-cutout.webp";

const HEADLINE = ["Cinematic", "3D & 2D", "videos that", "bring"];

/** Server Component: all hero markup. Motion is layered on by <HeroMotion>. */
export default function Hero() {
  return (
    <HeroMotion
      id="top"
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-burgundy lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[740px]"
    >
      {/* ---------- Atmosphere ---------- */}
      <div aria-hidden="true" data-hero-bg data-hero-fade className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_35%,#5a1d15_0%,#3a140f_45%,#210b09_100%)]" />
        {/* warm diagonal key light, echoing the light in the portrait */}
        <div
          data-glow
          className="absolute -left-[20%] -top-[30%] h-[120%] w-[70%] rotate-[28deg] bg-[linear-gradient(90deg,transparent,rgba(232,121,72,0.42)_45%,rgba(232,121,72,0.1)_70%,transparent)] blur-3xl"
        />
        <div
          data-glow
          className="absolute left-1/2 top-[20%] h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(163,60,39,0.55),transparent)] blur-2xl"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-wine/70" />
      </div>

      {/* ---------- Stage: wordmark + ribbon + portrait ---------- */}
      <div className="relative h-[clamp(470px,132vw,620px)] sm:h-[clamp(620px,100vw,820px)] lg:absolute lg:inset-0 lg:h-auto">
        <div
          data-wordmark-wrap
          className="absolute inset-x-0 top-[calc(var(--nav-h)+8px)] lg:top-[calc(var(--nav-h)+10px)]"
        >
          <div className="container-x">
            <p
              data-wordmark
              translate="no"
              data-hero-fade
              aria-hidden="true"
              className="select-none whitespace-nowrap text-center font-display font-black leading-[0.8] tracking-[-0.045em] text-cream text-[clamp(4.4rem,22vw,12rem)] sm:text-[min(19.5vw,13rem)] lg:text-left lg:text-[min(19.4vw,28svh)] xl:text-[min(21vw,20.5rem,33svh)]"
              style={{ fontVariationSettings: '"opsz" 11' }}
            >
              Nandhu
            </p>
          </div>
        </div>

        <div data-ribbon data-hero-fade className="absolute -right-[12%] top-[18%] hidden h-[72%] w-[62%] md:block lg:-right-[6%] lg:top-[18%] lg:w-[50%]">
          <HeroRibbon className="relative h-full w-full" />
        </div>

        <div
          data-portrait-wrap
          className="absolute bottom-0 left-1/2 aspect-square h-[86%] -translate-x-1/2 sm:h-[84%] lg:bottom-auto lg:left-[50.5%] lg:top-[3.5%] lg:h-[88%]"
        >
          <div
            data-portrait
            data-hero-fade
            className="relative h-full w-full [--portrait-fade:30%] lg:[--portrait-fade:14%]"
            style={{
              // soften the hard crop where the photo's shoulders meet the frame edge
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to top, transparent 0%, #000 var(--portrait-fade))",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 13%, #000 87%, transparent 100%), linear-gradient(to top, transparent 0%, #000 var(--portrait-fade))",
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src={PORTRAIT}
              alt="Nandhu — visual creator and motion designer"
              fill
              preload
              fetchPriority="high"
              quality={90}
              sizes="(min-width: 1024px) 60vw, (min-width: 640px) 85vw, 130vw"
              className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(20,6,4,0.55)]"
            />
            {/* subtle warm rim grade, masked to the cutout so the background is untouched */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-soft-light"
              style={{
                WebkitMaskImage: `url(${PORTRAIT})`,
                maskImage: `url(${PORTRAIT})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskPosition: "bottom",
                maskPosition: "bottom",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                background:
                  "linear-gradient(105deg, rgba(232,121,72,0.55) 0%, rgba(232,121,72,0) 38%, rgba(33,11,9,0) 62%, rgba(33,11,9,0.55) 100%)",
              }}
            />
          </div>
        </div>

        {/* blend portrait into the section below */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[16%] bg-gradient-to-b from-transparent to-wine/80 lg:block" />

        {/* small right-hand label (tablet / mobile placement) */}
        <p
          data-hero-fade
          data-hero-label
          className="absolute bottom-[30%] right-[var(--gutter)] font-heading text-[0.7rem] font-medium uppercase leading-[1.45] tracking-[0.22em] text-cream/90 sm:text-xs lg:hidden"
        >
          Visual
          <br />
          Creator
          <br />&amp; Motion
          <br />
          Designer
        </p>
      </div>

      {/* ---------- Copy ---------- */}
      <div className="relative z-10 lg:absolute lg:inset-0 lg:pt-[var(--nav-h)]">
        <div className="container-x -mt-14 grid gap-12 pb-16 sm:-mt-20 md:grid-cols-[1.25fr_1fr] md:gap-10 lg:mt-0 lg:h-full lg:grid-cols-12 lg:pb-0">
          <div data-hero-copy className="lg:col-span-4 lg:self-end lg:pb-[clamp(28px,5.5vh,64px)]">
            <h1
              id="hero-title"
              data-hero-fade
              className="heading-xl relative text-[clamp(2.35rem,10.5vw,3.3rem)] [text-shadow:0_2px_28px_rgb(20_6_4/0.55)] lg:[text-shadow:none] text-cream md:text-[3.2rem] lg:text-[clamp(2.3rem,min(3.8vw,6.1svh),4.1rem)] xl:text-[clamp(2.3rem,min(4.05vw,6.1svh),4.1rem)]"
            >
              <span className="sr-only">Nandhu — </span>
              <ArrowDownRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="absolute -left-1 top-1 hidden size-7 -translate-x-full text-ember xl:block"
              />
              {HEADLINE.map((line) => (
                <span key={line} className="split-mask block">
                  <span data-hl-line className="block">
                    {line}
                  </span>
                </span>
              ))}
              <span className="relative mt-1 inline-block">
                <span
                  data-hl-bar
                  aria-hidden="true"
                  className="absolute inset-x-[-0.12em] inset-y-[0.04em] origin-left -skew-x-[10deg] bg-[linear-gradient(100deg,#8f2f1f,#a33c27_55%,#b9472c)] shadow-[0_12px_30px_-12px_rgba(0,0,0,0.7)]"
                />
                <span className="split-mask relative block">
                  <span data-hl-accent className="block -skew-x-[6deg] px-[0.06em]">
                    Ideas to life.
                  </span>
                </span>
              </span>
            </h1>

            <p data-hero-desc data-hero-fade className="mt-6 max-w-[22rem] text-[1rem] leading-relaxed text-cream/85 lg:max-w-[21.5rem] lg:text-[1.05rem]">
              I create high-quality 3D animations, 2D motion graphics, and AI-assisted videos for
              brands, creators and businesses.
            </p>

            <div data-hero-ctas data-hero-fade className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic><Button href="#work">View my work</Button></Magnetic>
              <Magnetic><Button href="#contact" variant="outline" icon={MessageCircle}>
                Let’s talk
              </Button></Magnetic>
            </div>
          </div>

          {/* right rail */}
          <div className="flex flex-col justify-between lg:col-span-3 lg:col-start-10 lg:pb-[clamp(28px,5.5vh,64px)] lg:pt-[clamp(40px,7vh,84px)]">
            <div data-hero-label data-hero-fade className="hidden justify-end lg:flex">
              <p className="font-heading text-[1.1rem] font-medium uppercase leading-[1.38] tracking-[0.1em] text-cream xl:text-[1.25rem]">
                Visual
                <br />
                Creator
                <br />
                &amp; Motion
                <br />
                Designer
                <span className="mt-4 block h-px w-16 bg-cream/60" />
              </p>
            </div>

            <div className="md:pt-2 lg:ml-auto lg:w-full lg:max-w-[18rem]">
              <p data-hero-spec data-hero-fade className="eyebrow mb-3 text-[0.7rem] font-bold text-cream/80">
                Specializing in
              </p>
              <ul className="grid grid-cols-2 gap-x-6 border-t border-line md:grid-cols-1">
                {specializations.map((s) => (
                  <li
                    key={s.label}
                    data-hero-spec
                    data-hero-fade
                    className="flex items-center gap-4 border-b border-line py-3.5 font-heading text-[0.9rem] font-medium text-cream lg:py-[1.1rem] lg:text-[1.05rem]"
                  >
                    <Icon name={s.icon} className="size-6 shrink-0 text-cream/90 lg:size-7" strokeWidth={1.4} />
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </HeroMotion>
  );
}
