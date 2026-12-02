# V3 visual foundation — 1 Dec 2026
- Original full-bleed Kuala Lumpur and London SVG skyline illustrations, ornamental wau, adjusted hero typography, overlay and mobile layout. The official tagline and content are retained.
- Responsive image variant detection for future WebP files.
- Demo forms initially disabled and hidden until JavaScript enhancement is ready. No-JS message added; forms do not submit personal information using default browser GET.
- London date comparison uses explicit ISO-format parts; existing ticket prices unchanged.
- Remaining About translation and accessibility labels added; original mandatory English demo notice retained in both languages.
- Original `src/content/content.json` matches the user's uploaded file byte for byte. No backend changes or dependency upgrades.

## Verification and limitations
The original V2 TESTING.md is historical evidence supplied by Claude, not a V3 test report. npm ci could not complete in this environment (registry DNS inaccessible), and local Node 22.16 is below the locked undici dependency's >=22.19 requirement. V3 Astro build, browser responsiveness, Lighthouse and dependency audit must be rerun locally before submission. Existing V2 reported scores do not transfer to this revision. Committee, history, festival and community photographic assets remain missing. The hero artwork is an intentional vector alternative, not AI-generated photography.

## Local validation
Use a supported current Node.js LTS version satisfying the dependency engine (Node 22.19+ or compatible newer LTS). Run `npm ci`, `npm run build`, `npm run dev`, then open the URL printed by Astro. Run `npm audit` and inspect the findings before applying updates; do not blindly run `npm audit fix --force`.
