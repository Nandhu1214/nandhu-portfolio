/**
 * Multi-line heading whose lines slide up from a mask when scrolled into view.
 * Markup is fully server-rendered; animation is driven by <Reveals />.
 * `lines` may contain strings or { text, highlight: true } objects. A highlighted
 * line gets the skewed burnt-orange bar as a real element ([data-hl-bar]) so it
 * can wipe in after the words land.
 */
export default function RevealText({ as: Tag = "h2", lines, className = "", lineClassName = "", ...rest }) {
  return (
    <Tag className={className} data-reveal-lines {...rest}>
      {lines.map((line, i) => {
        const text = typeof line === "string" ? line : line.text;
        const highlight = typeof line === "object" && line.highlight;
        return (
          <span key={i} className={`split-mask block ${lineClassName}`}>
            <span data-line className="block">
              {highlight ? (
                <span className="relative inline-block">
                  <span
                    aria-hidden="true"
                    data-hl-bar
                    className="absolute inset-x-[-0.06em] inset-y-[0.06em] origin-left -skew-x-[10deg] bg-[linear-gradient(100deg,#8f2f1f,#a33c27_55%,#b9472c)] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
                  />
                  <span className="relative px-[0.18em]">{text}</span>
                </span>
              ) : (
                text
              )}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
