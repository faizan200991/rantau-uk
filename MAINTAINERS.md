# Maintaining Rantau UK

This is a dependency-free static single-page website for the fictional WEB '26 brief. The competition release is designed to be adaptable, not to impersonate a real organisation.

## Start here

| File | Responsibility |
| --- | --- |
| `content.json` | Exact organiser v2.1 content; locked for the competition submission. |
| `site/index.html` | Authoritative rendered content, English and optional Malay spans, native semantic controls. |
| `site/styles.css` | Theme tokens, layouts, image treatments, focus indicators, responsive and print styles. |
| `site/main.js` | Progressive enhancement: motion, map, discovery, history, committee, festival planner, mock participation. |
| `site/init.js` | Optional language preference. |
| `site/assets/` | Original or AI-generated illustrated imagery, brand marks and decorative SVGs. |
| `tools/check.mjs` | Offline field/structure checks against the original official JSON and integrity hash. |
| `tools/build.mjs` | Validates and copies `site/` into `dist/`; production metadata if origin configured. |
| `vercel.json` | Static hosting commands and HTTP security headers. |
| `astro-source/` | Historical implementation only, not production source; do not deploy or install without review. |

Run `npm ci`, `npm run check`, `npm run build`, then `npm run preview`. For a local edit, use `npm run dev`. No framework or API keys are needed. The static HTML is not automatically generated from JSON; the checker verifies that display fields match the brief.

## Update content after the competition

1. Confirm new real-world information and obtain permission for names, portraits, branding and images. Remove fictional claims only once replaced with verified information. The competition brief, mock forms and sample links must remain unchanged for the contest.
2. Keep a dated copy of the original JSON. In a new branch, update the reference content, the matching English HTML and Malay translations together. Update the intentionally fixed SHA-256 and version in the validator only when an authorised new brief replaces v2.1; review the field/structure mapping too. Never edit the hash simply to silence a mismatch.
3. Use the mapping below. Preserve IDs, keyboard behavior and the single-page information architecture unless the requirements change.

| Change | Where and what to review |
| --- | --- |
| About and facts | `#about` and `#top` in `index.html`; all facts, labels and hero duplicates. |
| Regional chapters | `#about .map` (SVG markers and accessible list), `#journey-region` options; retain stable `data-chapter` keys. `pick()` shares selection with discovery. Verify coordinates and all labels; do not invent chapter contacts. |
| Discovery journeys | `#find-rantau` profile radio values and `data-profile` blocks; links must target existing official sections. The no-JS fallback exposes all four paths. |
| Milestones | `#history .yrs`, `.tl > li`, milestone IDs and matching images; maintain chronological order. |
| Vision and mission | `#vision`, commitments and values, including translated text. |
| Committee | `#committee` preview and `#team-full .gallery` full list; keep names, roles, hometown/base, biographies and quotes aligned. Replace portrait source sets and dimensions. |
| Festival dates and programme | `#festival .meta` (`data-start`, `data-end`, `data-timezone`), day tabs and panels, `<time datetime>`. Update offset for the event date in Europe/London, not the developer's local timezone. The itinerary derives event title, date/venue and selected programme text from the DOM. |
| Ticket prices | `#festival .stubs`, calculator label, `data-price` numeric values, and `data-early-until` deadline. Checker compares official prices and calculator configuration. The itinerary reuses calculator state; no separate prices. |
| Participation | `#join`, native details and mock forms. Do not repurpose demonstration forms as real data collection without a privacy/security design and appropriate backend. |
| Branding | CSS custom properties, `site/assets/brand-mark.svg`, matching favicon and touch icon, and decorative SVG. Hero `wau-bulan.svg` is separate from the emblem. |
| Language | `.t-en`, `.t-ms` and `data-ms`/`data-ms-label`; the official English copy must remain intact. Preserve `lang` attributes. |

## Quality gate before deploying

- Run `npm run check` and `npm run build`; investigate any mismatch. Test `dist/` with `npm run preview`.
- Check 320×568, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1920×1080 and 2560×1440 in English and Malay; expand the optional panels. Use real devices where available.
- Keyboard-test skip link, menu/Escape, map, profile radios, history controls, committee details, programme tabs, saving activities, ticket quantity controls and copy/print. Respect reduced-motion settings. Check focus and text zoom. Test with a screen reader before claiming WCAG conformance.
- Check the itinerary after selecting activities on both days and changing ticket quantities; it is an estimate, not admission for both days. The browser copy/print controls operate locally, without collecting personal data.
- Verify the published URL, actual security headers, all images and favicons, browser console, social metadata, and run live Lighthouse on Mobile and Desktop. See [Lighthouse procedure](qa/LIGHTHOUSE.md). Record only measured results.
- Review the [asset provenance](ASSET_LICENCES.md), remove unnecessary archives from any future real deployment, and keep the demo notice visible for the fictional competition site.

## Deployment and rollback

Vercel deploys `dist/` from the root project. Use the included configuration; do not select the archived Astro framework project. Connect the repository, set an optional `SITE_URL` to the actual public origin, and check a preview before promoting it. Keep a known-good commit and use Vercel rollback or `git revert` if necessary; never force-push merely to fix a deployment. New features should remain client-side and progressively enhanced unless the brief explicitly changes.
