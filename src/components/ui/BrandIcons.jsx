/** Stroke-style brand glyphs matching Lucide's 24px grid (Lucide v1 ships no brand icons). */
const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function InstagramIcon({ className = "size-4", strokeWidth = 1.5, ...rest }) {
  return (
    <svg {...base} strokeWidth={strokeWidth} className={className} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ className = "size-4", strokeWidth = 1.5, ...rest }) {
  return (
    <svg {...base} strokeWidth={strokeWidth} className={className} {...rest}>
      <path d="M2.5 12c0-3 .3-4.6.8-5.4.5-.7 1.2-1.1 2.1-1.2C7.2 5.2 9.6 5 12 5s4.8.2 6.6.4c.9.1 1.6.5 2.1 1.2.5.8.8 2.4.8 5.4s-.3 4.6-.8 5.4c-.5.7-1.2 1.1-2.1 1.2-1.8.2-4.2.4-6.6.4s-4.8-.2-6.6-.4c-.9-.1-1.6-.5-2.1-1.2-.5-.8-.8-2.4-.8-5.4Z" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsappIcon({ className = "size-4", strokeWidth = 1.5, ...rest }) {
  return (
    <svg {...base} strokeWidth={strokeWidth} className={className} {...rest}>
      <path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z" />
      <path d="M9 8.6c.2-.4.4-.5.7-.5h.5c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.6 1.1 1.4 1.9 2.5 2.5.1.1.3.1.4 0l.6-.6c.1-.1.3-.2.5-.1l1.6.7c.2.1.3.2.3.4v.5c0 .3-.1.5-.5.7-.5.3-1.2.4-1.9.2-2.4-.7-4.4-2.7-5.1-5.1-.2-.7-.1-1.4.3-2.1Z" />
    </svg>
  );
}
