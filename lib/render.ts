import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BASE, SITE, Issue, allIssues, asset, esc, monthLabel, nextMonth, pad } from "./issues";

const TPL = () => readFileSync(join(process.cwd(), "templates", "issue.html"), "utf8");
const RITUAL = () => readFileSync(join(process.cwd(), "templates", "ritual.js"), "utf8");

/* Analytics: same PostHog project as hamzasein.com, every event tagged site=tomorrow.
   Umami: its own website entry. Paste the blog's Umami Website ID below (empty = Umami off). */
export const UMAMI_TOMORROW_ID = "";
const POSTHOG_KEY = "phc_CnGtN3yX5HWGXy2brrHrKYe73YXQz4HrQHWgKygJxkxJ";

const TAG_CLASS: Record<string, string> = { telecom: "t1", ai: "t2", product: "t3" };
const tag = (t: string) => `<span class="tag ${TAG_CLASS[t.toLowerCase()] || "t1"}">${esc(t)}</span>`;
const href = (i: Issue) => `${BASE}/${i.n}#lead`;
const BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg>';

function headMeta(i: Issue, latest: boolean) {
  const title = `No. ${pad(i.n)}: ${i.title} | The Tomorrow Headline`;
  const url = `${SITE}${BASE}/${i.n}`;
  const img = i.cover ? `${SITE}${asset(i, i.cover)}` : `${SITE}${BASE}/img/header-wide.webp`;
  return [
    `<title>${esc(latest ? "The Tomorrow Headline: " + i.title : title)}</title>`,
    `<meta name="description" content="${esc(i.dek)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:site_name" content="The Tomorrow Headline">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(i.dek)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join("\n");
}

function analyticsHead(i: Issue) {
  return `<script>/* PostHog (same project as hamzasein.com) + Umami, live domain only; consent shared with the main site (hsConsent) */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag onFeatureFlags identify setPersonProperties group alias set_config startSessionRecording stopSessionRecording".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
(function(){var LIVE=/(^|\\.)hamzasein\\.com$/.test(location.hostname);window.HS_Q=window.HS_Q||[];
if(LIVE){posthog.init("${POSTHOG_KEY}",{api_host:"https://eu.i.posthog.com",person_profiles:"identified_only",capture_pageview:true,capture_pageleave:true,session_recording:{maskAllInputs:true},cookieless_mode:"on_reject"});
  posthog.register({site:"tomorrow",issue:${i.n}});}
var UID=${JSON.stringify(UMAMI_TOMORROW_ID)};
if(LIVE&&UID){var s=document.createElement("script");s.defer=true;s.src="https://cloud.umami.is/script.js";s.dataset.websiteId=UID;s.dataset.domains="hamzasein.com,www.hamzasein.com";
  s.onload=function(){var f=function(){if(window.umami&&umami.track){HS_Q.splice(0).forEach(function(x){umami.track(x[0],x[1])})}else setTimeout(f,300)};f()};document.head.appendChild(s);}
/* one function for every reading event: forwards to both tools (saved-thought text is never sent) */
window.tthTrack=function(n,p){p=Object.assign({site:"tomorrow",issue:${i.n}},p||{});(window.tthEvents=window.tthEvents||[]).push({n:n,p:p,t:Date.now()});
  try{if(window.posthog&&posthog.capture)posthog.capture(n,p)}catch(e){}
  try{if(window.umami&&umami.track)umami.track(n,p);else HS_Q.push([n,p])}catch(e){}};
window.track=window.tthTrack;})();
</script>`;
}

const CONSENT_HTML = `<section class="cns" id="cns" role="region" aria-labelledby="csT" hidden>
  <span class="cns-tag" aria-hidden="true">[DATA]</span>
  <div class="cns-p">
    <div class="cns-main">
      <h2 class="cns-t" id="csT">Analytics<span>v1.0</span></h2>
      <p class="cns-d">Analytics show me what works on this site: pages, clicks and session replays, with anything you type masked. Okay to turn it on?</p>
      <p class="cns-x" id="csX">Accept and a cookie is stored, and visits and replays are recorded on EU servers. Decline and only an anonymous visit count is kept, with no cookies. Nothing is sold or used for ads. Your choice covers hamzasein.com and this magazine, and you can change it any time from the DATA tag above the menu.</p>
      <div class="cns-b"><button class="cns-y" type="button" data-c="yes" aria-pressed="false">Accept</button><button class="cns-n" type="button" data-c="no" aria-pressed="false">Decline</button></div>
      <svg class="cns-brk" viewBox="0 0 12 12" aria-hidden="true"><path d="M0 4V0h4M8 0h4v4M12 8v4H8M4 12H0V8M4.5 4.5l3 3M7.5 4.5l-3 3" fill="none" stroke="#07041a" stroke-width="1.2"/></svg>
    </div>
    <div class="cns-side" aria-hidden="true">
      <svg class="cns-chev" viewBox="0 0 34 40"><path d="M17 0 34 13v8L17 8 0 21v-8Z"/><path d="M17 19 34 32v8L17 27 0 40v-8Z"/></svg>
      <span class="cns-pro">PROTOCOL: EU.CONSENT.01</span>
    </div>
  </div>
  <button class="cns-more" type="button" aria-expanded="false" aria-controls="csX" hidden></button>
  <i class="cns-hz" aria-hidden="true"></i>
</section>
<button class="cns-chip" id="cnsChip" type="button" aria-label="Analytics settings" hidden><b aria-hidden="true"></b><span>DATA ON</span></button>
<script src="${BASE}/js/consent.js"></script>`;

function lead(i: Issue, all: Issue[]) {
  const latest = all[0];
  const note = i !== latest
    ? `<div class="old-note"><div class="wrap"><span>You're reading an earlier issue, No. ${pad(i.n)}.</span><a href="${href(latest)}" data-issue="${latest.n}" data-label="${esc(latest.dateLabel)}">Read the current issue, No. ${pad(latest.n)}</a></div></div>\n`
    : "";
  const newer = all.find((x) => x.n === i.n + 1);
  const nextLine = newer
    ? { kick: "Next issue", b: newer.title, by: `No. ${pad(newer.n)}, ${newer.dateLabel}` }
    : { kick: "Next", b: i.next?.title || "Next month's headline", by: `No. ${pad(i.n + 1)}, ${monthLabel(nextMonth(i.date))}` };
  const rail: [string, string, string, string][] = [
    ["#signal", "Signal", i.signal.rail || i.signal.title, "The main story"],
    ...(i.number ? [["#number", "One number", i.number.rail || i.number.value, i.number.source || "One number"] as [string, string, string, string]] : []),
    ...(i.build ? [["#build", "Build log", i.build.rail || "What I made this month", "Made this month"] as [string, string, string, string]] : []),
    ["#next", nextLine.kick, nextLine.b, nextLine.by],
  ];
  return `${note}<section class="band dark" id="lead" aria-label="Lead story"><div class="wrap lead">
  <article>
    <h2>${esc(i.title)}</h2>
    ${i.cover ? `<div class="lead-art"><img src="${asset(i, i.cover)}" alt="${esc(i.coverAlt)}"></div>` : ""}
    <div class="tags">${i.tags.map(tag).join("")}</div>
    <p class="dek">${esc(i.dek)}</p>
    <span class="by">By Hamza Sein&nbsp;&nbsp;/&nbsp;&nbsp;${i.minutes} min read</span>
  </article>
  <aside class="rail" aria-label="In this issue">
    <h3>IN THIS ISSUE</h3>
    <ol>
${rail.map(([h, k, b, by]) => `      <li><a href="${h}"><span class="kick">${esc(k)}</span><b>${esc(b)}</b><span class="by">${esc(by)}</span></a></li>`).join("\n")}
    </ol>
  </aside>
</div></section>`;
}

const pause = (p: { statement: string; question: string } | undefined, n: string, to: string, label: string) =>
  p ? `<aside class="intl" aria-label="${label}"><div class="wrap">
  <span class="intl-n">Section ${n} / 05</span>
  <p class="intl-s">${esc(p.statement)}</p>
  <p class="intl-q">${esc(p.question)}</p>
  <a class="intl-go" href="#${to}">Continue reading</a>
</div></aside>` : "";

function signal(i: Issue) {
  const s = i.signal;
  return `<section class="band light" id="signal" aria-labelledby="sigH"><div class="wrap art">
  <div class="side"><img src="${BASE}/img/ic-signal.png" alt=""><div><h3>Signal</h3><span class="by">The headline</span></div></div>
  <div class="prose">
    <span class="kick">Signal / No. ${pad(i.n)}</span>
    <h2 id="sigH">${esc(s.title)}</h2>
${i.bodyHtml}
  </div>
  ${s.image ? `<figure><img src="${asset(i, s.image)}" alt="${esc(s.imageAlt || "")}" loading="lazy">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>` : ""}
</div></section>`;
}

const numberSec = (i: Issue) => !i.number ? "" : `<section class="band mintb" id="number" aria-labelledby="numH"><div class="wrap number">
  <div class="big" aria-hidden="true">${esc(i.number.value)}</div>
  <div>
    <img src="${BASE}/img/ic-number.png" alt="">
    <span class="kick">One number</span>
    <p id="numH">${esc(i.number.text)}</p>
    ${i.number.source ? `<span class="src">${esc(i.number.source)}</span>` : ""}
  </div>
</div></section>`;

const build = (i: Issue) => !i.build ? "" : `<section class="band dark" id="build" aria-labelledby="bldH"><div class="wrap">
  <div class="sechead"><img src="${BASE}/img/ic-build.png" alt=""><h3 id="bldH">Build log</h3></div>
  <div class="cards">
${i.build.items.map((c) => `    <div class="card"><span class="kick">${esc(c.kind)}</span><b>${esc(c.name)}</b><p>${esc(c.text)}</p>${c.status ? `<span class="st">${esc(c.status)}</span>` : ""}</div>`).join("\n")}
  </div>
</div></section>`;

function archive(i: Issue, all: Issue[]) {
  const others = all.filter((x) => x !== i);
  if (!others.length) return "";
  const latest = all[0];
  return `<section class="band dark" id="archive" aria-labelledby="arH"><div class="wrap">
  <div class="sechead"><img src="${BASE}/img/ic-next.png" alt=""><h3 id="arH">${i === latest ? "Earlier issues" : "Other issues"}</h3></div>
  <div class="arch">${others.map((x) => `<a class="ac" href="${href(x)}" data-issue="${x.n}" data-label="${esc(x.dateLabel)}"><img src="${asset(x, x.thumb)}" alt="" loading="lazy"><div>${x.tags[0] ? tag(x.tags[0]) : ""}<b>${esc(x.title)}</b><span class="by">No. ${pad(x.n)}, ${esc(x.dateLabel)}${x === latest ? "&nbsp;&nbsp;/&nbsp;&nbsp;Current issue" : ""}</span></div>${BOOKMARK}</a>`).join("")}</div>
</div></section>`;
}

function next(i: Issue, all: Issue[]) {
  const newer = all.find((x) => x.n === i.n + 1);
  if (newer) return `<section class="band light" id="next" aria-labelledby="nxH"><div class="wrap next">
  <div>
    <span class="kick">Next / No. ${pad(newer.n)}, ${esc(newer.dateLabel)}</span>
    <h3 id="nxH">${esc(newer.title)}</h3>
    <p>${esc(newer.dek)}</p>
  </div>
  <a class="cta" href="${href(newer)}" data-issue="${newer.n}" data-label="${esc(newer.dateLabel)}">Read No. ${pad(newer.n)}</a>
</div></section>`;
  return `<section class="band light" id="next" aria-labelledby="nxH"><div class="wrap next">
  <div>
    <span class="kick">Next / No. ${pad(i.n + 1)}, ${monthLabel(nextMonth(i.date))}</span>
    <h3 id="nxH">${esc(i.next?.title || "Next month's headline")}</h3>
    <p>One issue a month. Telecom, AI and the products in between.</p>
  </div>
  <a class="cta" href="${BASE}/rss.xml">Follow via RSS</a>
</div></section>`;
}

function tiles(i: Issue, all: Issue[]) {
  const ix = all.indexOf(i), st = Math.max(0, Math.min(ix - 1, all.length - 3));
  const win = all.slice(st, st + 3);
  return win.map((x) => `<a class="iss-i${x === i ? " cur" : ""}" role="menuitem" href="${x === i ? "#top" : href(x)}"${x === i ? "" : ` data-issue="${x.n}" data-label="${esc(x.dateLabel)}"`}><img src="${asset(x, x.thumb)}" alt=""><span>No. ${pad(x.n)}${x === i ? "<em>Now</em>" : x === all[0] ? "<em>Current</em>" : ""}</span></a>`).join("")
    + `<a class="iss-i iss-all" role="menuitem" href="#archive"><i aria-hidden="true">&#8594;</i><span>All</span></a>`;
}

export function renderIssue(i: Issue, all: Issue[] = allIssues(), isHome = false): string {
  const newer = all.find((x) => x.n === i.n + 1), older = all.find((x) => x.n === i.n - 1);
  const dis = ' aria-disabled="true" tabindex="-1"';
  const map: Record<string, string> = {
    N: String(i.n),
    LABEL: esc(i.dateLabel),
    LATEST: String(all[0].n),
    HEAD_META: headMeta(i, isHome),
    ANALYTICS_HEAD: analyticsHead(i),
    RITUAL: `<script>${RITUAL()}</script>`,
    ISSUE_META: `<b>No. ${pad(i.n)}</b>&nbsp;&nbsp;${esc(i.dateLabel)}`,
    LEAD: lead(i, all),
    PAUSE_1: pause(i.pauses[0], "02", "signal", "A pause before the main story"),
    SIGNAL: signal(i),
    NUMBER: numberSec(i),
    PAUSE_2: pause(i.pauses[1], "04", "build", "A pause before the build log"),
    BUILD: build(i),
    ARCHIVE: archive(i, all),
    NEXT: next(i, all),
    NEWER_HREF: newer ? href(newer) : "#",
    NEWER_ATTR: newer ? ` data-issue="${newer.n}" data-label="${esc(newer.dateLabel)}"` : dis,
    OLDER_HREF: older ? href(older) : "#",
    OLDER_ATTR: older ? ` data-issue="${older.n}" data-label="${esc(older.dateLabel)}"` : dis,
    STRIP_NO: `No. ${pad(i.n)}`,
    STRIP_DATE: esc(i.dateLabel),
    ISSUE_TILES: tiles(i, all),
    ANALYTICS_BODY: CONSENT_HTML,
  };
  return TPL().replace(/\{\{([A-Z_0-9]+)\}\}/g, (_m, k: string) => (k in map ? map[k] : ""));
}

export const htmlResponse = (html: string) =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
