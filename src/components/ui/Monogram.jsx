/** NANDHU monogram — based on brand/nandhu-monogram-concept.svg */
export default function Monogram({ className = "", title = "NANDHU" }) {
  return (
    <svg viewBox="0 0 120 80" className={className} role="img" aria-label={title}>
      <path
        d="M12 68 38 10h23L35 68H12Zm34 0L72 10h23L69 68H46Zm18-58h22l23 58H86L64 10Z"
        fill="currentColor"
      />
    </svg>
  );
}
