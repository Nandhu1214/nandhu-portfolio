"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Monogram from "@/components/ui/Monogram";
import Magnet from "@/components/effects/Magnet";
import { useLenis } from "@/components/effects/SmoothScroll";
import { navigation, hireCta, contact } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null); // id of the section under the reading line (home only)
  const onHome = pathname === "/";

  // On the homepage use plain hash links so Lenis can animate the scroll.
  const resolve = (href) => (onHome ? href.replace(/^\//, "") : href);

  // Mobile menu links: Lenis is paused while the menu is open, so close it first and
  // scroll on the next frames, once the menu's cleanup has restarted scrolling.
  const goFromMenu = (event, href) => {
    setOpen(false);
    const hash = resolve(href);
    if (!hash.startsWith("#")) return; // other pages: let the link navigate normally
    event.preventDefault();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (!target) return;
        if (lenis?.current) lenis.current.scrollTo(target);
        else target.scrollIntoView();
        history.pushState(null, "", hash);
      })
    );
  };

  // Active-section indicator: one IntersectionObserver against a thin reading line. State only changes when the section changes.
  useEffect(() => {
    if (!onHome) return;
    const ids = [...navigation, hireCta].map((n) => n.href.split("#")[1]).filter(Boolean);
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
        else if (window.scrollY < window.innerHeight * 0.5) setActive(null); // back in the hero
      },
      // reading line at 22% of the viewport: just below the nav, where an anchor jump
      // places a section's top, so even short bands (Process) register when navigated to
      { rootMargin: "-22% 0px -77% 0px" }
    );
    sections.forEach((el) => io.observe(el));
    // The last band (Contact) can't scroll up to the reading line; at the page end it's the active one.
    const last = sections.at(-1)?.id;
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && last) setActive(last);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [onHome]);

  const isActive = (href) => onHome && active !== null && href.endsWith(`#${active}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const instance = lenis?.current;
    instance?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      instance?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled && !open
          ? "border-b border-line bg-wine/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-x flex h-[var(--nav-h)] items-center justify-between"
      >
        <Link
          href={onHome ? "#top" : "/"}
          className="relative z-10 -ml-1 flex min-h-11 min-w-11 items-center p-1 text-cream transition-colors hover:text-ember"
          aria-label="NANDHU — home"
          onClick={() => setOpen(false)}
        >
          <Monogram className="h-8 w-auto sm:h-10" />
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={resolve(item.href)}
                  aria-current={isActive(item.href) ? "location" : undefined}
                  className="group relative inline-block py-2 font-heading text-[0.95rem] font-medium uppercase tracking-[0.04em] text-cream/75 transition-colors duration-300 hover:text-cream aria-[current=location]:text-cream"
                >
                  {item.label}
                  <span className="absolute bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ember transition-transform duration-500 ease-cinematic group-hover:origin-left group-hover:scale-x-100 group-aria-[current=location]:origin-left group-aria-[current=location]:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
          <Magnet padding={40} magnetStrength={5} maxOffset={10}>
            <Link
              href={resolve(hireCta.href)}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-cream px-6 font-heading text-[0.9rem] font-bold uppercase tracking-[0.04em] text-wine transition-colors hover:bg-[#ffeedd]"
            >
              {hireCta.label}
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Magnet>
        </div>

        <button
          type="button"
          className="relative z-10 -mr-2 inline-flex size-11 items-center justify-center rounded-full text-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-0 flex flex-col overscroll-contain bg-wine transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_0%_0%,rgba(163,60,39,0.45),transparent_60%)]"
        />
        <ul className="container-x relative mt-[calc(var(--nav-h)+4vh)] flex flex-col">
          {[...navigation, hireCta].map((item, i) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={resolve(item.href)}
                onClick={(e) => goFromMenu(e, item.href)}
                aria-current={isActive(item.href) ? "location" : undefined}
                tabIndex={open ? 0 : -1}
                className="flex items-baseline py-5 font-heading text-[2.4rem] font-bold uppercase leading-none tracking-tight text-cream transition-[transform,opacity,color] duration-700 ease-cinematic aria-[current=location]:text-ember"
                style={{
                  transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                  transform: open ? "none" : "translateY(24px)",
                  opacity: open ? 1 : 0,
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="container-x relative mt-auto pb-10">
          <p className="eyebrow mb-2">Say hello</p>
          <a href={contact.email.href} tabIndex={open ? 0 : -1} className="font-heading text-lg text-cream">
            {contact.email.display}
          </a>
        </div>
      </div>
    </header>
  );
}
