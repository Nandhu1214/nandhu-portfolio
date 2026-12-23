import { Bodoni_Moda, Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { site, contact } from "@/data/site";
import { getSiteUrl, isIndexable, jsonLdScript } from "@/lib/site-url";

const siteUrl = getSiteUrl();
import SmoothScroll from "@/components/effects/SmoothScroll";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  // Absolute URLs (canonical, og:url, og:image) only when a real origin is known.
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: {
    default: site.title,
    template: "%s | Nandhu",
  },
  description: site.description,
  applicationName: "Nandhu",
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "3D animation",
    "2D motion graphics",
    "AI video production",
    "motion designer",
    "explainer videos",
    "product visualization",
    "visual storytelling",
    "freelance video creator",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nandhu",
    title: site.title,
    description: site.description,
    locale: site.locale,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Nandhu — visual creator and motion designer, portfolio homepage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  // Vercel preview deployments must not compete with production in search.
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console ownership (public token, not a secret)
  verification: { google: "yB8jHzrmGWyqa-bhmPDIKbfSgBztZL6zUL0e_Zcrg60" },
};

export const viewport = {
  themeColor: "#210B09",
  colorScheme: "dark",
};

// Structured data: who this site is about. Only verifiable facts; sameAs lists configured profiles.
const sameAs = [contact.instagram, contact.youtube].filter((c) => c && !c.placeholder).map((c) => c.href);
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      ...(siteUrl ? { "@id": `${siteUrl}/#website`, url: siteUrl } : {}),
      name: "Nandhu",
      description: site.description,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      ...(siteUrl ? { "@id": `${siteUrl}/#person`, url: siteUrl, image: `${siteUrl}/images/profile/nandhu-portrait.jpg` } : {}),
      name: site.name,
      jobTitle: site.role,
      knowsAbout: ["3D Animation", "2D Motion Graphics", "AI Video Production", "Visual Storytelling"],
      ...(sameAs.length ? { sameAs } : {}),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${space.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Flags JS availability before first paint so entrance animations never flash. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-wine"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
