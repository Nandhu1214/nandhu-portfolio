"use client";

import { useEffect, useRef } from "react";

/**
 * Muted preview that plays while the card is hovered (mouse/trackpad only).
 * Nothing downloads until the first hover; only the hovered card ever plays.
 */
export default function HoverPreview({ src, webm }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest("a");
    if (!video || !card) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // prefer the smaller VP9 WebM where it decodes reliably, else H.264 MP4
    const pick = webm && video.canPlayType('video/webm; codecs="vp9"') === "probably" ? webm : src;
    const enter = () => {
      if (!video.src) video.src = pick;
      video.currentTime = 0;
      video.play().then(() => (video.style.opacity = "1")).catch(() => {});
    };
    const leave = () => {
      video.style.opacity = "0";
      video.pause();
    };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    };
  }, [src, webm]);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500"
    />
  );
}
