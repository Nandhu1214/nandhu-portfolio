import { projects } from "@/data/projects";
import { getSiteUrl, isIndexable } from "@/lib/site-url";

/** Sitemap needs absolute URLs; without a known public origin (local builds) it is empty. */
export default function sitemap() {
  const base = getSiteUrl();
  if (!base || !isIndexable()) return [];
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work`, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, changeFrequency: "monthly", priority: 0.7 })),
  ];
}
