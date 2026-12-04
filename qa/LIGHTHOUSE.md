# Live Lighthouse verification — outstanding

**No live Lighthouse score has been measured for this release.** The final public Vercel URL was not supplied, the GitHub repository could not be fetched in the research environment, outbound DNS was blocked in the container, Chromium rejected local HTTP navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`, and Lighthouse was not installed/cached. A local HTTP request did return 200; the embedded browser regression is not a network performance audit.

## Optimisations implemented

- Static, dependency-free HTML, native JavaScript and CSS; no runtime framework or third-party requests.
- Local WebP imagery with existing responsive `srcset`, dimensions and lazy loading below the fold.
- Initial desktop Kuala Lumpur scene is eager; media-aware high-priority image preload chooses the initial desktop scene or the composite for small screens/reduced motion. The other images are not assigned blanket high priority. Actual LCP candidate and network priority must be checked on the deployed site.
- No heavyweight 3D engine; browser motion is paused in still/reduced-motion mode, and the two enhancements reuse existing content and price data.
- SEO title, description and social metadata; production origin can be configured using `SITE_URL` or Vercel's production environment variable.

## Measure the public build

1. Deploy the included project to Vercel using the root `vercel.json`. Open the **new** public deployment URL in Chrome (Incognito recommended; no extensions).
2. Open DevTools → Lighthouse. Select Navigation, Mobile and all four categories (Performance, Accessibility, Best Practices, SEO). Run and export the report. Repeat for Desktop. Repeat runs for consistency; do not select only the best score.
3. Review LCP element and waterfall, unused resources, CLS, blocking time, image sizing, accessibility and best-practices findings. Check the actual network response headers. Measure on the same URL/commit. Field INP is not measured by Lighthouse lab navigation alone.
4. Optionally use [PageSpeed Insights](https://pagespeed.web.dev/) or the official CLI on a machine with Chrome and internet access. The CLI is optional tooling, not a project dependency:

```bash
npx --yes lighthouse@latest "https://YOUR-PRODUCTION-URL/" --output=html --output=json --output-path=./lighthouse-mobile --chrome-flags="--headless"
npx --yes lighthouse@latest "https://YOUR-PRODUCTION-URL/" --preset=desktop --output=html --output=json --output-path=./lighthouse-desktop --chrome-flags="--headless"
```

Verify the public URL before using either command. Record date, commit, exact URL, Lighthouse/Chrome version, configuration and all scores in the repository only after measurement. Target 95+ performance and 100 where achievable in other categories; these are goals, not results. Accessibility conformance requires more than Lighthouse.
