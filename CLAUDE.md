# The Tomorrow Headline

Hamza Sein's monthly magazine: telecom, AI and the products in between. Served at **hamzasein.com/tomorrow**.
The main site (repo `HWezyrmas/Hamzaweb`) forwards `/tomorrow/*` to this Vercel project.

## Tell Hamza when you need something from him

Whenever a task needs something only Hamza can provide, stop and tell him plainly what you need and why. For example:
- images for an issue (`cover.webp`, `thumb.webp`, `story.webp`), or the GPT prompt to make them
- the real copy (headline, dek, the Signal article, the One number and its source)
- the Umami website ID for this blog (`UMAMI_TOMORROW_ID` in `lib/render.ts`, empty means Umami is off)
- anything in his Vercel, GitHub, PostHog or Umami accounts

Never invent numbers, quotes or results to fill a gap. Leave a clearly marked placeholder and ask.

## How it works

- Next.js (App Router) with `basePath: "/tomorrow"`. Every page is static HTML built from **route handlers**, not React pages:
  - `app/route.ts` serves `/tomorrow` (the current issue)
  - `app/[n]/route.ts` serves `/tomorrow/10` etc.
  - `app/rss.xml/route.ts` and `app/sitemap.ts`
- `lib/issues.ts` reads `content/issues/NNN/issue.md` (front matter + Markdown).
- `lib/render.ts` fills `templates/issue.html` with each issue's sections.
- Design lives in `public/css/tth.css`; behaviour lives in `public/js/*.js` (dial-up images, dock, reading tools, issue strip, sun logo, consent). `templates/ritual.js` is the connection screen, inlined at the top of `<body>`.
- `scripts/copy-content-assets.mjs` copies each issue's images to `public/issues/NNN/` on every `dev`/`build` (that folder is git-ignored).

## Writing an issue

1. `npm run new-issue` creates the next numbered folder with a draft `issue.md`.
2. Fill in the front matter and write the Signal article as Markdown below it. Three extra tags are available in the body:
   - `<term def="Short definition.">network slicing</term>` tap-to-define glossary term
   - `<curiosity>A question to hold before reading on.</curiosity>` optional, once per issue
   - `<pullquote>The one line people will screenshot.</pullquote>`
3. Put `cover.webp`, `thumb.webp` (about 640px) and `story.webp` in the same folder.
4. `draft: true` keeps it off the live site. Set `PREVIEW_DRAFTS=1` on Vercel preview deployments to see drafts there.
5. Push a branch for a preview link; merge to `main` to publish.

On the page, `signal` is called "The story", `oneNumber` is "The offer price" (use it only for a real figure, and say plainly if it is a design or a target, not a result), and `build` is "From my workbench", a quiet side note. Keep the front matter key names.

Front matter keys: `number`, `date` (YYYY-MM), `title`, `dek`, `tags`, `cover`, `coverAlt`, `thumb`, `draft`, `signal` (title, rail, image, imageAlt, caption), `oneNumber` (value, text, source, rail), `build` (rail, items[kind, name, text, status]), `next` (title), `pauses` (one item: statement, question; shown as the "Before you go" card right after the article).

## Analytics and consent

- Same PostHog project as hamzasein.com (EU cloud). Every event and page view carries `site: "tomorrow"` and `issue`.
- Umami uses its own website entry for the blog (ID in `lib/render.ts`).
- Both only run on the live domain. Consent is shared with the main site through `localStorage.hsConsent`; the panel and DATA tag are copied from the main site (`public/js/consent.js`).
- All reading events go through `window.tthTrack(name, props)`: connection ritual, reading progress, sections, glossary, saved thoughts, reading mode and motion changes. Never send saved-thought text or anything personal.

## Rules for copy and design (Hamza's standing rules)

- No em dashes. Avoid "shipped", "ship", "builder".
- No phone number, email address or location (city/country) on public pages.
- Real numbers only. If a figure isn't confirmed, ask Hamza.
- Change exactly what Hamza asks for, nothing more. If the target is unclear, ask first.
- Calm by design: no pop-ups, no autoplay, no infinite scroll, no scroll hijacking. Respect reduced motion and the Standard mode switch.
- Phone performance matters (iPhone 17 Pro Max, Galaxy S23). Desktop fixes must not change mobile and vice versa unless asked.
- Check every visual change in a browser on desktop and phone sizes before calling it done.
- The masthead and dock keep the identity in every look (Original, Paper, Midnight).

## Notes and parked items

- Switching issues: a calm "time travel" panel counts the months (`public/js/timetravel.js`), then the page slides via cross-document view transitions (older from the right, newer from the left). Every issue link carries `data-issue` and `data-label`. It is not parked; keep it.
- Email newsletter: not yet. "Follow via RSS" is the call to action until Hamza picks a sending tool.
