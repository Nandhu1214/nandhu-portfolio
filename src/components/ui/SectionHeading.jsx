import RevealText from "@/components/effects/RevealText";

/**
 * Eyebrow + oversized uppercase heading used by homepage sections.
 * Decoration is composed by the caller (e.g. <Rule /> as children) rather than toggled by props.
 */
export default function SectionHeading({ eyebrow, lines, id, className = "", children }) {
  return (
    <div className={className}>
      {eyebrow ? (
        <p className="eyebrow mb-4">
          {eyebrow}
        </p>
      ) : null}
      <RevealText
        as="h2"
        id={id}
        className="heading-xl text-balance text-[clamp(2.3rem,9vw,3.4rem)] text-cream lg:text-[clamp(2.2rem,3.1vw,3.1rem)]"
        lineClassName="whitespace-nowrap"
        lines={lines}
      />
      {children}
    </div>
  );
}

/** Short hairline used under section headings. */
export function Rule({ className = "" }) {
  return <span aria-hidden="true" className={`mt-6 block h-px w-12 bg-cream/40 ${className}`} />;
}
