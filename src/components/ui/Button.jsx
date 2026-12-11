import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Magnet from "@/components/effects/Magnet";

const SIZES = {
  sm: "h-10 px-5 text-[0.72rem]",
  md: "h-12 px-7 text-[0.82rem]",
  lg: "h-14 px-8 text-[0.9rem]",
};
const VARIANTS = {
  solid: "bg-cream text-wine hover:bg-[#ffeedd] shadow-[0_10px_40px_-12px_rgba(232,121,72,0.55)]",
  outline: "border border-cream/45 text-cream hover:border-cream hover:bg-cream/[0.06]",
};

/**
 * Pill call-to-action. The link type comes from `href`:
 * internal paths use next/link, mailto:/tel: stay plain anchors,
 * http(s) links open in a new tab.
 */
export default function Button({ href, children, variant = "solid", size = "md", icon: IconComp = ArrowUpRight, className = "", ...rest }) {
  const cls = `group relative isolate inline-flex touch-manipulation overflow-hidden items-center justify-center gap-3 rounded-full font-heading font-bold uppercase tracking-[0.05em] transition-[background-color,border-color,color] duration-300 ${SIZES[size]} ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      {/* solid CTAs: an ember fill sweeps in from the left on hover/focus */}
      {variant === "solid" ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 rounded-full bg-ember transition-transform duration-500 ease-cinematic group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      ) : null}
      <span className="relative">{children}</span>
      {IconComp ? (
        <IconComp
          className="relative size-4 transition-transform duration-500 ease-cinematic group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {inner}
      </a>
    );
  }
  if (/^(mailto|tel):/.test(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

/** Magnetic pull toward the pointer (React Bits Magnet); compose around any control. */
export function Magnetic({ children, strength = 4, padding = 60, maxOffset = 14 }) {
  return (
    <Magnet padding={padding} magnetStrength={strength} maxOffset={maxOffset}>
      {children}
    </Magnet>
  );
}
