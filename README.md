<div align="center">
  <img src="site/assets/brand-mark.svg" width="78" height="78" alt="Rantau UK wau-inspired emblem">
  <h1>Rantau UK</h1>
  <p><strong>Far from home, close at heart.</strong><br><em>Jauh di rantau, dekat di hati.</em></p>
  <p>Malaysian Diaspora Network UK &nbsp;·&nbsp; WEB '26</p>
  <p><strong>Single-page website</strong> &nbsp;·&nbsp; English / Bahasa Melayu &nbsp;·&nbsp; Frontend only</p>
  <p><a href="#the-story">Our story</a> · <a href="#website-experience">Website experience</a> · <a href="#design-and-engineering">Design & engineering</a> · <a href="#getting-started">Run locally</a> · <a href="#deployment">Deploy</a> · <a href="#quality-assurance">Testing</a></p>
</div>

![Desktop homepage with the cinematic Malaysia–Britain journey, official tagline and calls to action](docs/screenshots/01-hero.webp)

> **Demo content — fictional organisation.** Rantau UK and its people, history, figures, venues and contact details are fictional, as specified by the WEB '26 project brief. The website is a competition entry, not an operational membership or ticketing service.

## The story

To *merantau* is to leave home to find your way in the world. For Malaysians studying, working or raising families abroad, that journey can also mean finding a new community without losing a connection to home.

The fictional Rantau UK story begins in 1998 with six postgraduate students sharing news through a mailing list in London. It grows into a volunteer-run network of community associations, helping new arrivals settle in, supporting members through difficult moments and celebrating Malaysian heritage together.

| Founded | Affiliated associations | Regional chapters | Registered members | Volunteer-run |
| :---: | :---: | :---: | :---: | :---: |
| 1998 | 42 | 7 | 5,800+ | 100% |

*Organisation figures are supplied fictional data from the competition brief.*

The website translates that story into an interactive journey. A traditional **wau bulan** links Malaysia and Britain through cinematic imagery, before visitors discover the network, its history, the people behind it and its annual festival. The aim is to make a cultural community website feel welcoming, memorable and practical to navigate — without requiring a backend.

## Website experience

All five mandatory sections remain within one landing page. Compact previews and interactive controls reveal more information when visitors need it, rather than requiring them to scroll through every detail at once.

| Section | Experience |
| --- | --- |
| Home | A cinematic introduction with Malaysia, Across Borders and Britain scenes; scroll-linked motion on supported desktop layouts and manual scene selection. |
| **About** | The meaning of *merantau*, the organisation's story, five key facts and an interactive map linked to all seven regional chapters. |
| **History** | An exhibition of eight milestones from 1998 to 2026, with year selection and previous/next navigation. |
| **Vision & Mission** | The official statements, four commitments and three values: Muhibbah, Gotong-royong and Hormat. |
| **Committee** | A compact leadership preview and an expandable gallery of eight fictional committee members, with biographies and quotes. |
| **Flagship Event** | Festival Rantau 2027, including all five activities, the two-day programme, event statistics and a demo ticket planner. |
| Get involved | Membership, volunteering and stall application demonstrations alongside fictional community testimonials. |

### Explore the network

| About & regional chapters | Interactive history exhibition |
| :---: | :---: |
| [![About section with seven-chapter map](docs/screenshots/02-about.webp)](docs/screenshots/02-about.webp) | [![History exhibition showing the 1998 milestone](docs/screenshots/03-history.webp)](docs/screenshots/03-history.webp) |
| Select a map marker or chapter from the accompanying list. | Explore one milestone at a time, with all eight stories retained in the HTML. |

| Vision, mission & values | Expanded committee gallery |
| :---: | :---: |
| [![Vision, mission, four commitments and three values](docs/screenshots/04-vision.webp)](docs/screenshots/04-vision.webp) | [![Expanded committee showing fictional member portraits and biographies](docs/screenshots/05-committee.webp)](docs/screenshots/05-committee.webp) |
| Official statements and commitments presented in a clear editorial layout. | Full leadership information is available on demand within the same page. |

### Festival Rantau 2027

*A taste of all 13 states, in one London field.* The fictional festival takes place on 12–13 June 2027 at Riverside Fields, London. The festival experience brings the event overview, cultural activities, programme and ticket estimation together in one section.

| Festival overview | Programme & ticket planner |
| :---: | :---: |
| [![Festival Rantau 2027 overview and illustrative festival imagery](docs/screenshots/06-festival.webp)](docs/screenshots/06-festival.webp) | [![Two-day programme and ticket estimator with quantity controls](docs/screenshots/07-planner.webp)](docs/screenshots/07-planner.webp) |

The ticket planner uses the supplied prices (£8 early bird, £12 standard day pass, £30 family pass, free for under-12s), integer quantity controls and a London-time early-bird deadline. It estimates costs only; no booking or payment is processed.

### Find your people

![Participation form alongside community testimonials](docs/screenshots/08-join.webp)

The participation area offers three ways to explore getting involved. Form validation and feedback are handled locally in the browser. Nothing is submitted, booked or paid, and personal form data is not transmitted or persisted.

### Designed for different screens and languages

<div align="center">
  <table>
    <tr>
      <th>Mobile · English</th>
      <th>Mobile · History</th>
      <th>Mobile · Bahasa Melayu</th>
    </tr>
    <tr>
      <td><a href="docs/screenshots/09-mobile-hero.webp"><img src="docs/screenshots/09-mobile-hero.webp" width="230" alt="English mobile homepage"></a></td>
      <td><a href="docs/screenshots/10-mobile-history.webp"><img src="docs/screenshots/10-mobile-history.webp" width="230" alt="Mobile history exhibition"></a></td>
      <td><a href="docs/screenshots/11-mobile-malay.webp"><img src="docs/screenshots/11-mobile-malay.webp" width="230" alt="Bahasa Melayu mobile homepage"></a></td>
    </tr>
  </table>
</div>

The layout adapts to phones, tablets, laptops and large desktops. Navigation becomes a compact mobile menu, content grids reflow, and the hero uses lighter motion on smaller screens. English is the primary language under the final organiser brief (v2.1, 26 November 2026); the optional Bahasa Melayu translation is a project enhancement. The EN/BM control switches the language without rebuilding the page, preserves form state and remembers the chosen language when browser storage is available.

*Screenshots in this README are actual Chromium renders of the included website, captured with local resources embedded and reduced motion enabled. They are not generated UI mockups or screenshots of a live deployment. The participation screenshot reflects the final sample-only demo form; the other screenshots show the same design before minor final wording updates. Click any gallery image to inspect the original capture.*

## Design and engineering

### Visual identity

The design combines contemporary editorial typography with Malaysian cultural motifs. Midnight navy, warm ivory, heritage gold and crimson form the core palette. The original wau-inspired brand mark is shared by the navigation, footer and favicon; the more detailed kite artwork belongs to the cinematic hero.

The photography-style scenes and committee portraits are AI-generated illustrations of fictional people and events. The historical network map is a schematic illustration. No real BPN logo or government crest is used.

### Technology stack

| Technology | Role in the project |
| --- | --- |
| HTML5 | Semantic, pre-rendered single-page content and accessible native controls. |
| CSS3 | Responsive layout, design tokens, bilingual visibility, perspective transforms and reduced-motion styles. |
| Native JavaScript (ES modules) | Scene motion, section navigation, chapter selection, history, committee, programme, ticket calculation and demo forms. |
| SVG, WebP, PNG & ICO | Original brand assets, responsive local imagery, illustrations and browser icons. |
| Node.js & npm | Lightweight local server, static validation and production build; no third-party npm dependencies in the deployable project. |
| JSON | Final, unchanged organiser content (v2.1) used as the source reference for the static page. |
| GitHub & Vercel | Source control and static hosting workflow. |
| Astro & TypeScript | Archived development reference only; not installed or executed by the final production build. |

### Interaction and delivery flow

```text
Official content.json (unchanged reference)
                 |
                 v
    Static bilingual HTML + CSS + assets
                 |
                 v
   Native JavaScript progressive enhancement
                 |
                 v
   npm run build -> dist/ -> Vercel static hosting
```

The final brief requires English, fictional notices, mock-only interactions, no real personal data collection, social links pointing to `#`, and UK time. The optional Malay interface is retained; participation forms use fixed fictional sample details. Essential content is rendered in HTML before JavaScript runs. The no-JavaScript fallback keeps all history milestones readable, both programme days visible and the complete committee accessible through native expandable details. The hero is a **2.5D experience**, using layered artwork, CSS 3D perspective and scroll/pointer-driven transforms, rather than a WebGL scene. This avoids adding a heavy rendering engine.

### Competition alignment

| Judging criterion | Weight | Design response |
| --- | :---: | --- |
| Visual design & creativity | 25% | Original wau branding, cinematic storytelling, cultural imagery and consistent typography. |
| UX & navigation | 20% | Sticky section navigation, bilingual controls, compact previews and mobile-first adaptations. |
| Functionality & responsiveness | 20% | Interactive map, history, committee, programme, ticket controls and demo forms. |
| Brief requirements & content | 20% | All five mandatory sections, original JSON preserved and visible fictional-content notices. |
| Website performance (Lighthouse) | 15% | Static delivery, compressed local assets, responsive image sources, minimal JavaScript and no runtime framework dependency. |

## Getting started

**Prerequisite:** Node.js 22 or 24 LTS is recommended. Open a terminal in the project root (the folder containing `package.json`).

```bash
npm ci
npm run dev
```

Open **http://localhost:4321/** in your browser.

| Command | Purpose |
| --- | --- |
| `npm ci` | Initialise the locked, dependency-free root project. |
| `npm run dev` | Serve the editable `site/` directory locally. |
| `npm run check` | Validate the original JSON, required sections, referenced assets and root dependency manifest. |
| `npm run build` | Run static validation and produce `dist/`. |
| `npm run preview` | Preview the generated production site. |

For production preview, stop the development server first (`Ctrl+C`), or specify a different port with `npm run preview -- --port 4322`.

### Project structure

```text
rantau-uk/
├── README.md             # Project introduction and guide
├── content.json          # Final organiser content v2.1 (unchanged)
├── site/                 # Editable, deployable website
│   ├── index.html        # Static bilingual landing page
│   ├── styles.css        # Design system, layout and motion
│   ├── init.js           # Initial language preference
│   ├── main.js           # Browser interactions
│   ├── assets/           # Brand, hero, portraits and other artwork
│   └── favicon files    # Browser and Apple touch icons
├── tools/                # Local server, validation and build scripts
├── docs/screenshots/     # Actual website captures for documentation
├── qa/                   # Test observations and historical reports
├── astro-source/         # Archived framework development reference
├── package.json          # Root commands and configuration
├── package-lock.json     # Root lockfile
└── vercel.json           # Static deployment and security headers
```

**Maintenance:** Edit `site/` for website changes. The final v2.1 JSON is preserved as the competition reference, not dynamically consumed by the static build. Changing it or the archived Astro templates alone will not regenerate the landing page. The Astro archive retains its legacy v2.0 schema separately and contains an older dependency tree and is not an independently verified framework build; update and audit it before any future use.

## Deployment

The included `vercel.json` configures a static deployment. Push the project root to GitHub, import the repository in Vercel and use these settings:

| Setting | Value |
| --- | --- |
| Framework preset | Other |
| Root directory | `./` (the directory containing `package.json`) |
| Install command | `npm ci --ignore-scripts --no-audit --no-fund` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | Supported LTS, preferably 22.x or 24.x |
| Environment variables | None required |

The optional `SITE_URL` environment variable supplies the production origin for canonical and social image metadata. The build can also use Vercel's production URL when available. The provided configuration sets content security, framing, referrer and other HTTP headers. `node_modules/`, `dist/`, `.astro/` and `.vercel/` are excluded from Git.

After deployment, open the public URL and verify navigation, assets, mobile layouts and the interactive features before submission. No database, API key or payment integration is required.

## Quality assurance

The [final content verification](qa/FINAL_CONTENT_CHECK.md) records the latest v2.1 compliance and targeted browser checks.

Before the final content-only update, the project recorded full-page Chromium checks across eight resolutions in English and Bahasa Melayu, plus targeted branding checks at two additional tablet widths. The static production build also passed after applying the final organiser content.

| Verification | Recorded result |
| --- | --- |
| Production build and static validation | Passed |
| Full-page responsive checks | 16/16 (previous full checks; repeated targeted layout checks after final content update) |
| Functional test suites | 8/8 previously recorded viewport suites; final sample membership form checked at all eight widths |
| Targeted responsive branding checks | 20/20 (ten viewports, two languages) |
| Final organiser JSON v2.1 | Byte-for-byte preserved |
| Third-party root npm dependencies | 0 |
| Root offline npm audit | 0 reported vulnerabilities |
| Live-site Lighthouse & network verification | Pending deployment |

<details>
<summary><strong>Responsive test matrix</strong></summary>

| Device class | Viewport | English | Bahasa Melayu |
| --- | --- | :---: | :---: |
| Small mobile | 320 × 568 | Pass | Pass |
| Mobile | 390 × 844 | Pass | Pass |
| Large mobile | 430 × 932 | Pass | Pass |
| Tablet portrait | 768 × 1024 | Pass | Pass |
| Tablet landscape | 1024 × 768 | Pass | Pass |
| Laptop | 1366 × 768 | Pass | Pass |
| Desktop | 1920 × 1080 | Pass | Pass |
| Large desktop | 2560 × 1440 | Pass | Pass |

</details>

The recorded pre-content-update tests cover map selection, all history views, committee expansion and biographies, programme tabs, ticket calculation and reset, demo forms and navigation. The browser checks used embedded local resources because HTTP navigation was restricted; they do not establish live delivery, CSP enforcement, network performance or compatibility with every browser. The root offline audit is not a security audit of the archived Astro project.

**Lighthouse:** No measured Lighthouse scores are claimed. Once the site is hosted, run Chrome DevTools → Lighthouse for both Mobile and Desktop with Performance, Accessibility, Best Practices and SEO enabled. See the [Lighthouse verification notes](qa/LIGHTHOUSE.md).

Additional documentation: [Testing report](TESTING.md) · [Asset manifest](ASSET_MANIFEST.md) · [Asset provenance and usage](ASSET_LICENCES.md) · [AI usage](AI_USAGE.md).

## AI-assisted development

AI was used as part of the WEB '26 development process, including creative direction, source implementation, visual asset generation, translation, design refinement and testing. ChatGPT and Claude contributed to development; the entrant reviewed and tested the website locally and supplied interface feedback. The deployed website does not require an AI service.

The original organiser content is retained unchanged. Generated artwork is illustrative, and fictional identities are not represented as real individuals or documentary photographs. Asset provenance and limitations are recorded in the accompanying documentation.

---

<div align="center">
  <img src="site/assets/brand-mark.svg" width="44" alt="Rantau UK emblem"><br>
  <strong>Two countries, one heartbeat.</strong><br>
  <em>Built for WEB '26 · Far from home, close at heart.</em>
</div>
