# V5 verification (2 Dec 2026)

- TypeScript `main.ts` and `assets.ts` type-check passed with global TypeScript and no third-party type packages.
- Eight isolated English hero fixture viewport checks passed: 320×568, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1920×1080, 2560×1440. No page errors or horizontal overflow in the fixture; scene controls stayed inside viewport and below statistics. London manual selection worked at every size; scroll progression verified at desktop widths; reduced-motion transforms disabled. See `qa/v5-hero-fixture-results.json`. Fixture uses actual hero markup with Astro child components replaced by equivalent static HTML, actual CSS and transpiled main.ts, embedded assets; it does not test the Astro renderer, full page, header, gallery, Malay layout, or production image loading.
- Original content JSON byte-for-byte unchanged. All shipped WebP files decode; portrait and hero manifest dimensions match files. Archive integrity checked.
- Full `npm ci` failed to complete; `registry.npmjs.org` DNS resolution failed, and current container Node 22.16.0 is older than inherited undici requirement. No Astro production build, full-page responsive tests, Vercel deployment, Lighthouse or npm audit verification. Inherited dependency vulnerabilities are not claimed fixed.
- Run `npm ci`, `npm run build`, `npm run preview`, `npm audit` locally with a supported Node LTS, then measure Lighthouse mobile/desktop on the deployed site. Do not use `npm audit fix --force` without reviewing breaking changes.
- Existing historical V2 and V4 notes below are retained for provenance only.

# V4 verification status

**V4 is not yet browser- or Lighthouse-tested.** `npm ci --offline` failed because the npm cache lacks packages (ENOTCACHED); the runtime also warned that undici requires Node >=22.19.0, whereas this container has 22.16.0. Use a supported current Node LTS release locally. Source checks and archive validation only; the V2 report below is historical and must not be attributed to V4.

# Testing report (V2)

All results below were measured on 1 Dec 2026 in this build environment: headless Chromium 158 (Linux, via `@sparticuz/chromium`), Puppeteer, Lighthouse (default settings), `dist/` served by `python3 -m http.server` on localhost. Scripts are in `qa/`.

## Build
`npm install` and `npm run build` succeed (1 static page). JS: app script 6.0 kB + GSAP/ScrollTrigger loaded only when motion is allowed (about 115 kB raw / 46 kB gzip, in separate chunks). `npm run dev` was not run separately.

## Viewports (automated)
At 320×568, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1920×1080 and 2560×1440: no horizontal overflow (`scrollWidth == clientWidth`), no element outside the viewport (excluding the clipped hero stage and SVG internals), no console errors, no failed requests. Mobile header height is 60 px (V1: about 212 px). Chapter map width: 253 px at 320 px, 304 px elsewhere (V1: 99 px).

## Functional checks (1366×768 unless stated) — all passed
- One `h1`; 8 milestones, 8 committee members, 7 chapter buttons + 7 map dots, 4 commitments, 3 values, 5 highlights, 4 ticket types, 5 key facts, 2 programme panels.
- All in-page `#` anchors resolve.
- Language switch EN↔BM: `html[lang]`, h1, document title and ARIA labels change; typed form values survive both the language switch and programme-tab switching.
- Programme tabs: click and ←/→ keys.
- Map dot and chapter list share one selection and a live status line.
- Mobile menu (390 px): opens, closes after navigation.
- Calculator: 2 early + 1 standard + 1 family = £58; `-` and `.` keys blocked; pasted negatives become 0; values capped at 20. Early-bird disables after 31 Mar 2027 in Europe/London (tested with a mocked date, including 23:30 UTC on 31 Mar, which is already 1 Apr in London).
- Demo forms: empty submit shows an error; valid submit shows a "demo only" message; no network request is made by the code.
- Reduced motion: no `motion` class, no hero transform. Scrolling 500 px with motion on changes London/KL layer opacity (scrub works).
- JavaScript disabled (390 px): no overflow, nav visible, both programme days visible, all history text present, chapter list present. (The language switch is hidden; the page stays English.)

## Lighthouse (3 runs each, final build)
| Preset | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile | 100, 100, 100 | 100 | 100 | 100 | 1.2–1.3 s | 0 ms | 0 |
| Desktop | 100, 100, 100 | 100 | 100 | 100 | 0.3 s | 0 ms | 0 |

An earlier run flagged `label-content-name-mismatch` (logo link, BM button, map dots, ticket inputs); fixed and re-measured.

## Limits — read before relying on these numbers
- **Placeholders only.** Real hero WebP and the other photos are not in place, so performance will change when they are added; re-run Lighthouse then.
- Local server without compression or cache headers; Vercel results may differ slightly.
- Visually reviewed by screenshot: hero at 390 and 1366; About and Festival at 1366; Committee at 390. **Not visually reviewed**: 320, 430, 768, 1024, 1920, 2560 (automated checks only), and History, Vision and Join sections. Browser tested: Chromium only (no Safari/Firefox, no real devices, no screen reader).
- Bahasa Melayu text is unreviewed by a human.
- Contrast was not separately audited beyond Lighthouse's automated check.

## Unresolved
Photographic assets; no Open Graph image; human review of BM; fonts are system fonts (no custom display face); optional Three.js 3D wau intentionally not added.
