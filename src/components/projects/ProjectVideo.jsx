"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Clapperboard } from "lucide-react";

/** Cover image with a play button; nothing heavy loads until it is pressed. */
function PlayButton({ onClick, title, thumbnail, thumbnailAlt, sizes }) {
  return (
    <button type="button" onClick={onClick} className="group absolute inset-0" aria-label={`Play ${title}`}>
      <Image src={thumbnail} alt={thumbnailAlt} fill sizes={sizes} quality={90} className="object-cover" preload />
      <span className="absolute inset-0 bg-wine/20 transition-colors group-hover:bg-wine/0" />
      <span className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-wine transition-transform duration-500 group-hover:scale-110">
        <Play className="ml-1 size-7 fill-wine" strokeWidth={1.5} />
      </span>
    </button>
  );
}

/**
 * Project film area.
 *  - video.src + hasAudio → narrated film: poster and play button, plays with sound on click
 *  - video.src            → silent loop: plays muted once in view (skipped for
 *                           reduced-motion / data-saver visitors, who get poster + controls)
 *  - video.youtubeId      → lightweight facade; the iframe loads only on click
 *  - no video yet         → honest "coming soon" state over the still (no fake controls)
 */
export default function ProjectVideo({ project }) {
  const { video, thumbnail, thumbnailAlt, title } = project;
  const [started, setStarted] = useState(false);
  const videoRef = useRef(null);
  const narrated = Boolean(video?.src && video.hasAudio);

  // runs inside the click itself, so the browser allows the sound
  const playNarrated = () => {
    const el = videoRef.current;
    if (!el) return;
    el.controls = true;
    el.play().catch(() => {});
    el.focus();
    setStarted(true);
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el || narrated) return;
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
  }, [narrated]);

  const vertical = Boolean(project.vertical);
  const frame = `relative w-full overflow-hidden rounded-[12px] border border-cream/10 bg-black shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ${vertical ? "aspect-[9/16]" : "aspect-video"}`;
  const sizes = vertical ? "420px" : "(min-width: 1024px) 70vw, 100vw";

  const poster = { title, thumbnail, thumbnailAlt, sizes };

  if (video?.src) {
    return (
      <div className={frame}>
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls={!narrated || started}
          muted={!narrated}
          loop={!narrated}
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
        {narrated && !started && <PlayButton {...poster} onClick={playNarrated} />}
      </div>
    );
  }

  if (video?.youtubeId) {
    return (
      <div className={frame}>
        {started ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={`${title} — film`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <PlayButton {...poster} onClick={() => setStarted(true)} />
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
