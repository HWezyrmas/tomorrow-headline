import type { MetadataRoute } from "next";
import { BASE, SITE, allIssues } from "@/lib/issues";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const all = allIssues();
  return [{ url: `${SITE}${BASE}`, changeFrequency: "monthly", priority: 1 },
    ...all.map((i) => ({ url: `${SITE}${BASE}/${i.n}`, changeFrequency: "yearly" as const, priority: 0.8 }))];
}
