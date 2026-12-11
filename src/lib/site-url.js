/**
 * Resolves the site's public origin at build/request time. Never returns a placeholder:
 *  1. NEXT_PUBLIC_SITE_URL      — your custom domain (set this once you own one)
 *  2. VERCEL_PROJECT_PRODUCTION_URL — Vercel's production hostname, injected automatically
 *  3. null                       — local builds: canonical URLs are simply omitted
 */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return null;
}

/** True only for the production deployment (or any non-Vercel host). Previews must not be indexed. */
export function isIndexable() {
  return !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
}

/** Serialize JSON-LD safely for a <script> tag (prevents `</script>` break-out). */
export function jsonLdScript(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
