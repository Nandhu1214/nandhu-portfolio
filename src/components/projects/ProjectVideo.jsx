"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Clapperboard, Volume2 } from "lucide-react";

/**
 * Project film area.
 *  - video.src       → native <video>; plays muted on loop once in view (skipped for
 *                      reduced-motion / data-saver visitors, who get poster + controls)
 *  - video.youtubeId → lightweight facade; the iframe loads only on click
 *  - no video yet    → honest "coming soon" state over the still (no fake controls)
 */
export default function ProjectVideo({ project }) {
  const { video, thumbnail, thumbnailAlt, title } = project;
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  // keep the "play with sound" button in step with the native controls
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const sync = () => setMuted(el.muted);
    el.addEventListener("volumechange", sync);
    return () => el.removeEventListener("volumechange", sync);
  }, []);

  const playWithSound = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const quiet =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
    if (quiet) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const vertical = Boolean(project.vertical);
  const frame = `relative w-full overflow-hidden rounded-[12px] border border-cream/10 bg-black shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ${vertical ? "aspect-[9/16]" : "aspect-video"}`;
  const sizes = vertical ? "420px" : "(min-width: 1024px) 70vw, 100vw";

  if (video?.src) {
    return (
      <div className={frame}>
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls
          muted
          loop
          playsInline
          preload="none"
          poster={video.poster || thumbnail}
          aria-label={`${title} — film`}
        >
          {/* VP9 WebM first (30–65% smaller); browsers that can't decode it fall through to H.264 */}
          {video.webm ? <source src={video.webm} type='video/webm; codecs="vp9, opus"' /> : null}
          <source src={video.src} type="video/mp4" />
          {video.captions ? <track kind="captions" src={video.captions} srcLang="en" label="English" /> : null}
          Your browser does not support HTML video.
        </video>
        {video.hasAudio && muted && (
          <button
            type="button"
            onClick={playWithSound}
            className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-wine shadow-lg backdrop-blur-sm transition-colors hover:bg-cream"
          >
            <Volume2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Play with sound
          </button>
        )}
      </div>
    );
  }

  if (video?.youtubeId) {
    return (
      <div className={frame}>
        {loaded ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${title} — film`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setLoaded(true)} className="group absolute inset-0" aria-label={`Play ${title}`}>
            <Image src={thumbnail} alt={thumbnailAlt} fill sizes={sizes} quality={90} className="object-cover" preload />
            <span className="absolute inset-0 bg-wine/20 transition-colors group-hover:bg-wine/0" />
            <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-wine transition-transform duration-500 group-hover:scale-110">
              <Play className="ml-1 size-7 fill-wine" strokeWidth={1.5} />
            </span>
          </button>
        )}
      </div>
    );
  }

  return (
    <figure className={frame}>
      <Image src={thumbnail} alt={thumbnailAlt} fill sizes={sizes} quality={90} className="object-cover" preload />
      <div className="absolute inset-0 bg-gradient-to-t from-wine/90 via-wine/30 to-transparent" />
      <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-3 sm:bottom-7 sm:left-7">
        <span className="flex size-10 items-center justify-center rounded-full border border-cream/40 bg-wine/50 backdrop-blur-sm">
          <Clapperboard className="size-4 text-cream" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span>
          <span className="block font-heading text-sm font-semibold uppercase tracking-[0.16em] text-cream">Full film coming soon</span>
          <span className="block text-xs text-muted">Still frame shown — the video will appear here once uploaded.</span>
        </span>
      </figcaption>
    </figure>
  );
}
