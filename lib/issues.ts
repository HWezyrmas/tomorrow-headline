import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export const BASE = "/tomorrow";
export const SITE = "https://hamzasein.com";
const ROOT = join(process.cwd(), "content", "issues");

export type Card = { kind: string; name: string; text: string; status?: string };
export type Pause = { statement: string; question: string };
export type Issue = {
  n: number;
  folder: string;
  date: string; // YYYY-MM
  dateLabel: string; // January 2027
  title: string;
  dek: string;
  tags: string[];
  cover?: string;
  coverAlt: string;
  thumb?: string;
  draft: boolean;
  signal: { title: string; rail?: string; image?: string; imageAlt?: string; caption?: string };
  number?: { value: string; text: string; source?: string; rail?: string };
  build?: { rail?: string; items: Card[] };
  next?: { title: string };
  pauses: Pause[];
  bodyHtml: string;
  minutes: number;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const monthLabel = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[(m || 1) - 1]} ${y}`;
};
export const nextMonth = (ym: string) => {
  let [y, m] = ym.split("-").map(Number);
  m += 1;
  if (m > 12) { m = 1; y += 1; }
  return `${y}-${String(m).padStart(2, "0")}`;
};
export const pad = (n: number) => String(n).padStart(2, "0");
export const esc = (t: unknown) =>
  String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

/** Markdown body plus three small tags: <term def="...">word</term>, <curiosity>question</curiosity>, <pullquote>line</pullquote>. */
function renderBody(md: string): string {
  let html = marked.parse(md, { async: false }) as string;
  const used = new Set<string>();
  html = html.replace(/<term\s+def="([^"]*)"\s*>([\s\S]*?)<\/term>/g, (_m, def: string, word: string) => {
    let id = "gl-" + word.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    while (used.has(id)) id += "-x";
    used.add(id);
    const title = word.charAt(0).toUpperCase() + word.slice(1);
    return `<span class="glw"><button type="button" class="gl" aria-expanded="false" aria-controls="${id}">${word}</button><span class="gl-pop" id="${id}" role="note" hidden><b>${title}</b>${def}<button type="button" class="gl-x" aria-label="Close definition">Close</button></span></span>`;
  });
  html = html.replace(/(?:<p>)?\s*<curiosity>([\s\S]*?)<\/curiosity>\s*(?:<\/p>)?/g, (_m, q: string) =>
    `<aside class="cbox" aria-label="A question to think about"><span class="cbox-k">Before you read on</span><p>${q.trim()}</p><small>No need to answer. Just hold the thought.</small></aside>`);
  html = html.replace(/(?:<p>)?\s*<pullquote>([\s\S]*?)<\/pullquote>\s*(?:<\/p>)?/g, (_m, q: string) =>
    `<div class="quote">${q.trim()}<small>Hamza Sein</small></div>`);
  return html;
}

function load(folder: string): Issue | null {
  const file = join(ROOT, folder, "issue.md");
  if (!existsSync(file)) return null;
  const { data: d, content } = matter(readFileSync(file, "utf8"));
  const date = String(d.date ?? "").slice(0, 7);
  const words = (content + " " + (d.dek ?? "")).split(/\s+/).filter(Boolean).length + 120;
  return {
    n: Number(d.number ?? folder),
    folder,
    date,
    dateLabel: monthLabel(date),
    title: String(d.title ?? ""),
    dek: String(d.dek ?? ""),
    tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
    cover: d.cover,
    coverAlt: String(d.coverAlt ?? ""),
    thumb: d.thumb ?? d.cover,
    draft: Boolean(d.draft),
    signal: { title: "", ...(d.signal ?? {}) },
    number: d.oneNumber ?? undefined,
    build: d.build ?? undefined,
    next: d.next ?? undefined,
    pauses: Array.isArray(d.pauses) ? d.pauses : [],
    bodyHtml: renderBody(content),
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

/** Published issues, newest first. Drafts show only when PREVIEW_DRAFTS=1 (set it on preview deployments). */
export function allIssues(): Issue[] {
  const showDrafts = process.env.PREVIEW_DRAFTS === "1";
  return readdirSync(ROOT)
    .filter((f) => /^\d{3}$/.test(f))
    .map(load)
    .filter((x): x is Issue => !!x && (showDrafts || !x.draft))
    .sort((a, b) => b.n - a.n);
}

export const asset = (i: Issue, file?: string) => (file ? `${BASE}/issues/${i.folder}/${file}` : "");
