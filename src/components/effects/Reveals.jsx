"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// GSAP writes inline `translate/rotate/scale: none` alongside `transform`. Tailwind v4's
// hover utilities (scale-*, translate-*) use those individual properties, so all four
// must be cleared after a reveal or the CSS hover states are silently overridden.
const CLEAR_TRANSFORMS = "transform,translate,rotate,scale";

/**
 * Page-level scroll motion. A deliberately small vocabulary, each with a job:
 *
 *  [data-reveal-lines]  headline lines rise out of their masks; a [data-hl-bar]
 *                       inside wipes in afterwards (emphasis lands after the words)
 *  [data-reveal]        grouped items (cards, steps) rise in once, batched + staggered.
 *                       Opacity only (never visibility) so links stay in the tab order.
 *  [data-reveal-clip]   media is uncovered by a clip wipe while the image settles from a zoom
 *  [data-drift]         background glows drift slowly with scroll (depth, no content movement)
 *  [data-parallax="n"]  controlled vertical parallax, n = strength in %
 *  [data-rise]          rises into place once as it enters (footer wordmark)
 *  [data-portrait-reveal] About: disc grows, portrait rises into it, arc draws
 *  [data-timeline]      Process: rail fills with scroll; each [data-step] lights up as it's reached
 *  [data-reveal-skip]   opt a subtree out
 *
 * Transform/opacity only, except the one-off clip wipes. will-change lives only
 * for a tween's duration. Queries are scoped to this component's parent (the
 * page's <main>) because Next keeps visited routes mounted but hidden.
 */
export default function Reveals() {
  const marker = useRef(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !marker.current) return;
    const scope = marker.current.parentElement;
    const $ = (sel) => gsap.utils.toArray(sel, scope).filter((el) => !el.closest("[data-reveal-skip]"));

    // Headlines ---------------------------------------------------------------
    $("[data-reveal-lines]").forEach((el) => {
      const lines = el.querySelectorAll("[data-line]");
      if (!lines.length) return;
      const bars = el.querySelectorAll("[data-hl-bar]");
      gsap.set(lines, { yPercent: 110 });
      if (bars.length) gsap.set(bars, { scaleX: 0 });
      const tl = gsap.timeline({ paused: true });
      tl.to(lines, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: "expo.out" });
      if (bars.length) tl.to(bars, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, 0.35);
      ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
    });

    // Grouped items ----------------------------------------------------------
    const items = $("[data-reveal]");
    if (items.length) gsap.set(items, { opacity: 0, y: 32 });
    ScrollTrigger.batch(items, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out", overwrite: true, clearProps: CLEAR_TRANSFORMS }),
    });

    // Media clip wipes ------------------------------------------------------------
    $("[data-reveal-clip]").forEach((el) => {
      const img = el.querySelector("img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      tl.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0% round 10px)" },
        { clipPath: "inset(0% 0% 0% 0% round 10px)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath" }
      );
      if (img) tl.from(img, { scale: 1.18, duration: 1.6, ease: "expo.out", clearProps: CLEAR_TRANSFORMS }, 0.1);
    });

    // Background drift + parallax --------------------------------------------------
    $("[data-drift]").forEach((el) => {
      gsap.fromTo(el, { yPercent: -6 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 },
      });
    });
    $("[data-parallax]").forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || 10;
      gsap.fromTo(el, { yPercent: -amt / 2 }, {
        yPercent: amt / 2, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });
    // played once on entry (not scrubbed): a scrub ending at "bottom bottom" can be
    // unreachable for elements near the very end of the page, leaving them half-risen
    $("[data-rise]").forEach((el) => {
      gsap.from(el, {
        yPercent: 35, opacity: 0, duration: 1.4, ease: "expo.out", clearProps: CLEAR_TRANSFORMS,
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      });
    });

    // About portrait -------------------------------------------------------------------
    $("[data-portrait-reveal]").forEach((el) => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true }, defaults: { ease: "expo.out" } });
      tl.from(q("[data-disc]"), { scale: 0.82, opacity: 0, duration: 1.3 })
        .from(q("[data-figure]"), { yPercent: 14, opacity: 0, duration: 1.4 }, 0.2)
        .from(q("[data-arc]"), { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut" }, 0.3)
        .from(q("[data-bracket]"), { opacity: 0, x: -10, y: -10, duration: 0.9 }, 0.8);
    });

    // Process timeline progression --------------------------------------------------------
    // Desktop: steps share one row, so a rail fills with scroll and steps light up at
    // fractions of it. Stacked layouts: each step lights up when it reaches the reading line.
    const mm = gsap.matchMedia();
    $("[data-timeline]").forEach((el) => {
      const rail = el.querySelector("[data-rail-fill]");
      const steps = gsap.utils.toArray(el.querySelectorAll("[data-step]"));
      el.setAttribute("data-timeline-armed", "");
      const light = (step) => ({
        onEnter: () => step.classList.add("is-active"),
        onLeaveBack: () => step.classList.remove("is-active"),
      });
      mm.add("(min-width: 1024px)", () => {
        const range = { trigger: el, start: "top 78%", end: "bottom 50%" };
        if (rail) gsap.fromTo(rail, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...range, scrub: 0.6 } });
        steps.forEach((step, i) =>
          ScrollTrigger.create({
            trigger: el,
            // same scroll range as the rail: step i lights at i/n of the way along it
            start: () => `top+=${(i / steps.length) * (el.offsetHeight + window.innerHeight * 0.28)} 78%`,
            ...light(step),
          })
        );
      });
      mm.add("(max-width: 1023px)", () => {
        steps.forEach((step) => ScrollTrigger.create({ trigger: step, start: "top 72%", ...light(step) }));
      });
    });

    // Fonts/images can shift layout after load — refresh trigger positions once each.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      gsap.utils.toArray("[data-timeline-armed]", scope).forEach((el) => el.removeAttribute("data-timeline-armed"));
    };
  });

  return <span ref={marker} hidden />;
}
