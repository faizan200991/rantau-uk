# V6 verification — 2 December 2026

## Current release results (do not use historical V2 scores)

| Check | Result | Scope |
|---|---|---|
| npm ci --offline | PASS | Root package, no third-party dependencies |
| npm run build | PASS | Static release validation and export to dist/ |
| npm ls --all | Empty | No third-party npm packages in deployment |
| npm audit --offline --json | 0 vulnerabilities | Empty third-party dependency tree; no online advisory retrieval |
| Original content JSON | PASS | Byte-identical to uploaded file |
| JavaScript syntax | PASS | node --check |
| Asset files | PASS | All 50 WebP files decoded; all referenced paths exist |
| Local HTTP server | PASS | curl retrieved built index.html, byte identical |
| Full page responsive tests | 16/16 | Eight viewports in EN and BM, complete document with all assets embedded |
| Functional tests | 8/8 | Map, tabs and keyboard, ticket math, demo form, biographies, hero scene selection, mobile menu |
| Without JavaScript | PASS | 390×844 and 1366×844, nav, history and both programme days visible |
| Actual Astro build / audit | NOT VERIFIED | Registry DNS unavailable; reference source only |
| Lighthouse mobile and desktop | NOT RUN | Lighthouse unavailable and browser local URL navigation blocked |
| Vercel live hosting | NOT RUN | User will deploy |

Viewports: 320×568, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1920×1080 and 2560×1440. All 16 language/viewport tests had no document overflow or visible content outside viewport (decorative SVG/stage excluded), no JS errors, no broken images, no unresolved in-page anchors, one H1, eight historical items and eight committee cards. Test fixture loaded real static HTML, CSS and JavaScript with images embedded as data URLs and removed srcset for fixture decoding. This verifies layout and interactions, NOT network transfer timings, responsive image candidate selection, deployed security headers or live-browser Lighthouse. Reduced motion was used for repeatable layout testing. Browser only, not real devices or screen reader.

The root manifest deliberately contains no dependencies. `qa/v6-npm-audit.json` is the offline audit output. The previous Astro advisory query failed (see `qa/astro-audit-blocked.json`); its archived manifests are not installed by the V6 root build. No claim is made that the original Astro vulnerabilities were patched.

All historical V2–V5 test reports are provenance only, not V6 results. Do not claim measured Lighthouse scores until the deployed release is audited.

Desktop motion test (1366×768, normal motion, embedded full page): initial KL opacity 1; London opacity 1 after scroll, CSS matrix3d active and no page errors.
