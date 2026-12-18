// npm run new-issue  ->  creates content/issues/NNN/issue.md for the next number and month, as a draft.
import { readdirSync, mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const dirs = readdirSync("content/issues").filter((d) => /^\d{3}$/.test(d)).sort();
const last = dirs[dirs.length - 1];
const lastMd = readFileSync(join("content/issues", last, "issue.md"), "utf8");
const lastDate = (lastMd.match(/^date:\s*(\d{4})-(\d{2})/m) || []).slice(1).map(Number);
const n = Number(last) + 1;
let [y, m] = lastDate.length ? lastDate : [new Date().getFullYear(), new Date().getMonth()];
m += 1; if (m > 12) { m = 1; y += 1; }
const dir = join("content/issues", String(n).padStart(3, "0"));
if (existsSync(dir)) { console.error(dir + " already exists"); process.exit(1); }
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "issue.md"), `---
number: ${n}
date: ${y}-${String(m).padStart(2, "0")}
title: Headline for issue ${n}
dek: One or two sentences that say what this issue argues and who should care.
tags: [Telecom, AI, Product]
cover: cover.webp
coverAlt: Describe the cover image
thumb: thumb.webp
draft: true

signal:
  title: The claim in one line
  image: story.webp
  imageAlt: Describe the story image
  caption: Illustration for this month's story

oneNumber:
  value: "0%"
  text: The number, what it measures and what moved it.
  source: From my own work

build:
  rail: What I made this month
  items:
    - { kind: This site, name: hamzasein.com, text: What changed., status: Live }

next:
  title: Next month's headline

pauses:
  - { statement: A short statement., question: A question to sit with? }
  - { statement: Another statement., question: Another question? }
---

Write the Signal article here in Markdown.

<curiosity>An optional question to hold before reading on.</curiosity>

Tap-to-define terms: <term def="Short plain definition.">a technical term</term>.

<pullquote>The one line people will screenshot.</pullquote>
`);
console.log(`Created ${dir}/issue.md (draft). Add cover.webp, thumb.webp and story.webp to that folder.`);
