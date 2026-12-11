# RancoTech UI Implementation Report

**Date:** 11 December 2026 · **Branch:** `master` (local only; not committed, pushed or deployed)
**Blueprint:** `docs/RancoTech_Complete_Website_UI_UX_Design_Reference.md`
**Media list:** `docs/MEDIA_ASSET_REQUIREMENTS.md`
**Updates (same day):** the four evidence-dependent sections are finished on every page (section 13), and all eight client logos are published (section 14). Sections 4–6 below reflect the current state.

## 1. Summary

The whole site has been rebuilt to the reference's layout system:
- a 1440 px container on a 12-column grid
- split headings, with supporting text starting at column 9
- square surfaces and pill controls
- one flat hero colour per page family
- mono uppercase labels
- a hide-on-scroll header with a mega menu
- a black footer

RancoTech's own brand, copy and data are used throughout.

All 17 existing pages are redesigned and every route and redirect is unchanged. The stack is unchanged too: React 19, React Router 7, Vite 6, Tailwind 4, static prerendering, SEO and structured data, the sitemap and robots.txt, Google Analytics, the contact and newsletter forms, WhatsApp, the GitHub Action and `.htaccess`. No dependencies were added.

## 2. Approved tokens as implemented

| Token | Value | Where |
|---|---|---|
| Primary | `#0D5F53` (`brand-700`) with tints `brand-50/100/300/900/950` | `@theme`, `src/index.css` |
| Secondary | `#FF6F00` (`accent-500`) with `accent-50/100/700` | `@theme` |
| Fonts | Bricolage Grotesque 700 (headings), Instrument Sans 400–700 (body), DM Mono 400–500 (labels, buttons) | `index.html` (Google Fonts), `@theme` |
| Container / gutters | 1440 max; 64 (≥1024) / 32 (768–1023) / 16 (<768) | `.shell`, `--gutter` |
| Header | 80 px desktop, 64 px below 1024 | `--header-h` |
| H1 | 72/72 desktop → 43/43 below 1024 | `.t-h1` |
| Section padding | 96 desktop; 64 below 1024 (reference marks this [E]) | `.section` |
| Neutrals | ink `#161616`, solid `#000`, muted `#7a7579`, surfaces `#fbfbfb / #f5f5f5 / #f2f2f2 / #faf9f9`, dark band `#211e20`, line `rgba(0,0,0,.15)` | `@theme` |

The full type scale from reference section 6 (Display XL 99, H1 72, H2-large 55, H2 41/45, H3 34/37, H4 28/30, Subtitle 24/26, Lead 21/27, Body-L 18/21, Body 16/20, Small 12/18, Label 12/16 mono, Button 14 mono) is available as `.t-*` classes. Sizes step at 1024 as the reference specifies.

**Brand colour mapping.** The reference's yellow button hover becomes orange. Its purple accent numerals become teal.

**Hero colour per page family:**

| Page family | Hero |
|---|---|
| Home, Legal, 404 | White |
| Services and service pages | Teal tint `#d6eee7` |
| Projects | Dark (blurred screenshot under a black overlay) |
| About | Orange tint `#ffe6d1`, headline `#c25200` |
| Reviews, FAQ | Pale teal `#eef8f5` |
| Contact | `#f2f2f2` |

## 3. Files

**New**
- `src/data/approvals.js`: publication gate for evidence-dependent content
- `src/data/media.js`: central media registry, 49 slots
- `src/lib/cx.js`: class-name helper
- `docs/UI_IMPLEMENTATION_REPORT.md` and `docs/MEDIA_ASSET_REQUIREMENTS.md`

**Rewritten**
- `src/index.css`: tokens, type scale, layout, pills, media and motion
- `src/components/ui.jsx`, `sections.jsx`, `Header.jsx`, `Footer.jsx`, `LegalPage.jsx`
- all files in `src/pages/`

**Restyled only (logic untouched)**
- `ContactForm.jsx`, `FloatingButtons.jsx`, `Layout.jsx` (skip link and reveal selector)
- `ScrollToTop.jsx` (comment)
- `PrivacyPolicyPage.jsx` and `TermsPage.jsx`: link colour now uses the brand token

**Unchanged:** `App.jsx`, `main.jsx`, `entry-server.jsx`, `scripts/prerender.mjs`, `src/seo/*`, `src/data/site.js`, `services.js`, `content.js`, `submitLead.js`, `.htaccess`, the workflow and `vite.config.js`. `index.html` changed only in its font link.

**Removed as unused after the redesign:** the old `IconTile`, `ProcessSteps`, `StatsRow` and `TestimonialCard` components, the grid background, blurred colour blobs, the marquee keyframes, and the old ink/brand colour steps.

## 4. Component library

| Component | File | Reference |
|---|---|---|
| `Container` (`.shell`), `Section` (tones: white, soft, grey, warm, dark, black, brand, tints) | ui.jsx | §4, §5 |
| `Label`, `Breadcrumbs` (mono trail as hero label) | ui.jsx | Section label |
| `RevealHeading` (word reveal) | ui.jsx | §15 Word reveal |
| `SplitHeading` (cols 1–8 / 9–12), `PageHero` | ui.jsx | Split section heading |
| `Button` (pill: solid, outline, accent-hover, light, ghost-light, sm) | ui.jsx | Pill button, small pill |
| `MediaFrame` (registry slot or sized placeholder) | ui.jsx | Media frame, §14 |
| `CheckList`, `TagList` (mono pill tags) | ui.jsx | Plan checklist, tag chip |
| `Gate` (approved → content, otherwise a fallback; same in dev and production) | ui.jsx | §21 Content fit |
| `AlternatingRow` (641/641, text inset 72) | sections.jsx | Home use cases |
| `MetricColumns`, `ProcessSection`, `StatsSection` (numbers once approved, otherwise the non-numerical track record) | sections.jsx | Metric / result columns |
| `BenefitCard`, `CardGrid` (4-up, 2×2 tablet, 1-up phone) | sections.jsx | Benefit card |
| `ProjectCard`, story tiles and features (Projects page) | sections.jsx, ProjectsPage.jsx | Story tile, Customers mosaic |
| `TestimonialColumns`, `TestimonialsSection` (quotes once approved, otherwise three review routes) | sections.jsx | Result columns |
| `LogoStrip` ("Trusted by our clients": the 8 approved client logos) | sections.jsx | Logo strip |
| `StandardsSection` (six engineering-practice boxes; certification badges below once approved) | sections.jsx | Badge box |
| `FaqList` (square accordion), `FaqSection`, `LinkRows` | sections.jsx | Accordion, list rows |
| `CtaBand` (centred `#f5f5f5`), `FlushSplit`, `SplitCta` (50/50 colour) | sections.jsx | Email CTA, colour split CTA |
| `EmailCapture` (448×48 pill + inset 143×40 button), `NewsletterBand` | sections.jsx | Email capture |
| `Header`, mega menu, mobile panel | Header.jsx | §9 |
| `Footer` (black; groups on columns 4, 7, 10) | Footer.jsx | §19 |
| Carousel with progress bars and a pause control | ProjectsPage.jsx | Carousel selector, pause control |

## 5. Page by page

| Page | Template | Section sequence |
|---|---|---|
| Home | §10 | Split hero → full-bleed hero media with neutral demo panel → client logos → intro (55/55 statement + bold lead-in paragraphs) → overview media → two alternating rows (web, mobile app) → process columns → track record* → full-bleed diagram → 8 service cards → selected work → client reviews* → standards we work to → FAQ → teal split CTA → newsletter → footer |
| Services | Product rows | Teal split hero with 1297×478 media → 7 service rows on `#faf9f9` (text left, 4:3 media right) → process → CTA band |
| Service pages ×7 | Product / Use case | Teal hero, text left and 633×633 media right → offerings (3-up cards) → dark "what's included" band with checklist and 16:9 feature media → timelines and technology → process → related projects → FAQ → other-services link rows → teal split CTA |
| Projects | Customers | Full-bleed dark hero with 3 selector cards, progress bars and pause → mosaic (2 squares + wide tile) → alternating 1:1 image / tinted panel features → client logos → track record* → CTA |
| About | About | Orange 50/50 hero with square media flush right → label/text rows (story, mission, vision) → value cards → technology list rows → 4:3 media → track record* → process → CTA |
| Reviews | Results columns | Pale teal hero with a Fiverr reviews pill → client reviews* (quotes once approved; review routes now) → track record* → CTA |
| FAQ | Resources / article rail | Pale teal hero → accordion (8 cols) + sticky grey service box → CTA |
| Contact | Contact sales | `#f2f2f2`, text left (H1 55, next steps, direct contact rows), white form panel at column 7 (633 wide at x729) → map |
| Privacy, Terms | Legal / Job | Split title block → sticky "On this page" list + text column from column 5 (x507) |
| 404 | Split hero | Display 99 title → link rows |

\* evidence-dependent: shows a finished, truthful fallback until approved (sections 6 and 13).

## 6. Evidence-dependent content

`src/data/approvals.js` controls publication. Development and production now render the same thing (section 13).

| Key | Content | Status | What visitors see now |
|---|---|---|---|
| `projects` | The five live client sites | **Published** (`true`). Please confirm each client has authorised the listing. | Projects and project cards |
| `testimonials` | 11 reviews in `content.js` | Not approved | Three review routes: Fiverr profile, live work, free consultation |
| `stats` | 50+ projects, 11+ countries, 5.0 rating, 2 hrs (`site.js`) | Not approved | Non-numerical track record (`trackRecord` in `content.js`) |
| `trustBadges` | Certification badges (`HOME-BADGE-*` slots) | Not approved; no genuine badges supplied | Engineering practices only; the badge row is hidden |
| `APPROVED_CLIENT_LOGOS` | `public/clients/client1–8.webp` | **Published**: all 8 approved by the site owner | The logos themselves (section 14) |

**Prose and SEO claims** (all neutralised in this update; no figures remain on the site):
- About hero lead: "in 11+ countries" → "in India and abroad".
- About story: "a 5.0 rating and a long list of repeat customers" removed.
- FAQ answer: "more than 11 countries, including …" → "clients in India and abroad — our published work includes a repair service in the Netherlands". The FAQPage JSON-LD follows automatically.
- Reviews hero: the country list is replaced with where to read reviews.
- `src/seo/meta.js`: "50+ projects", "5.0 client rating" and "11+ countries" removed from `/`, `/about` and `/testimonials`. "Within 2 hours" was removed from `/contact`.
- Reply time ("usually within 2 hours on business days") is part of the unapproved `stats` set, so the prose was reworded to "during business hours, Monday to Saturday" (from `SITE.hours`). It changed in the FAQ answer, the FAQ and service-page CTAs, the default CTA band, the Contact page next steps and the contact-form success message.
- Structured data never contained ratings or reviews (no `aggregateRating` or `Review`), and still does not.

## 7. Motion and interaction

| Behaviour | Implementation |
|---|---|
| Header hide/show | Slides up on scroll down past 80 px and returns on scroll up (300 ms). Transparent at the top, white with a `0 1px 2px -1px` shadow once scrolled. White text and inverted pills over the dark Projects hero. Shows again when anything in it gets keyboard focus. |
| Mega menu | Opens on hover or click and fills the container width at y=80. Rail plus two columns with hairlines. Height animates 200 ms `cubic-bezier(0,0,.2,1)` when switching menus; open/close is 150 ms opacity plus translate. Escape returns focus to the trigger; clicking outside closes it. `inert` when closed. |
| Mobile panel | Full-height panel under the bar. Top pill row, 56 px accordion rows with round chevrons, grey expanded groups with mono sub-headings, secondary links and contact pills pinned to the bottom. Page scroll locks while open; Escape and route changes close it; it closes when the window grows to desktop. |
| Reveal | Blocks fade and rise 8 px (500 ms). Large headings reveal word by word (700 ms, 40 ms stagger). Content stays visible without JS. |
| Hover | Solid pills invert to white with a black outline. Header pills fill orange. Card images zoom 1.03 (300 ms). Arrows shift 3 px. Benefit cards darken to `#f2f2f2`. |
| Accordion | Native `<details>`, with height animated through `::details-content` where supported. |
| Carousel | 7 s per slide, driven by the progress bar's `animationend`. Pauses on hover; round pause/play control. |
| Hero demo | Six rows appear once on load (400 ms each, 150 ms stagger). No looping motion. |
| Reduced motion | Reveals, word animations, demo rows and smooth scroll are off. The carousel does not autoplay, and its pause control is hidden. |

All listeners (scroll, keydown, pointerdown, matchMedia, IntersectionObserver) are removed on cleanup.

## 8. Responsive fixes beyond the reference

- Navigation labels never wrap (`white-space: nowrap`).
- 4-up card grids become 2×2 at tablet width and 1-up on phones. Process and stats columns do the same, and their dividers adapt.
- Long pill labels were shortened ("Explore web development"; services rows show "Explore" with the service name for screen readers) so nothing overflows at 320.
- The small "Get a quote" pill in the mobile bar hides below 360 px.

## 9. Verification

All checks ran locally:
- **Production checks** used `dist/` behind a static server that mimics the `.htaccess` clean URLs, in headless Chrome 159 driven over the DevTools protocol.
- **Dev server** (`npm run dev`) was checked for the same output as production.
- **Analytics and form endpoints** (GA, Web3Forms, Google Apps Script) were blocked during tests. No form was submitted.

| Check | Result |
|---|---|
| `npm run lint` | Pass, 0 errors and 0 warnings |
| `npm run build` | Pass. 16 routes plus 404 prerendered, sitemap (16 URLs) and robots.txt written |
| Automated tests | None exist in the project |
| Routes | All 17 routes render at all 9 widths |
| Horizontal overflow | 153 of 153 runs (17 routes × 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920) have none, and no element sits outside the viewport |
| Alignment | Header logo, H1 and footer logo share a left edge at every width: 16 / 32 / 64, and 233 at 1920, matching the reference |
| Type | H1 is 72/72 at ≥1024 and 43/43 below. All three fonts load |
| Console | No errors or warnings on any page. The not-found URL logs its intended HTTP 404 |
| Hydration | No hydration warnings on the prerendered pages |
| SEO | Titles, descriptions, canonical URLs, Open Graph tags and JSON-LD (Organization, Service, BreadcrumbList, FAQPage) are present as before. GA tags are intact |
| Gating | Production HTML contains no unapproved quotes, figures, logos, badges or dev-preview markers |
| Mega menu | Panel at x64, y80, 1297 wide. Height animates 368 → 301 between menus. Escape closes it and focuses the trigger |
| Mobile menu | Opens with scroll lock, groups expand, Escape closes |
| Header | Hidden after scrolling down; back at 80 px with white fill and shadow after scrolling up |
| Keyboard | Tab order: skip link → logo → Services → Work → Company → Contact → Get a free quote → WhatsApp, each with a visible 3 px ring |
| Reduced motion | Reveal content shows at full opacity with no transform. The carousel stays put and the pause control is hidden |
| Carousel | Advances after 7 s and stops when paused |

**Bugs found and fixed during testing:**
- The header's `translate` made it the containing block of the fixed mobile panel, collapsing the panel. The header now leaves `translate` unset while visible.
- Transitions listed `transform`, but Tailwind 4 utilities use the `translate` property, so the slides snapped. The transition lists now name `translate`.
- The Projects hero backdrop was too busy; it is now blurred.
- The Company trigger was highlighted on /contact.
- A stats heading implied the figures were verified.

## 10. Chrome integration and DevRev comparison

The Claude in Chrome tools were not available in this session; the extension exposed no browser tools. Instead of live side-by-side comparison with devrev.ai:
- Visual comparison used the measurements in the reference document (positions, sizes, ratios, spacing) against measurements and screenshots of the local build in headless Chrome.
- Measured matches at 1440: hero label at y≈130 (ref 128), H1 72/72 near y160, lead at x950 and 411 wide, pills 40 high, header 80, contact panel at x729 and 633 wide, legal column at x507 (ref ≈496–502), container left edges as in section 7.

DevRev's site was not reopened. Once Chrome tools are available, a targeted side-by-side check of the Home hero, mega menu and Projects hero against the live reference is the remaining comparison step.

## 11. Known gaps and decisions for you

1. **Media:** 44 placeholder slots need real assets (see `MEDIA_ASSET_REQUIREMENTS.md`). The Home hero's grey "interface panel" is a placeholder too.
2. **Approvals:** confirm client authorisation for the five projects. To publish the reviews, figures, logos or badges, see section 13.4.
3. **Not tested:** Safari, Firefox, real touch devices and screen readers. Headless Chrome emulation covers layout breakpoints only.
4. **Team photos:** `public/team/*.png` are kept but not placed, because there is no team-grid content.
5. **Typography choices:** the reference's body line-heights (16/20, 18/21) are used for marketing copy. Long-form text (FAQ answers, legal) uses 1.55–1.6 for readability.

## 12. Running it

```bash
npm run dev       # http://localhost:5173 — renders the same content as the production build
npm run build     # production build + prerender into dist/ (gated content excluded)
npm run lint
```

## 13. Update: completing the evidence-dependent sections

### 13.1 Root cause of the unfinished states

`Gate` had three outcomes: approved → render; production → render nothing; dev server → render the unapproved content inside a dashed orange outline with a "Dev preview · unapproved" tag. Four of the five keys (`testimonials`, `stats`, `clientLogos`, `trustBadges`) were false, so:
- the dev server showed four outlined preview blocks;
- production silently dropped those sections, so Home, Projects, About and Testimonials differed between the two builds;
- the Testimonials page in production was reduced to a one-line Fiverr link.

Nothing had a designed state between "approved" and "absent".

### 13.2 What changed

**Approval system.**
- `Gate` is now `approved ? children : fallback`, the same in every build.
- `isVisible` and the dev-only marker are removed.
- `clientLogos: false` became `APPROVED_CLIENT_LOGOS`, a list of cleared logo files, so logos can be published one client at a time.
- No approval value was switched on.

**The four sections:**

| Section | Pages | Approved state (unchanged data) | State shown now |
|---|---|---|---|
| Client strip (`LogoStrip`), **superseded by section 14** | Home, Projects | Cleared logos in one row | **Home:** "Recent client work" with the five published project names as typographic wordmarks. **Projects:** "Recent project types" (from the project categories), because the names are already on that page. One row at ≥1280, 3+2 grid at 640–1279, 2 columns on phones. |
| Track record (`StatsSection`) | Home, Projects, About, Testimonials | The four figures as 72 px teal numerals | Four non-numerical columns with line icons: live work you can visit, clients in India and abroad, timelines agreed in writing, direct contact. Each line is grounded in the project data or the FAQ. 4-up desktop, 2×2 tablet, stacked phone; same dividers as before. |
| Client reviews (`TestimonialsSection`) | Home, Testimonials | Quote columns (3 on Home with "View all reviews", all 11 on the Testimonials page with a Fiverr pill) | Three linked columns: Fiverr reviews (external), live work (`/projects`) and a free consultation (`/contact`). No quotations are shown. |
| Standards we work to (`StandardsSection`) | Home | The six-practice grid, plus a "Certifications" badge row from `HOME-BADGE-1…6` | Six outlined boxes with Lucide icons: secure development, code quality, responsive engineering, performance, accessibility, testing & reliability. 6-up at ≥1280, 3-up from 768, 2-up from 360, 1-up below. 205×270 at 1440; height grows with text. |

`BadgeGrid` was merged into `StandardsSection`. Each practice is tagged **Practice** when it comes from the documented process or service scope (`processSteps`, FAQ, `services.js`: SSL, secure authentication, monitoring, backups, device testing, SEO foundations). Accessibility is tagged **Objective** because nothing on the site verifies it. No ISO, SOC 2, GDPR, HIPAA, OWASP or partner claims are made, and no badge imagery is used.

**Testimonials page** is now: pale teal hero with "Reviews on Fiverr" → client reviews section ("Check our work for yourself") → track record → CTA. The "Client reviews" links are back in the mega menu, the mobile menu and the footer on every build.

**Original data kept untouched:**
- the 11 reviews, the `STATS` figures and the 8 logo files;
- the `HOME-BADGE-*` registry slots.

New data in `content.js`:
- `trackRecord` and `engineeringPractices`;
- `clientLogos`, now records with a `name`. Only client1 is identifiable from its artwork, as Bharath First School.

**Files changed in this update:**
- `src/data/approvals.js`, `src/data/content.js`
- `src/components/ui.jsx` (`Gate`), `sections.jsx`, `Header.jsx`, `Footer.jsx`, `ContactForm.jsx` (success text only)
- `src/pages/HomePage.jsx`, `ProjectsPage.jsx`, `AboutPage.jsx`, `TestimonialsPage.jsx`, `FaqPage.jsx`, `ContactPage.jsx`, `ServiceDetailPage.jsx`
- `src/seo/meta.js` (descriptions only)

### 13.3 Verification of this update

| Check | Result |
|---|---|
| `npm run lint` | Pass, 0 errors and 0 warnings |
| `npm run build` | Pass. 16 routes plus 404 prerendered; sitemap (16 URLs) and robots.txt written |
| Automated tests | None exist in the project |
| Responsive sweep (production build) | 153 of 153 runs (17 routes × 9 widths) without horizontal overflow; no console errors apart from the intended 404 |
| Section measurements | All four sections at all 9 widths on every page that uses them: no clipped text (the only hit was the intentional `sr-only` label), no overlapping items, no broken images, no dashed outlines. Section padding 96 at ≥1024 and 64 below |
| Production HTML | Contains the new sections on Home, Projects, About and Testimonials. Contains none of: "Dev preview", "unapproved", "50+", "11+", "5.0", "2 hours", "2 hrs", review names, logo files, `HOME-BADGE`, `aggregateRating`, ISO, SOC 2, HIPAA |
| Dev server | Home, Projects, About and Testimonials render the same sections as production, with no markers or dashed outlines |
| Keyboard | The three review links take focus in order with the 3 px ring |
| Reduced motion | 0 of 34 reveal blocks on Home are offset or transparent |
| Hydration | No hydration warnings |
| Routes and redirects | `App.jsx`, `.htaccess` and `scripts/prerender.mjs` unchanged |

Screenshots of the sections at 375, 768 and 1440 were captured during testing in the session scratchpad (not part of the repository). Claude in Chrome was not available, so headless Chrome was used again.

### 13.4 Still needing your confirmation

1. **Reviews:** if the 11 Fiverr reviews may be quoted on this site, set `testimonials: true`. Home then shows three quotes and the Testimonials page shows all 11.
2. **Figures:** confirm all four, including the 2-hour reply time, then set `stats: true`. Once confirmed, the reply-time prose can say "within 2 hours" again if you want.
3. **Logos:** done; all eight are approved and published (section 14).
4. **Certifications:** only real ones. Supply the artwork for `HOME-BADGE-*` and set `trustBadges: true`.
5. **Accessibility:** once an audit has been done, its tag can change from Objective to Practice (`engineeringPractices` in `content.js`).
6. **Track-record wording:** "India and abroad" rests on the published projects (a school in Perambalur, a repair service in the Netherlands). The Netherlands location comes from the existing project description.

## 14. Update: client logos published

The site owner approved every logo in `public/clients/` for use on the site. The text fallback (project names or project types) is removed, and the shared `LogoStrip` now shows the logos.

| Item | Detail |
|---|---|
| Logos integrated | **8**: `client1.webp`, `client2.webp`, `client3.webp`, `client4.webp`, `client5.webp`, `client6.webp`, `client7.webp`, `client8.webp` (the folder holds no other files). Files are unchanged. |
| Approval config | `APPROVED_CLIENT_LOGOS` in `src/data/approvals.js` lists all eight paths. Removing a path takes that logo off the site without deleting the file. `stats`, `testimonials` and `trustBadges` are unchanged (still `false`). |
| Data | `clientLogos` in `src/data/content.js`: path, intrinsic width and height (160×160; client2 168×160; client3 193×160) and `name`, known only for client1 (Bharath First School). |
| Alt text | client1: "Bharath First School logo". The others: "Client logo". No company names are invented. |
| Pages | Home (after the hero media) and Projects (after the features). These are the only places `LogoStrip` was used; no new placements. |
| Component | `LogoStrip` in `sections.jsx`. Label "Trusted by our clients". The 2-column-wide label sits beside the row at ≥1440 and above it below that. Logos keep their original colours at 90% opacity (100% on hover), with no filters, cards, borders or shadows. Each logo sits in a 72 px slot (64 px below 1024), `height: 100%`, `width: auto`, `object-fit: contain`. `width`/`height` attributes reserve space (no layout shift); `loading="lazy"`. The text-fallback code and its unused `projects` import are removed. |
| Layout | One row of 8 at ≥1024 (spread across the container); 4 columns × 2 rows from 768; 2 columns × 4 rows below 768. |

**Verification** (production build behind the `.htaccess`-style static server, and `npm run dev`, both in headless Chrome):

| Check | Result |
|---|---|
| `npm run lint` | Pass, 0 errors and 0 warnings |
| `npm run build` | Pass. 16 routes plus 404 prerendered; sitemap (16 URLs) and robots.txt written |
| Prerendered HTML | `index.html` and `projects.html` each contain all eight `/clients/clientN.webp` paths and the "Trusted by our clients" label. No page contains the old fallback text |
| Widths 1920, 1440, 1280, 1024, 768, 430, 390, 375, 320 on Home and Projects | 8 of 8 images rendered and decoded at every width, in dev and production. 0 broken, 0 stretched (rendered ratio matches the file), 0 overlaps, no horizontal overflow. Rows: 1 at ≥1024, 2 at 768, 4 at ≤430. Rendered size 72 px high on desktop and 64 px below |
| Alignment | The logo row spans the container exactly (x64–1216 at 1280, x288–1376 at 1440 beside the label) |
| Dev vs production | Identical measurements; no approval or preview text |
| Console | No errors, warnings or failed image requests |

**Note on visual size:** the logo files are 160 px squares with built-in transparent padding, which varies by file. Logos with more padding look smaller even in equal slots: client6 (Orion wordmark) and client7 (shield). The files were not edited. Tighter-cropped versions would even out the row.
