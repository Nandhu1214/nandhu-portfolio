import Link from "next/link";
import Monogram from "@/components/ui/Monogram";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center bg-wine px-6 text-center">
      <div>
        <Monogram className="mx-auto h-10 w-auto text-cream" />
        <p className="mt-10 font-display text-[clamp(5rem,18vw,12rem)] font-semibold leading-none text-cream" style={{ fontVariationSettings: '"opsz" 96' }}>
          404
        </p>
        <p className="mt-4 text-muted">This scene didn’t make the final cut.</p>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-cream px-6 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-wine">
          Back to home
        </Link>
      </div>
    </main>
  );
}
