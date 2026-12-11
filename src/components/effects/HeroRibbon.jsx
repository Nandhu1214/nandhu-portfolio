"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const RibbonScene = dynamic(() => import("./RibbonScene"), { ssr: false });

const STATIC_SRC = "/images/decorative/hero-ribbon-render.webp";
const SETTLE_MS = 12000;
const AFTER_ENTRANCE_MS = 2800;

function canRun3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return false;
  if ((navigator.hardwareConcurrency || 4) < 4) return false;
  if (navigator.connection?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero sculptural ribbon.
 * Desktop + capable GPU → live R3F scene, mounted after the page is idle and
 * paused whenever the hero is off-screen, and it settles (stops moving) after
 * SETTLE_MS so the page has no endless autoplay motion. Everyone else → a static render.
 */
export default function HeroRibbon({ className = "", force3D = false }) {
  const ref = useRef(null);
  const [use3D, setUse3D] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!(force3D || canRun3D())) return;
    // Mount the WebGL scene only after the hero entrance (~2.6 s) has played: shader
    // compilation blocks the main thread and would stutter the entrance. The static
    // render is on screen meanwhile and crossfades to the live scene once it's ready.
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    const cancelIdle = window.cancelIdleCallback || clearTimeout;
    let idleId;
    const timer = setTimeout(() => {
      idleId = idle(() => setUse3D(true), { timeout: 1500 });
    }, AFTER_ENTRANCE_MS);
    return () => {
      clearTimeout(timer);
      if (idleId) cancelIdle(idleId);
    };
  }, [force3D]);

  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => setSettled(true), SETTLE_MS);
    return () => clearTimeout(id);
  }, [ready]);

  useEffect(() => {
    if (!use3D || !ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [use3D]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <Image
        src={STATIC_SRC}
        alt=""
        fill
        loading="lazy"
        sizes="(min-width: 1024px) 55vw, 90vw"
        className={`object-contain transition-opacity duration-1000 ${use3D && ready ? "opacity-0" : "opacity-100"}`}
      />
      {use3D && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <RibbonScene active={visible && !settled} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
