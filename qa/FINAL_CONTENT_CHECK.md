# Final organiser content verification

Source: organiser's `content (1).json`, v2.1 — 26 Nov 2026.

- Current `content.json` and the copy in `astro-source/src/content/content.json` are byte-for-byte identical to the supplied file.
- SHA-256: `b764e94d56e85457f4fcf57e004cf085c3039fc49a584467a9d10828aee888b3`
- Checked exact English text for the About fields, all eight historical milestones, vision and mission, all eight committee profiles, five festival highlights and eleven programme entries.
- Updated WEB '26 notices, 2027 planned stall wording and UK time label.
- Four social anchors use `#`. Demo forms use read-only fictional details.
- English is primary; the optional existing Malay translation is retained.
- `npm run check` and `npm run build`: passed.
- Chromium targeted checks: 8 viewports × 2 languages without horizontal overflow, successful sample membership form submission at each viewport, four social placeholders, and no uncaught page errors. Local assets/scripts were embedded for the checks; HTTP delivery and Lighthouse were not tested.
- Existing full interaction reports are historical. The archival Astro reference still uses its labelled legacy schema and is not deployed.

See `final-content-results.json` for the targeted results.
