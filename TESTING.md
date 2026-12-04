# Quality assurance — final competition release

## Scope

Production HTML with local images, CSS and scripts embedded in Chromium. HTTP navigation blocked; network delivery, CSP and Lighthouse not measured.

## Responsive regression

| Viewport | English | Malay | Default page height (EN) | Functional suite |
| --- | :---: | :---: | ---: | :---: |
| 320x568 | Pass | Pass | 12,159 px | Pass |
| 390x844 | Pass | Pass | 11,344 px | Pass |
| 430x932 | Pass | Pass | 11,224 px | Pass |
| 768x1024 | Pass | Pass | 9,144 px | Pass |
| 1024x768 | Pass | Pass | 6,847 px | Pass |
| 1366x768 | Pass | Pass | 7,077 px | Pass |
| 1920x1080 | Pass | Pass | 7,163 px | Pass |
| 2560x1440 | Pass | Pass | 7,163 px | Pass |

**16/16 default layout checks and 8/8 functional viewport suites passed.** The expanded discovery and itinerary were also checked for overflow in both languages. Each viewport suite verifies the four discovery profiles, map/region sync, all eight history views, committee expansion/biography, selections on both programme days, £42 combined test estimate, activity/ticket reset, translated itinerary, three sample-only demo forms and mobile menu/Escape when applicable. No JavaScript page errors, missing fragment targets, visible broken images or detected horizontal layout overflow in the checked states.

## Accessibility and interaction review

Targeted review using [WCAG 2.2](https://www.w3.org/TR/WCAG22/): 1.3.1 semantics, 1.4.3 contrast, 2.1.1 keyboard, 2.4.1 bypass blocks, 2.4.7 visible focus, 2.4.11 focus not obscured, 2.5.3 label in name, 2.5.8 target size, 3.1.1/3.1.2 language and 4.1.2 names/roles/states. Not a full WCAG conformance audit.

| Viewport | Focus positions traversed | Wholly obscured by sticky header | Unnamed controls in AX tree | Eligible solid-text contrast samples below AA threshold |
| --- | ---: | ---: | ---: | ---: |
| 390x844 | 94 | 0 | 0 | 0 / 311 |
| 1366x768 | 100 | 0 | 0 | 0 / 317 |

- Focusable native buttons, labelled radio/checkbox controls, native details, the existing skip link and tab keyboard handling are retained. The sticky header height informs scroll offset; focus correction prevents complete obscuring. New controls generally use 44px hit areas or larger wrappers; map has an accessible chapter list. No exhaustive all-target geometry or image-background contrast audit was performed.
- Keyboard activation: skip link, radio arrow navigation, SVG map Enter, programme arrow keys and activity Space, ticket increment Enter and itinerary details Enter passed. Mobile menu Escape tested.
- Motion: manually enabling still mode, selecting a scene in still mode, auto scroll resume and simulated system reduced-motion preference passed.
- Clipboard: manual fallback with selected read-only text passed; success path tested with a mocked Clipboard API. Actual HTTPS system clipboard has not been verified.
- Printing: the handler invoked a stubbed print function and print media showed the plan while hiding the unrelated page. Real printer dialog and Save as PDF output not verified.
- JavaScript-disabled fallback: all eight milestones, all eight committee members through native details, both programme days and all four recommendation paths remain accessible.
- No screen reader or assistive-device user trial, comprehensive contrast over photographs, browser zoom audit, or cross-browser certification completed.

## Content and build

The root `content.json` is byte-for-byte identical to the supplied organiser v2.1 file (SHA-256 `b764e94d56e85457f4fcf57e004cf085c3039fc49a584467a9d10828aee888b3`). `npm run check` passed 237 field/structure assertions, including all display fields from mandatory sections and optional involvement/testimonials, official social placeholders, date metadata and ticket calculation values. Image prompt metadata and optional design suggestions are retained in the JSON, not rendered as required copy. Production build passed. A deliberate 1998 milestone text mutation in a temporary copy was correctly rejected by the checker.

## Limits and evidence

- [Browser regression results](qa/competition-enhancement-results.json) and [accessibility observations](qa/accessibility-observations.json) are measured in Chromium with embedded local resources. The fixture bypasses network loading, responsive srcset selection and production CSP.
- [Live Lighthouse verification](qa/LIGHTHOUSE.md) is outstanding. No public URL or actual scores were verified.
- Root deployable manifest contains zero third-party packages. Archived Astro dependencies are not installed/audited as part of this release.
- Earlier QA files are historical evidence, not current validation. Actual human usability testing remains optional and unperformed.
