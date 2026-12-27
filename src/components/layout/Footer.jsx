import Link from "next/link";
import Reveals from "@/components/effects/Reveals";
import Monogram from "@/components/ui/Monogram";
import { driveArchive, navigation, site } from "@/data/site";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden border-t border-line bg-wine">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_120%,rgba(163,60,39,0.35),transparent_70%)]"
      />
      <div className="container-x relative pb-8 pt-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-4">
            <Monogram className="h-8 w-auto text-cream" />
            <p className="max-w-[16rem] font-heading text-xs uppercase leading-relaxed tracking-[0.22em] text-muted">
              {site.tagline}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-8 lg:justify-end">
            {[...navigation, { label: "All work", href: "/work" }].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 min-w-11 items-center whitespace-nowrap font-heading text-xs uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-ember"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {!driveArchive.hidden && (
            <li>
              <a
                href={driveArchive.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center whitespace-nowrap font-heading text-xs uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-ember"
              >
                Drive archive
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            )}
          </ul>
        </div>

        {/* Oversized wordmark — same heavy Bodoni cut as the hero, fading out as it leaves the frame */}
        <div aria-hidden="true" className="pointer-events-none relative mt-10 h-[clamp(4.5rem,15vw,15rem)] select-none overflow-hidden">
          <p
            data-rise
            translate="no"
            className="bg-[linear-gradient(180deg,rgba(248,229,203,0.16),rgba(248,229,203,0)_78%)] bg-clip-text text-center font-display font-black leading-[0.8] tracking-[-0.045em] text-transparent text-[clamp(5rem,21vw,20rem)]"
            style={{ fontVariationSettings: '"opsz" 11' }}
          >
            Nandhu
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 font-heading text-[0.7rem] uppercase tracking-[0.2em] text-muted sm:flex-row sm:justify-between">
          <p>© {year} Nandhu. All rights reserved.</p>
          <p>Visual Creator &amp; Motion Designer</p>
        </div>
      </div>
      {/* footer has its own scoped motion controller (it sits outside <main>) */}
      <Reveals />
    </footer>
  );
}
