# V7 testing report

Complete production HTML with local CSS, JavaScript and image assets embedded in Chromium; HTTP navigation blocked, CSP and network delivery not measured.

## Responsive results

| Viewport | EN | BM | V6 height (EN) | V7 height (EN) | Reduction |
|---|---|---|---:|---:|---:|
| 320x568 | Pass | Pass | 19571 px | 11632 px | 40.6% |
| 390x844 | Pass | Pass | 19551 px | 10841 px | 44.6% |
| 430x932 | Pass | Pass | 19614 px | 10652 px | 45.7% |
| 768x1024 | Pass | Pass | 12247 px | 8558 px | 30.1% |
| 1024x768 | Pass | Pass | 10751 px | 6560 px | 39.0% |
| 1366x768 | Pass | Pass | 10029 px | 6789 px | 32.3% |
| 1920x1080 | Pass | Pass | 10216 px | 6920 px | 32.3% |
| 2560x1440 | Pass | Pass | 10216 px | 6920 px | 32.3% |

Heights measured with committee gallery collapsed, default history milestone, reduced motion and English content. Expanded gallery intentionally increases height.

## Functional results

All eight viewports passed: history year buttons and previous/next; all eight history views; committee navigation and biography expansion; expanded committee layout in EN and BM; map selection; programme tabs; ticket plus/minus, fractional quantity normalisation and reset; participation choice and preserved inputs; demo form confirmation.

No-JavaScript fallback passed: all eight history milestones visible, full committee accessible through native details, both programme days visible. Desktop motion test passed manual scene selection, auto scroll control, and absence of progress indicator.

Original JSON byte comparison against supplied content.json and archived Astro JSON: identical. HTML IDs unique. V6-to-V7 English section spans compared: all official section content retained; only illustrative captions changed. Static production build and install passed.

## Limits

No live HTTP navigation, no actual Vercel delivery, no Lighthouse measurement. Embedded fixture bypasses CSP and network timing; responsive image srcset selection was not tested. Chromium only, not Safari or real mobile hardware. The old Astro source is archival, not an updated V7 framework project.

See qa/v7-results.json for recorded observations. Older QA scripts/reports are historical and not current verification.

## V7.1 branding verification
Production build and static checks passed. Chromium fixture with embedded local resources: branding and header layout passed 20/20 checks (10 widths including the eight original targets and 901/950px, two languages). No document overflow, logo/control overlap, desktop nav overlap, missing brand images or JavaScript page errors. PNG dimensions and multi-resolution ICO checked. Official JSON and hero kite SVG unchanged from V7. These are targeted branding checks, not a new live-site Lighthouse audit. Browser tab appearance after deployment and browser caching remain to be verified.


## Final organiser brief update (v2.1, 26 November 2026)

The earlier responsive and interaction reports below/above describe the previous content release. This update preserves the design, changes the festival wording and competition label, adds placeholder social anchors, and uses read-only fictional name/email values for the mock forms. See `qa/FINAL_CONTENT_CHECK.md` for current verification. Live Lighthouse remains pending.
