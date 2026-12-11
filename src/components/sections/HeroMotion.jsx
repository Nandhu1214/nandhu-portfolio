"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Client-only motion layer for the hero. The hero's markup stays a Server
 * Component and arrives here as `children`; this component only owns the
 * <section> ref and the GSAP work (entrance timeline, scroll parallax, pointer drift).
 * Transform/opacity only — no filter animation — per GSAP performance guidance.
 */
export default function HeroMotion({ children, ...sectionProps }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const fades = q("[data-hero-fade]");
      if (prefersReducedMotion()) {
        gsap.set(fades, { opacity: 1 });
        return;
      }

      // Wordmark letters rise inside a line mask. The mask is removed once the
      // reveal finishes so the Didone's tall serifs are never clipped at rest.
      const split = SplitText.create(q("[data-wordmark]")[0], {
        type: "chars,lines",
        charsClass: "inline-block",
        mask: "lines",
      });

      // Reveal the CSS-hidden elements first so from() tweens capture opacity 1 as their end state.
      gsap.set(fades, { opacity: 1 });

      /*  Entrance, in reading order (≈2.4 s):
          1 background  2 wordmark  3 portrait  4 headline  5 description  6 CTAs  7 specialisations  */
      gsap
        .timeline({ defaults: { ease: "expo.out" }, delay: 0.1 })
        .from(q("[data-hero-bg]"), { opacity: 0, duration: 0.9, ease: "power2.out" }, 0)
        .from(q("[data-glow]"), { opacity: 0, scale: 0.92, duration: 1.8, ease: "power2.out" }, 0.1)
        .from(split.chars, { yPercent: 105, duration: 1.15, stagger: 0.055, onComplete: () => split.revert() }, 0.2)
        .from(q("[data-portrait]"), { opacity: 0, scale: 1.08, y: 30, duration: 1.4, ease: "power3.out" }, 0.5)
        .from(q("[data-ribbon]"), { opacity: 0, x: 60, duration: 1.6 }, 0.7)
        .from(q("[data-hl-line]"), { yPercent: 110, duration: 1, stagger: 0.07 }, 0.75)
        .from(q("[data-hl-bar]"), { scaleX: 0, duration: 0.8, ease: "expo.inOut" }, 1.05)
        .from(q("[data-hl-accent]"), { yPercent: 110, duration: 0.9 }, 1.2)
        .from(q("[data-hero-desc]"), { y: 20, opacity: 0, duration: 0.9, ease: "power3.out" }, 1.3)
        .from(q("[data-hero-ctas] > *"), { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 1.45)
        .from(q("[data-hero-label]"), { y: 14, opacity: 0, duration: 0.9, ease: "power3.out" }, 1.0)
        .from(q("[data-hero-spec]"), { x: 22, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" }, 1.55);

      // Desktop-only depth: scrubbed parallax + pointer drift (quickTo reuses one tween per axis)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 1 };
        gsap.to(q("[data-wordmark-wrap]"), { yPercent: 22, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-portrait-wrap]"), { yPercent: 7, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-hero-copy]"), { yPercent: -10, opacity: 0.2, ease: "none", scrollTrigger: st });

        const portraitX = gsap.quickTo(q("[data-portrait-wrap]"), "x", { duration: 1.2, ease: "power3" });
        const wordmarkX = gsap.quickTo(q("[data-wordmark-wrap]"), "x", { duration: 1.6, ease: "power3" });
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          portraitX(nx * -14);
          wordmarkX(nx * 22);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => {
        mm.revert();
        split.revert(); // no-op if the timeline already reverted it
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} {...sectionProps}>
      {children}
    </section>
  );
}
