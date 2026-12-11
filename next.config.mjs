const isProd = process.env.NODE_ENV === "production";
// Vercel's preview toolbar (preview deployments only) needs vercel.live.
const previewToolbar = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

/**
 * Content-Security-Policy. Scripts keep 'unsafe-inline' because statically
 * prerendered pages carry Next's inline bootstrap scripts and cannot use a
 * per-request nonce; everything else is locked to this origin.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${previewToolbar}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self'${previewToolbar}`,
  `frame-src https://www.youtube-nocookie.com${previewToolbar}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    // dev server (HMR, React refresh) needs eval — headers apply to production builds only
    return isProd ? [{ source: "/:path*", headers: securityHeaders }] : [];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
