import { BASE, SITE, allIssues, asset, esc } from "@/lib/issues";
export const dynamic = "force-static";
export function GET() {
  const items = allIssues().map((i) => {
    const url = `${SITE}${BASE}/${i.n}`;
    const [y, m] = i.date.split("-").map(Number);
    return `<item><title>${esc(`No. ${i.n}: ${i.title}`)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(Date.UTC(y, (m || 1) - 1, 1)).toUTCString()}</pubDate><description>${esc(i.dek)}</description>${i.cover ? `<enclosure url="${SITE}${asset(i, i.cover)}" type="image/webp" length="0"/>` : ""}</item>`;
  }).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Tomorrow Headline</title><link>${SITE}${BASE}</link><description>One issue a month. Telecom, AI and the products in between. By Hamza Sein.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
