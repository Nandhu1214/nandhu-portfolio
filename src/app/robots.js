import { getSiteUrl, isIndexable } from "@/lib/site-url";

/** Production: crawlable + sitemap. Preview deployments: disallow everything. */
export default function robots() {
  if (!isIndexable()) return { rules: [{ userAgent: "*", disallow: "/" }] };
  const base = getSiteUrl();
  return { rules: [{ userAgent: "*", allow: "/" }], ...(base ? { sitemap: `${base}/sitemap.xml` } : {}) };
}
