# Rantau UK — V6 final static release

A fictional Malaysian diaspora community website for LAMAN '26. All five required sections, EN/BM content, eight fictional committee portraits, eight historical illustrations, festival programme, demo ticket planner and scroll-driven 2.5D hero are included. The organiser's original `content.json` is preserved byte for byte. No backend, database, authentication, real booking or personal data transmission.

## Run on Windows

Extract the ZIP; open CMD in the `rantau-uk` directory (the directory containing this README and package.json).

```cmd
npm ci
npm run dev
```

Open http://localhost:4321/. No third-party npm packages are installed. Use a supported Node LTS release (22 or 24 recommended). The dev server is only for local development.

## Production build

```cmd
npm run build
npm run preview
```

The build validates the static files and copies `site/` to `dist/`. Use a separate port if the dev server is still running (`npm run preview -- --port 4322`).

## Vercel

1. Push the extracted `rantau-uk` directory to a GitHub repository. Do not push `node_modules/` or `dist/`.
2. In Vercel, create a new project and import the repository. Root directory is the directory containing `package.json` and `vercel.json`.
3. Framework preset: **Other**. Install command: `npm ci --ignore-scripts --no-audit --no-fund`. Build: `npm run build`. Output directory: `dist` (all configured in vercel.json).
4. Use Node 22 or 24 if prompted. No secrets or environment variables are required. Optional `SITE_URL=https://your-domain` adds canonical and social image metadata; on Vercel the production URL is also detected automatically if available.
5. Deploy, open the live URL, test the full website and run Lighthouse in Chrome before submitting the competition link. Do not claim that Lighthouse was already measured for this release.

## Architecture change and source editing

This release intentionally deploys standard HTML, CSS and native JavaScript, with **zero third-party dependencies**. V5's interactive script already used native browser APIs instead of GSAP. Its original Astro components, TypeScript and content are retained in `astro-source/` for future development. The static release was exported from those components using a limited local JSX/template conversion and scoped CSS generation, not the Astro compiler. It is not an independently verified Astro production build. The included source reference manifests document the old dependency tree and are NOT used by the root build; do not install the old versions without updating and auditing them.

`site/index.html`, `site/styles.css`, `site/main.js`, `site/init.js` and `site/assets/` are the editable, deployable source of the final static release. Editing the archived Astro templates or original JSON alone will not regenerate this static output; update the corresponding static content or perform a new, audited Astro build separately. Keep the original JSON unchanged for the competition. The static output includes essential content without JavaScript. Browser interactions are enhancements.

## Verification and limitations

- Production static build and dependency-free install passed. Root npm offline audit returned zero third-party dependencies and zero vulnerabilities. This is not a comprehensive security assessment or a successful audit of the older Astro tree.
- Full page tested in Chromium at eight resolutions in both languages with resources embedded (local browser HTTP navigation blocked), including interactions and no-JS fallback. The local server returned the built HTML using curl. Actual network image selection, CSP enforcement on Vercel and Lighthouse remain to be verified.
- New 1998 scene is an AI-generated fictional reconstruction. The other seven milestones and three additional event scenes are original vector illustrations, rendered at 1200×900. The existing photographic-style festival banner remains. Three new standalone festival photographs were not obtained; the generator returned unrelated/repeated imagery and external downloads failed.
- No real historical events, people or venue are depicted as factual. Keep the demo labels visible. See TESTING.md, ASSET_LICENCES.md, AI_USAGE.md and qa/LIGHTHOUSE.md.
