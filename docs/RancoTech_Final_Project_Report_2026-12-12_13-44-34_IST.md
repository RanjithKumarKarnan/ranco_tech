# RancoTech — Final Project Report and Development Handover

| | |
|---|---|
| **Report generated** | 2026-12-12 13:44:34 IST (Asia/Kolkata) |
| **Project** | RancoTech marketing website (`rancotech-website` v1.0.0) |
| **Location** | `/Users/mac/AVG/Demo/ranco_tech` |
| **Branch** | `master` (local only) |
| **Latest commit** | `51968f6` — "feat : complete ui design updated" (2026-12-11 12:30:41 +0530; 33 files, +4,215 / −1,089). **Pushed**: the local `origin/master` ref equals `51968f6` |
| **Working tree** | Clean: 0 modified, 0 untracked, before this report was written. The report is the only new file |
| **Status** | Redesign complete, committed and locally verified. **The live site is currently blank** (see the alert below). Media, some content approvals and the email integration are pending (section 27) |

> **🔴 Critical — live site outage (found 2026-12-12 13:38 IST).** `https://www.rancotechnology.com/` returns HTTP 200 with the **unbuilt source `index.html`**: the `<!--app-head-->` and `<!--app-html-->` markers are not replaced, and the script tag points to `/src/main.jsx`. That file is served as `text/plain`, and browsers will not run a module with that MIME type. **Result: a blank white page** (confirmed in real Chrome: empty title, empty `#root`, no text). Every other path returns 404: `/projects`, `/about`, all service pages, `/sitemap.xml`, `/robots.txt`, `/favicon.png`, `/og-image.png`, `/clients/*`, `/assets/*`, `/404.html`, and the three legacy redirects. Hostinger reports `last-modified: Sat, 12 Dec 2026 06:30:53 GMT` (12:00:53 IST) on the homepage. The server holds repository source files instead of the `dist/` build output. Details and next steps: [section 22.3](#223-live-deployment-state-checked-2026-12-12) and [26.1](#261-high-priority-before-launch).

This document supersedes `RancoTech_Final_Project_Report_2026-12-11_12-21-52_IST.md` and is the authoritative reference for future development sessions. The source code has not changed since that report; it is the same as commit `51968f6`. Wherever earlier documents disagreed with the code, the code was treated as the source of truth; corrections to earlier reports are listed in [section 26.4](#264-corrections-to-earlier-documentation). Measurements marked **new** were run on 2026-12-12 while preparing this report. Results marked **historical** come from the 2026-12-11 sessions.

---

## Table of contents

1. [Project overview](#01-project-overview)
2. [Executive summary](#02-executive-summary)
3. [Technology stack](#03-technology-stack)
4. [Project folder structure](#04-project-folder-structure)
5. [Application architecture](#05-application-architecture)
6. [Pages and routes inventory](#06-pages-and-routes-inventory)
7. [UI/UX design system](#07-uiux-design-system)
8. [Header, navigation and footer](#08-header-navigation-and-footer)
9. [Homepage section inventory](#09-homepage-section-inventory)
10. [Services module](#10-services-module)
11. [Projects and portfolio](#11-projects-and-portfolio)
12. [Client logo integration](#12-client-logo-integration)
13. [Trust, statistics and testimonials](#13-trust-statistics-and-testimonials)
14. [Reusable component inventory](#14-reusable-component-inventory)
15. [Media asset registry](#15-media-asset-registry)
16. [Animations and micro-interactions](#16-animations-and-micro-interactions)
17. [Responsive design](#17-responsive-design)
18. [Forms and business functionality](#18-forms-and-business-functionality)
19. [SEO and static prerendering](#19-seo-and-static-prerendering)
20. [Performance and code quality](#20-performance-and-code-quality)
21. [Accessibility](#21-accessibility)
22. [Git and deployment architecture](#22-git-and-deployment-architecture)
23. [Testing and verification](#23-testing-and-verification)
24. [Implementation history](#24-implementation-history)
25. [Completed features inventory](#25-completed-features-inventory)
26. [Remaining tasks and known issues](#26-remaining-tasks-and-known-issues)
27. [Production readiness assessment](#27-production-readiness-assessment)
28. [Development handover](#28-development-handover)
29. [Future development rules](#29-future-development-rules)
30. [Final project summary](#30-final-project-summary)

---

## 01. Project overview

**Business.** RanCoTech (legal name Ranco Technology), founded 2022, is a web, mobile app and software development company in Trichy, Tamil Nadu, India (`src/data/site.js`). It offers seven services: website development, mobile apps, e-commerce, custom software, UI/UX design, SEO and digital marketing, and hosting and maintenance.

**Website's purpose:** generate leads through the contact form, WhatsApp, phone and email. The site also presents services and live client work, and ranks for service searches through prerendered, SEO-tagged pages.

**Current state.** All 17 pages (16 indexable routes plus 404) were rebuilt to the layout system in `docs/RancoTech_Complete_Website_UI_UX_Design_Reference.md`, which is derived from devrev.ai's layout patterns. The rebuild uses RancoTech's own brand, copy and data. Routes, SEO, prerendering, forms, analytics and deployment configuration were preserved.

The work was done in three passes on 2026-12-11, then committed by the owner as `51968f6` and pushed to `origin/master`:
1. Full redesign.
2. Completion of the evidence-dependent sections (no more dev-preview states).
3. Publication of all eight client logos.

---

## 02. Executive summary

| Area | Condition |
|---|---|
| UI/UX | Complete across all pages. One container, 12-column grid, split headings, square surfaces, pill controls, flat hero colour per page family, black footer |
| Responsive | Measured at 9 widths × 17 routes (153 runs) with no horizontal overflow (**new**) |
| Code | `npm run lint`: 0 errors, 0 warnings. `npm run build`: passes and prerenders 17 HTML pages (**new**). No automated tests exist |
| Content | 5 projects and 8 client logos are published. The 11 testimonials and 4 headline figures exist in data but are unpublished; finished, truthful fallbacks are shown instead |
| Media | 49 registry slots: 5 supplied (project screenshots) and 44 without assets. Of those 44, 37 are visible grey placeholders on the site |
| Integrations | Google Sheets lead capture is wired. **Web3Forms email is not configured** (placeholder key). GA4 (2 IDs) and WhatsApp work |
| Deployment | Redesign pushed to `master`. **Live site currently blank**: source files instead of `dist/` on the server (22.3). Workflow unchanged: any push to `master` deploys |
| Remaining | **Restore the live site with the correct build first.** Then: media production; approval of reviews and figures; Web3Forms key; one unconfirmed About-page claim; cross-browser, device and screen-reader testing |

---

## 03. Technology stack

Versions were read from `package.json` (declared range) and `node_modules/*/package.json` (installed) (**new**).

| Technology | Declared | Installed | Role |
|---|---|---|---|
| React / React DOM | ^19.0.0 | 19.2.4 | UI, `hydrateRoot` on prerendered pages |
| React Router DOM | ^7.5.0 | 7.13.1 | `BrowserRouter` (client), `StaticRouter` (prerender) |
| Vite | ^6.2.0 | 6.4.1 | Dev server, client build, SSR build for prerendering |
| @vitejs/plugin-react | ^4.3.4 | 4.7.0 | JSX and fast refresh |
| Tailwind CSS + @tailwindcss/vite | ^4.1.2 | 4.2.1 | Utility CSS; tokens in `@theme` (`src/index.css`) |
| lucide-react | ^0.487.0 | 0.487.0 | Line icons (navigation, cards, practices, track record) |
| react-icons | ^5.5.0 | 5.6.0 | Brand icons only: `FaWhatsapp` (floating button), `SiFiverr` (footer) |
| ESLint (+ @eslint/js, react-hooks, react-refresh, globals) | ^9.21.0 etc. | 9.39.4 / 5.2.0 / 0.4.26 / 15.15.0 | Linting (`eslint.config.js`) |
| @types/react, @types/react-dom | ^19 | — | Editor types only; the project is plain JavaScript/JSX |

- **Language:** JavaScript (ES modules) and JSX; no TypeScript.
- **Runtimes:** Node v24.18.1 and npm 11.16.0 locally; Node 20 in CI.
- **Styling:** Tailwind utilities plus a small component layer in `src/index.css`. There is no CSS-in-JS. Class joining uses `src/lib/cx.js`.
- **Animation:** CSS transitions and keyframes with an IntersectionObserver (`Layout.jsx`); there is no animation library.
- **Third parties:**
  - Google Fonts (Bricolage Grotesque, Instrument Sans, DM Mono)
  - Google Analytics 4 (`G-BPB2WP2DN5`, `G-0VG2CHH8ZM`)
  - Google Apps Script web app (lead sheet)
  - Web3Forms (email, unconfigured)
  - Google Maps embed (Contact)
  - WhatsApp click-to-chat
- **Dependency count:** 7 runtime and 9 dev dependencies, as declared in `package.json`.

---

## 04. Project folder structure

Generated files, `node_modules/`, `dist/`, `.git/` and `.DS_Store` are excluded.

```
ranco_tech/
├── .github/workflows/deploy.yml   CI: build and deploy to Hostinger on push to master
├── docs/
│   ├── RancoTech_Complete_Website_UI_UX_Design_Reference.md   Layout blueprint (DevRev-derived measurements)
│   ├── UI_IMPLEMENTATION_REPORT.md                            Redesign log (sections 1–14)
│   ├── MEDIA_ASSET_REQUIREMENTS.md                            Media slot list for asset production
│   ├── RancoTech_Final_Project_Report_2026-12-11_12-21-52_IST.md   Previous report (superseded)
│   └── RancoTech_Final_Project_Report_2026-12-12_13-44-34_IST.md   This report
├── public/                        Copied to dist/ as-is
│   ├── .htaccess                  Clean URLs, 301s, 404, caching, compression (Apache/Hostinger)
│   ├── clients/client1–8.webp     Client logos (all published)
│   ├── projects/*.webp            5 project screenshots (published)
│   ├── team/*.png                 2 team photos (kept, not placed)
│   ├── og-image.png, favicon.png
├── scripts/prerender.mjs          Renders every route to HTML; writes sitemap.xml and robots.txt
├── src/
│   ├── main.jsx                   Client entry: hydrate (prerendered) or render (dev)
│   ├── entry-server.jsx           Build-time SSR entry used by prerender.mjs
│   ├── App.jsx                    Route table
│   ├── index.css                  Design tokens, type scale, pills, media frames, motion
│   ├── components/
│   │   ├── Layout.jsx             Shell: skip link, Header, <main>, Footer, WhatsApp, reveal observer
│   │   ├── Header.jsx             Fixed header, mega menu, mobile panel, Logo
│   │   ├── Footer.jsx             Black footer
│   │   ├── ui.jsx                 Primitives (Container, Section, SplitHeading, Button, MediaFrame, Gate …)
│   │   ├── sections.jsx           Composed sections (rows, metrics, cards, logos, reviews, FAQ, CTAs …)
│   │   ├── LegalPage.jsx          Template for Privacy and Terms
│   │   ├── ContactForm.jsx        Lead form
│   │   ├── FloatingButtons.jsx    WhatsApp button
│   │   └── ScrollToTop.jsx        Scroll reset and #hash scrolling on navigation
│   ├── pages/                     11 page components (section 6)
│   ├── data/
│   │   ├── site.js                Business facts, socials, STATS (unpublished)
│   │   ├── services.js            7 services: copy, SEO, offerings, timelines, FAQs, related projects
│   │   ├── content.js             Projects, logos, testimonials, process, FAQs, track record, practices
│   │   ├── media.js               Central media registry (49 slots)
│   │   └── approvals.js           Publication switches and approved logo list
│   ├── lib/
│   │   ├── submitLead.js          Google Sheet + Web3Forms submission
│   │   └── cx.js                  Class-name helper
│   └── seo/
│       ├── meta.js                Per-route title, description, JSON-LD; prerenderRoutes; head-tag renderer
│       └── usePageMeta.js         Keeps head tags correct during client navigation
├── index.html                     HTML shell: <!--app-head-->, <!--app-html-->, fonts, GA
├── vite.config.js, eslint.config.js, package.json, package-lock.json, README.md, .gitignore
```

---

## 05. Application architecture

### 5.1 Entry points and rendering

```mermaid
flowchart LR
  subgraph Build["npm run build"]
    A[vite build<br/>client bundle → dist/] --> B[vite build --ssr<br/>src/entry-server.jsx → dist-ssr/]
    B --> C[scripts/prerender.mjs]
    C -->|render(route) for 16 routes + /404| D[dist/*.html<br/>head tags + app HTML]
    C --> E[dist/sitemap.xml<br/>dist/robots.txt]
    C -->|removes| F[dist-ssr/]
  end
  subgraph Browser
    G[dist/about.html] --> H[main.jsx]
    H -->|#root has children| I[hydrateRoot]
    H -->|empty, dev server| J[createRoot]
  end
  D --> G
```

- `src/main.jsx` wraps `<App/>` in `StrictMode` and `BrowserRouter`. It hydrates when `#root` already has content (production) and renders from scratch otherwise (`npm run dev`).
- `src/entry-server.jsx` renders `<App/>` inside `StaticRouter`. It also returns `renderHeadTags(getPageMeta(url))` and re-exports `prerenderRoutes` and `SITE`.

### 5.2 Routing and layout

```mermaid
flowchart TD
  App[App.jsx Routes] --> L[Layout]
  L --> ST[ScrollToTop] & SK[Skip link] & H[Header] & M["main#main → Outlet"] & F[Footer] & W[FloatingButtons]
  M --> P1[HomePage] & P2[ServicesPage] & P3["ServiceDetailPage (:slug)"] & P4[ProjectsPage] & P5[AboutPage] & P6[TestimonialsPage] & P7[FaqPage] & P8[ContactPage] & P9["PrivacyPolicyPage / TermsPage → LegalPage"] & P10[NotFoundPage]
  P1 & P2 & P3 & P4 & P5 & P6 --> S[sections.jsx]
  S --> U[ui.jsx]
  P7 & P8 & P10 --> U
```

`Layout` also runs `usePageMeta()` (head tags on navigation) and `useReveal()` (an IntersectionObserver that adds `.is-visible` to `.reveal` and `.reveal-words`; it is re-run per pathname and disconnected on cleanup).

### 5.3 Data, media and approvals

```mermaid
flowchart LR
  site[data/site.js<br/>SITE, STATS] --> pages
  services[data/services.js] --> pages & media[data/media.js] & meta[seo/meta.js]
  content[data/content.js<br/>projects, clientLogos, testimonials,<br/>processSteps, faqs, trackRecord,<br/>engineeringPractices] --> pages & media & meta
  approvals[data/approvals.js<br/>CONTENT_APPROVALS,<br/>APPROVED_CLIENT_LOGOS] --> sections[components/sections.jsx] & gate[ui.jsx Gate]
  media --> mf[ui.jsx MediaFrame]
```

- **Data:** static ES modules with no fetching, state store or CMS. Every page, menu, SEO tag and JSON-LD block reads from these files. Adding a service in `services.js` adds its route, menu entry, sitemap URL, JSON-LD and four media slots.
- **Media:** `MediaFrame id="…"` looks up the slot in `media.js`. If `src` is set it renders `<img>` with the slot's ratio, fit and position; otherwise it renders a sized grey placeholder labelled with the ID and size.
- **Approvals:** `Gate content="key" fallback={…}` renders its children when `CONTENT_APPROVALS[key] === true`, otherwise the fallback (default `null`). Development and production render the same thing. `StatsSection`, `TestimonialsSection` and `StandardsSection` call `isApproved()` directly to switch between published content and fallbacks.

---

## 06. Pages and routes inventory

**Counts** (**new**, from `src/App.jsx` and `src/seo/meta.js`):
- 11 page components.
- 10 static paths plus 1 dynamic path (`services/:slug`) give 16 indexable routes (`prerenderRoutes`).
- 3 legacy redirects and 1 catch-all 404.
- 17 HTML files are prerendered (16 routes plus `404.html`).

| Page | Route | Source | Purpose | Sections (in order) | Media slots | Status |
|---|---|---|---|---|---|---|
| Home | `/` | `pages/HomePage.jsx` | Main landing and lead entry | Section 9 | 6 rendered placeholders | Complete; media pending |
| Services | `/services` | `pages/ServicesPage.jsx` | Service overview | Teal hero + `SERVICES-HERO` → 7 service rows on `#faf9f9` (text, tags, "Explore" pill, 4:3 media) → `ProcessSection` → `CtaBand` | 8 placeholders | Complete; media pending |
| Service detail ×7 | `/services/:slug` | `pages/ServiceDetailPage.jsx` | One page per service | Section 10 | 3 placeholders each | Complete; media pending |
| Projects | `/projects` | `pages/ProjectsPage.jsx` | Portfolio | Section 11 | 5 supplied screenshots | Complete |
| About | `/about` | `pages/AboutPage.jsx` | Company story | Orange `FlushSplit` hero + `ABOUT-HERO` → story/mission/vision label rows → 4 value cards → technology list rows → `ABOUT-MEDIA` → `StatsSection` (track record) → `ProcessSection` → `CtaBand` | 2 placeholders | Complete; media pending; one unconfirmed claim (26.2) |
| Testimonials | `/testimonials` | `pages/TestimonialsPage.jsx` | Where to check client feedback | Pale teal `PageHero` + "Reviews on Fiverr" pill → `TestimonialsSection` ("Check our work for yourself", review routes) → `StatsSection` → `CtaBand` | none | Complete (fallback content; section 13) |
| FAQ | `/faq` | `pages/FaqPage.jsx` | 10 general questions | Pale teal hero → `FaqList` (8 columns) + sticky grey services box → `CtaBand` | none | Complete |
| Contact | `/contact` | `pages/ContactPage.jsx` | Lead capture | `#f2f2f2` field: H1, "What happens next" (3 steps), direct-contact rows (WhatsApp, call, email, location, hours) + `ContactForm` panel at column 7 → Google Maps iframe in a media frame | map only | Complete; email integration unconfigured |
| Privacy Policy | `/privacy-policy` | `pages/PrivacyPolicyPage.jsx` → `LegalPage` | Legal | Split title → sticky "On this page" list + text from column 5 | none | Complete |
| Terms of Service | `/terms` | `pages/TermsPage.jsx` → `LegalPage` | Legal | As above | none | Complete |
| 404 | `*` (`dist/404.html`) | `pages/NotFoundPage.jsx` | Not found, `noindex` | Display-size hero → `LinkRows` to main pages | none | Complete |

**Redirects:**
- `/servicespage` → `/services`
- `/testimonial` → `/testimonials`
- `/team` → `/about`

Each is a 301 in `public/.htaccess` and a client-side `<Navigate replace>` in `App.jsx`. Also, `/x.html` 301s to `/x` and trailing slashes 301 away (`.htaccess`).

**Service slugs:** `web-development`, `mobile-app-development`, `ecommerce-development`, `custom-software-development`, `ui-ux-design`, `seo-services`, `hosting-maintenance`.

---

## 07. UI/UX design system

All values were read from `src/index.css`, `src/components/ui.jsx` and `sections.jsx` (**new**).

### 7.1 Colour

| Token | Value | Use |
|---|---|---|
| `brand-700` (primary) | `#0D5F53` | Links, icons, numerals, split CTA, theme colour |
| `brand-50 / 100 / 300 / 900 / 950` | `#eef8f5 / #d6eee7 / #7cc3b3 / #0a3a34 / #05211e` | Pale hero (Reviews, FAQ), Services hero, dark-band numerals, selection |
| `accent-500` (secondary) | `#FF6F00` | "RanCo" in the logo, pill hover fill on colour/dark, carousel progress |
| `accent-50 / 100 / 700` | `#fff5ec / #ffe6d1 / #c25200` | Error box, About hero, About headline, "Objective" tag, required marker |
| `ink` / `solid` / `muted` | `#161616` / `#000` / `#7a7579` | Text / solid pills, footer / placeholders |
| `surface-1 / 2 / 3 / warm / dark` | `#fbfbfb / #f5f5f5 / #f2f2f2 / #faf9f9 / #211e20` | Cards / CTA band / Contact, grey / service rows / dark band |
| `line` / `line-dark` | `rgba(0,0,0,.15)` / `rgba(255,255,255,.1)` | All hairlines |
| `placeholder` / `placeholder-dark` | `#e8e8e8` / `#302e2f` | Empty media slots |
| `.text-dim` | 60% of `currentColor` | Secondary text on any surface |

### 7.2 Typography

- **Fonts:**
  - Bricolage Grotesque 700 (`font-display`, all headings)
  - Instrument Sans 400–700 (`font-sans`, body)
  - DM Mono 400–500 (`font-mono`, labels and buttons)
- All three are loaded from Google Fonts with `display=swap` (`index.html`).
- Sizes step once, at 1024 px:

| Class | <1024 | ≥1024 | Notes |
|---|---|---|---|
| `.t-display` | 43/43 | 99/99 | 404 title |
| `.t-h1` | 43/43 | 72/72 | Hero H1, −1 px tracking |
| `.t-h1-article` | 40/40 | 64/64 | Available |
| `.t-numeral` | 41/41 | 72/72 | Metric numerals |
| `.t-h2-lg` | 34/36 | 55/55 | Default `SplitHeading` size |
| `.t-h2` | 27/30 | 41/45 | Rows, CTAs |
| `.t-h3` / `.t-h4` | 24 / 20 | 34/37 / 28/30 | |
| `.t-sub` | 20 | 24/26 | Metric and review captions |
| `.t-lead` | 16 | 21/27 | Hero paragraph, 60% colour |
| `.t-body-l` / `.t-body` | 15 / 15 | 18/21 / 16/20 | |
| `.t-prose` | 16/1.6 | 18/1.55 | FAQ answers and legal text |
| `.t-small` | 12/18 | 12/18 | |
| `.t-label` | 12/16 mono, uppercase, +0.5 px | same | Section labels |
| `.pill` text | 14/14 mono, uppercase, −2% | same | Buttons |

### 7.3 Layout, spacing and breakpoints

| Item | Value |
|---|---|
| Container | `.shell`: `width: min(1440px, 100% − 2 × gutter)`, centred |
| Gutters (`--gutter`) | 16 px (<768), 32 px (768–1023), 64 px (≥1024) |
| Header height (`--header-h`) | 64 px (<1024), 80 px (≥1024) |
| Grid | 12 columns, 32 px column gap. Split headings: title in columns 1–8 (max 768 px), aside from column 9 (x≈950 at 1440), lead max 411 px |
| Section padding | `.section` 64 px (<1024) / 96 px (≥1024); `.section-compact` 48 / 64 |
| Hero top padding | `PageHero` 128 / 160 px; colour heroes 192 px at ≥1024 |
| Breakpoints | Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536) plus custom 360 px and 1440 px queries in a few components |
| Spacing | Tailwind 4 px scale, using the reference values 8, 16, 24, 32, 48, 64, 96 |

### 7.4 Surfaces, controls and media

- **Surfaces:** square corners everywhere. The exceptions are service feature media (12 px radius) and form inputs (4 px).
- **Shadows:** none, apart from the scrolled header (`0 1px 2px -1px rgba(0,0,0,.1)`).
- **Borders:** 1 px `line`.
- **Pills** (`.pill`, 40 px high, 18 px side padding; `.pill-sm` 32 px). Variants:
  - `pill-solid`: black, inverts to white with a black outline on hover
  - `pill-outline`
  - `pill-accent-hover`: header pills, orange fill on hover
  - `pill-light` and `pill-ghost-light`: for dark surfaces
- **Buttons:** `Button` wraps these variants for internal links (`to`), external links (`href`, new tab) and `<button>`.
- **Cards:**
  - `BenefitCard`: `#fbfbfb`, 32 px padding, line icon bottom-left; turns `#f2f2f2` on hover when linked; a dark teal variant exists
  - Standards boxes: 1 px outline, 20 px padding
  - Metric columns: no fill, vertical hairlines
- **Media:**
  - `.media` sets `aspect-ratio: var(--ar)`, with an optional mobile ratio `--ar-m` below 768 px
  - images use `object-fit: cover` (or `contain`) with the slot's object position
  - the ratio is reserved before load
- **Ratios in use:** ≈1.97:1 home hero, 16:9, 4:3, 1:1, 641:314 (wide story tile), ≈2.71:1 services hero, 5:3 badges (reserved).

### 7.5 Relation to the DevRev reference

The following were taken from the reference measurements:
- grid, gutters, container and type scale
- split-heading pattern, label style and pill geometry
- header and mega-menu behaviour, footer column positions (groups at columns 4, 7 and 10)
- media ratios and section rhythm

RancoTech supplies its own:
- colours: teal and orange replace DevRev's purple accent and yellow hover
- open-source fonts in place of DevRev's licensed fonts
- copy, data, logo wordmark, projects and logos

No DevRev text, images, video, fonts or code are used.

**Hero colour per page family:**

| Page family | Hero |
|---|---|
| Home, legal, 404 | White |
| Services | Teal tint `#d6eee7` |
| Projects | Dark image hero |
| About | Orange tint `#ffe6d1` |
| Reviews, FAQ | Pale teal `#eef8f5` |
| Contact | `#f2f2f2` |

---

## 08. Header, navigation and footer

**Header** (`src/components/Header.jsx`, 380 lines)

| Aspect | Implementation |
|---|---|
| Desktop (≥1024) | Fixed, z-50, 80 px high. Logo wordmark ("RanCo" orange, "Tech" teal). Nav: **Services ▾**, **Work** (`/projects`), **Company ▾**, **Contact**. Labels are `white-space: nowrap`, items 44 px pills. Right side: WhatsApp outline pill and "Get a free quote" solid pill (both `pill-accent-hover`) |
| Mega menu | One panel (`#mega-panel`) below the bar, container width: a rail (title, text, link) plus two columns with hairline-separated items (icon, title, one-line description). **Services:** Build (web, mobile, e-commerce, custom software) and Design & grow (UI/UX, SEO, hosting). **Company:** Company (About, Client reviews, FAQ) and Get in touch (Contact, WhatsApp, Email). Opens on hover or click. The height animates between menus (measured in `useLayoutEffect`). Escape closes and returns focus to the trigger; clicking outside closes. The panel is `inert` when closed. Triggers carry `aria-expanded` and `aria-controls` |
| Scroll | Transparent at the top. After 80 px, scrolling down hides it (`-translate-y-full`); scrolling up brings it back with a white fill and shadow (300 ms). It reappears when anything in it receives focus. `/projects` (dark hero) uses white text and inverted pills while at the top |
| Mobile (<1024) | 64 px bar: logo, small "Get a quote" pill (hidden below 360 px) and a round menu button (`aria-expanded`, label switches Open/Close). The panel is fixed below the bar, full height and scrollable. It contains top pills, 56 px accordion rows (Services, Company) with round chevrons and grey expanded groups with mono sub-headings, plain Work and Contact rows, and Privacy, Terms and contact pills pinned at the bottom. Body scroll locks while open. Escape, route change, or widening to ≥1024 closes it |
| Listeners | scroll (passive), keydown and pointerdown, and `matchMedia` change. All are removed on cleanup |

**Footer** (`src/components/Footer.jsx`)
- Black background with a 12-column grid. The logo occupies columns 1–3.
- **Services** group at column 4: the 7 services.
- **Company** group at column 7: About us, Projects, Client reviews, FAQ, Contact.
- **Contact** group at column 10: email, phone, location, plus "Follow us" with LinkedIn, Instagram and Fiverr.
- Below a hairline: © line, Privacy Policy and Terms of Service.
- Phones and tablets use 2 columns. There is no newsletter in the footer; it sits on the Home page instead.

**Other global elements:**
- Skip link: a pill visible on focus.
- WhatsApp floating button: 48 px green circle at the bottom right, `aria-label` set.
- `ScrollToTop`: resets scroll on navigation and scrolls to `#hash` targets with a 96 px header offset.

---

## 09. Homepage section inventory

Source: `src/pages/HomePage.jsx` (**new**, in render order).

| # | Section | Component | Content source | Media |
|---|---|---|---|---|
| 1 | Split hero: label, H1, lead, two pills | `SplitHeading` | inline copy | — |
| 2 | Full-bleed hero media with a neutral "interface panel" (6 grey rows that appear once on load) | `MediaFrame` + `DemoPanel` | — | `HOME-HERO` placeholder |
| 3 | **Trusted by our clients**: 8 logos | `LogoStrip` | `clientLogos`, `APPROVED_CLIENT_LOGOS` | 8 logo files |
| 4 | Intro: 55 px statement + 4 bold-lead paragraphs (columns 9–12) | `Section` | `reasons` (inline) | — |
| 5 | Overview media | `MediaFrame` | — | `HOME-OVERVIEW` placeholder |
| 6–7 | Alternating rows: website development, mobile app development | `AlternatingRow` ×2 | `services.js` | `HOME-ROW-WEB`, `HOME-ROW-APP` placeholders |
| 8a | Process: 4 numbered columns | `ProcessSection` | `processSteps` | — |
| 8b | **Our track record**: 4 non-numerical columns | `StatsSection` | `trackRecord` (fallback) | — |
| 9 | Full-bleed diagram | `MediaFrame` | — | `HOME-DIAGRAM` placeholder (4:3; 4:5 below 768) |
| 10 | "Everything you need to grow online": 7 service cards + dark "Book a free call" card | `CardGrid`, `BenefitCard` | `services.js` | — |
| 11a | Selected work: 3 project cards | `Gate projects`, `ProjectCard` | `projects` (Hepatology, Bharath First School, Pech Weg) | screenshots |
| 11b | **What clients say after working with us**: 3 review routes | `TestimonialsSection` | fallback `reviewRoutes` | — |
| 12 | **Standards we work to**: 6 practice boxes | `StandardsSection` | `engineeringPractices` | — |
| 13 | FAQ: 5 questions + "See all questions" | `FaqSection` | `faqs[1..5]` | — |
| 14 | Teal split CTA | `SplitCta` | inline | `HOME-CTA` placeholder |
| 15 | Newsletter band | `NewsletterBand` → `EmailCapture` | `submitLead` | — |

---

## 10. Services module

**Data shape** (`src/data/services.js`; 7 entries, 289 lines):
- `slug`, `name`, `icon` (Lucide), `summary`
- `metaTitle`, `metaDescription`, `h1`, `intro`
- `offerings[]` (title, text), `includes[]`
- `timelines[]` (label, value), `technologies[]`
- `faqs[]`: 4 per service, 28 in total
- `projects[]`: project IDs for "Related work"

**Overview page** (`/services`): one row per service with a "Explore" pill (service name in `sr-only` text) linking to `/services/:slug`.

**Detail template** (`ServiceDetailPage.jsx`), in order:
1. Teal hero: breadcrumbs, H1, intro, two pills; text in columns 1–6, `SERVICE-*-HERO` (1:1) on the right.
2. Offerings: `CardGrid` of 3.
3. Dark `#211e20` band: "What's included" checklist plus `SERVICE-*-FEATURE` (16:9, 12 px radius).
4. Timelines and technology: `TagList`.
5. `ProcessSection` on warm grey.
6. Related projects: rendered only if `projects.length > 0` and `projects` is approved. Web development shows 3; UI/UX design shows 1 (Sol Sprint); the other five services have none, so the section is omitted.
7. FAQ: the service's own 4 questions.
8. "Other services" `LinkRows`.
9. `SplitCta` with `SERVICE-*-CTA`.

An unknown slug renders the 404 page.

**Navigation relationships:**
- The mega menu, mobile menu, footer and Home cards all read from `services`.
- The Services overview links every detail page.
- Each detail page links all the other services.

**Per-service SEO:** `Service`, `BreadcrumbList` and `FAQPage` JSON-LD (section 19).

---

## 11. Projects and portfolio

**Data** (`content.js` `projects`, all published via `projects: true`):

| ID | Title | Category | Live URL | Services | Screenshot (actual px) |
|---|---|---|---|---|---|
| `pech-weg` | Pech Weg | Local service business (NL) | pech-weg.nl | Web Development | 1280×735 |
| `sol-sprint` | Sol Sprint | Web3 game website | solsprint.xyz | UI/UX Design, Web Development | 1280×661 |
| `school-of-hepatology` | School of Hepatology | Medical education (SGPGIMS Lucknow) | schoolofhepatology.com | Web Development | 1280×597 |
| `bharath-first-school` | Bharath First School | School website | bharathfirstschool.com | Web Development | 1280×613 |
| `18-siddhars-research` | 18 Siddhars Research | Research institution | 18siddharsresearch.com | Web Development | 1280×707 |

**Projects page** (`ProjectsPage.jsx`), in order:

1. **Full-bleed dark hero** carousel (`ProjectsHero`). The headline sits bottom-left.
   - **Backdrop:** the active project's screenshot, blurred (`blur-xl`, `scale-110`) under a 75% black overlay.
   - **Selector cards:** three, each with a thumbnail, category, title, `aria-pressed` and an orange progress bar.
   - **Timing:** each slide runs 7 s (`SLIDE_MS`). The progress bar's `animationend` advances to the next slide.
   - **Pausing:** hovering pauses the carousel. A round pause/play button (`aria-label` switches) sits beside it.
   - **Reduced motion:** no autoplay, and the pause button is hidden.
2. **Mosaic** ("Every one is live"): two square `StoryTile`s and one wide (641:314) tile.
3. **Alternating features:** 1:1 image beside a tinted panel, for the remaining two projects.
4. **Logo strip** (section 12).
5. **Track record**, then `CtaBand`.

**Elsewhere:**
- Home shows 3 project cards (4:3 crops).
- Web development and UI/UX service pages show related projects.

**Image positioning:** screenshots are anchored `top` and re-cropped to 4:3, 1:1 or 641:314.

**Authorisation:** client authorisation for listing the five projects is still to be confirmed by the owner (26.2).

---

## 12. Client logo integration

| Item | Current implementation (**new**) |
|---|---|
| Files | `public/clients/` holds exactly 8 files: `client1.webp` … `client8.webp` (160×160, except client2 168×160 and client3 193×160; 3.5–18 KB each) |
| Public paths | `/clients/client1.webp` … `/clients/client8.webp` (root-relative; work in dev and production) |
| Approval | `APPROVED_CLIENT_LOGOS` in `src/data/approvals.js` lists all 8 paths. The site owner approved all existing logos on 2026-12-11. Removing a path hides that logo without deleting the file |
| Data | `clientLogos` in `src/data/content.js`: `src`, `w`, `h`, `name`. Only client1 has a name (Bharath First School, read from its artwork); the rest are `null` |
| Alt text | "Bharath First School logo" / "Client logo" (no invented names) |
| Component | `LogoStrip({ className })` in `sections.jsx`; returns `null` if no approved logos. `<section aria-label="Trusted by our clients">` with a mono label "Trusted by our clients" |
| Rendering | Original colours, 90% opacity (100% on hover), no filters, cards, borders or shadows. Each logo sits in a slot 72 px high (64 px below 1024): `h-full w-auto max-w-full object-contain`, with `width`/`height` attributes to reserve space and `loading="lazy"`, `decoding="async"` |
| Layout | ≥1440: label in columns 1–2, logos spread across columns 3–12. 1024–1439: label above, 8 logos in one row across the container. 768–1023: 4 × 2 grid. <768: 2 × 4 grid |
| Pages | Home (after the hero media) and Projects (after the features). No other page uses it |
| Production | Both `dist/index.html` and `dist/projects.html` contain all 8 `/clients/…` paths (**new**) |
| Measured (**new**) | 8/8 loaded at all 9 widths on both pages; 0 stretched (rendered ratio equals intrinsic ratio); 0 overlaps; no overflow; rows 1 / 2 / 4 as designed |

**Known visual limitation:** padding inside the files varies, so client6 (Orion wordmark) and client7 (shield) look smaller in equal slots. Tightly cropped versions would fix this without code changes.

---

## 13. Trust, statistics and testimonials

### 13.1 The earlier preview issue and its resolution

After the redesign, `Gate` had three outcomes:
- approved content rendered normally;
- unapproved content was dropped silently in production;
- on the dev server, unapproved content showed inside a dashed orange outline marked "Dev preview · unapproved".

So four sections looked unfinished in development and were missing in production, and the two builds differed.

The fix had three parts:
- `Gate` became `approved ? children : fallback`, identical in both builds.
- Each section got a designed, truthful fallback.
- No approval switch was flipped to hide the problem.

Verified (**new**): no "Dev preview" or "unapproved" text and no dashed outlines in any built page.

### 13.2 Current state per section

| Section | Pages | UI | Published content | Unpublished (kept in data) | Fallback shown |
|---|---|---|---|---|---|
| Trusted by our clients | Home, Projects | Complete | **8 client logos** (approved) | — | — |
| Our track record (`StatsSection`) | Home, Projects, About, Testimonials | Complete | 4 non-numerical columns (`trackRecord`): sites you can visit; India and abroad; timelines in writing; direct contact | `STATS`: 50+ projects, 11+ countries, 5.0 rating, 2 hrs reply | Yes, until `stats: true` |
| What clients say (`TestimonialsSection`) | Home, Testimonials | Complete | 3 linked review routes: Fiverr profile, `/projects`, `/contact` | 11 reviews (name, country, text) in `testimonials` | Yes, until `testimonials: true` |
| Standards we work to (`StandardsSection`) | Home | Complete | 6 engineering-practice boxes | — | Badge row hidden until `trustBadges: true` |
| Testimonials page | `/testimonials` | Complete | Hero + review routes + track record + CTA | Quotes | — |
| "Client reviews" links | Mega menu, mobile menu, footer | Complete | Always shown | — | — |

### 13.3 Content classification

- **Approved and published:** 5 projects, 8 client logos, services copy, FAQs, process steps.
- **Existing but unpublished:**
  - 11 testimonials
  - 4 headline figures
  - `HOME-BADGE-1…6` slots (no artwork)
- **Truthful fallbacks:** `trackRecord` and `reviewRoutes`. Each line traces to project data, the FAQ or `SITE`.
- **Engineering practices** (`engineeringPractices`). These are not certifications:
  - Tagged **Practice**: Secure development, Code quality, Responsive engineering, Performance, Testing & reliability. Grounded in the process steps, FAQ and `services.js` (SSL, secure authentication, monitoring, backups, device testing, SEO foundations).
  - Tagged **Objective**: Accessibility, because it has not been verified.
- **Genuine certifications:** none supplied, and none claimed. No ISO, SOC 2, GDPR, HIPAA, OWASP or partner claims appear.
- **Claims awaiting confirmation:**
  - the four figures and the 11 reviews;
  - About story text "clients across India, Europe, North America and Asia" (26.2);
  - client authorisation for the five projects.

None of the unpublished figures or reviews are described anywhere on the site as verified.

---

## 14. Reusable component inventory

**Counting method:** 64 function components, counted with the pattern `const Name = (` in `src/**/*.jsx`. Of these, 31 are shared building blocks exported from `ui.jsx` (12) and `sections.jsx` (19). Two more are internal to `sections.jsx`: `ReviewRoutes` and `CtaActions`.

### 14.1 Primitives — `src/components/ui.jsx`

| Component | Purpose | Key props | Used in |
|---|---|---|---|
| `Container` | `.shell` container | `as`, `className` | Most pages, Footer, LegalPage |
| `Section` | Full-width band with tone and padding | `tone` (white, soft, grey, warm, dark, black, brand, brand-tint, brand-pale, accent-tint, brand-dark), `pad` (default, compact, none), `id` | Most pages |
| `Label` | Mono uppercase label | `as`, `className` | sections, pages |
| `Breadcrumbs` | Mono trail used as a hero label | `items` | Service, Projects, Contact, About, Legal |
| `RevealHeading` | Word-by-word reveal heading | `as`, `className` | Most sections |
| `SplitHeading` | Label row + title (columns 1–8) + aside (columns 9–12) | `label`, `title`, `as`, `size`, `text`, `action`, class overrides | Most sections |
| `Button` | Pill as Link, external anchor or button | `to`, `href`, `variant` (solid, outline, solid-accent, outline-accent, light, ghost-light), `size` (sm) | Everywhere |
| `MediaFrame` | Registry slot or sized placeholder | `id`, `dark`, `rounded`, `zoom`, `style` (`--ar` override), `children` | Home, Services, Service, Projects, About |
| `CheckList`, `TagList` | Check list; mono pill tags | `items`, `dark` | Service, Services, Projects, About |
| `Gate` | Approval switch | `content`, `fallback` | Home, Projects, Service |
| `PageHero` | Hero band with split heading | `tone`, `breadcrumbs`, `label`, `title`, `lead`, `actions`, `size`, `children` | Services, FAQ, Testimonials, 404 |

### 14.2 Sections — `src/components/sections.jsx`

| Component | Purpose / props | Used in | Responsive |
|---|---|---|---|
| `AlternatingRow` | Media + text row (`mediaId`, `label`, `title`, `text`, `action`, `reverse`, `tone`) | Home | Stacked <768, 50/50 above |
| `MetricColumns` | Columns with hairline dividers (`items`, `columns` 3 or 4, `dark`) | Internal: Process, Stats | 1 → 2 (sm) → 4 (lg), or 1 → 3 (md) |
| `ProcessSection` | 4 numbered steps (`label`, `title`, `text`, `tone`) | Home, Services, Service, About | As above |
| `StatsSection` | Figures if approved, else the track record (`tone`) | Home, Projects, About, Testimonials | 4-up / 2×2 / stacked |
| `BenefitCard`, `CardGrid` | Card and 4- or 3-up grid | Home, About, Service | 1 → 2 (sm) → 4 or 3 (lg) |
| `ProjectCard` | 4:3 project card with external link | Home, Service | Grid 1 → 3 |
| `TestimonialColumns` | Quote columns (used when approved) | Internal | 1 → 3 |
| `TestimonialsSection` | Quotes or review routes (`limit`, `title`, `linkToAll`, `tone`) | Home, Testimonials | 1 → 3 |
| `LogoStrip` | Client logos (`className`) | Home, Projects | Section 12 |
| `StandardsSection` | 6 practice boxes + optional badge row (`tone`) | Home | 1 → 2 (360) → 3 (md) → 6 (xl) |
| `FaqList`, `FaqSection` | `<details>` accordion; FAQ block with side text | FAQ, Home, Service | 4 + 8 columns at lg |
| `LinkRows` | Hairline list of links with icons | Service, 404 | — |
| `CtaBand` | Centred `#f5f5f5` CTA (`title`, `text`) | Services, Projects, About, Testimonials, FAQ | — |
| `FlushSplit`, `SplitCta` | 50/50 colour + flush media; teal CTA variant | About; Home, Service | Stacked <768 |
| `EmailCapture`, `NewsletterBand` | 448×48 pill field with inset button | Home | Full width on phones |

**Duplication control:**
- Every page composes these blocks, so there is one implementation per pattern: one metric-column pattern, one CTA pattern and one logo strip.
- Content comes from `src/data/*`, so copy changes need no component edits.

---

## 15. Media asset registry

**Counts** (**new**, from `src/data/media.js` and rendered pages):

| Metric | Value |
|---|---|
| Registry slots | **49** |
| Supplied (`src` set) | 5: `PROJECT-*` screenshots |
| Without an asset | 44 |
| Rendered as visible grey placeholders | **37**: Home 6, Services 8, service pages 21 (3 × 7), About 2 |
| Registered but not rendered | 7: `PROJECTS-HERO` (the hero uses blurred project screenshots instead) and `HOME-BADGE-1…6` (badge row hidden until certifications exist) |
| Other image files in `public/` | 8 client logos (in use), og-image 1200×630, favicon 64×64, 2 team photos (500×500, not placed) |
| Video | No video is implemented. `HOME-HERO`, `PROJECTS-HERO` and `SERVICE-*-FEATURE` may take a short muted loop later; `MediaFrame` currently renders `<img>` only |

### 15.1 Requirements table

Sizes are at a 1440 px viewport; export at 2×. WebP for photos, SVG for diagrams and badges. Responsive behaviour for every slot: full width at <768 with the same ratio, except `HOME-DIAGRAM` (4:5 on mobile).

| Page | Section | Slot ID | Recommended asset | Desktop size | Ratio | Format | Current path | Status |
|---|---|---|---|---|---|---|---|---|
| Home | Hero media, full bleed | `HOME-HERO` | Photo or short muted loop with product UI | 1425×724 | ≈1.97:1 | WebP (MP4 later) | — | **Needed** |
| Home | Overview media | `HOME-OVERVIEW` | Two product screens, light and dark | 1297×730 | 16:9 | WebP | — | **Needed** |
| Home | Row A: web development | `HOME-ROW-WEB` | Photo + website UI card | 641×480 | 4:3 | WebP | — | **Needed** |
| Home | Row B: mobile apps | `HOME-ROW-APP` | Photo + app UI card | 641×480 | 4:3 | WebP | — | **Needed** |
| Home | Process/technology diagram | `HOME-DIAGRAM` | Diagram, plus a separate 4:5 mobile version | 1425×1069 (375×469 mobile) | 4:3 / 4:5 | SVG | — | **Needed** |
| Home | Split CTA | `HOME-CTA` | Team at work | 713×534 | 4:3 | WebP | — | **Needed** |
| Home | Certification badges 1–6 | `HOME-BADGE-1…6` | Genuine certification logos only | 201×120 | 5:3, contain | SVG/PNG | — | Reserved, not rendered |
| Services | Hero | `SERVICES-HERO` | Wide team/workspace photo | 1297×478 | ≈2.71:1 | WebP | — | **Needed** |
| Services | Row per service (×7) | `SERVICES-ROW-{SLUG}` | Screen or photo for the service | 609×456 | 4:3 | WebP | — | **Needed** ×7 |
| Service pages (×7) | Hero, right half | `SERVICE-{SLUG}-HERO` | Photo with product UI | 633×633 | 1:1 | WebP | — | **Needed** ×7 |
| Service pages (×7) | Dark-band feature | `SERVICE-{SLUG}-FEATURE` | Screen recording still or UI composite (12 px radius) | 965×543 | 16:9 | WebP | — | **Needed** ×7 |
| Service pages (×7) | Split CTA | `SERVICE-{SLUG}-CTA` | Photo | 713×534 | 4:3 | WebP | — | **Needed** ×7 |
| Projects | Hero backdrop | `PROJECTS-HERO` | Video or photo | 1568×990 | ≈16:10 | WebP/MP4 | — | Optional; not rendered |
| About | Hero portrait, flush right | `ABOUT-HERO` | Portrait or team photo | 705×705 | 1:1 | WebP | — | **Needed** |
| About | Office/culture | `ABOUT-MEDIA` | Office or team photo | 933×700 | 4:3 | WebP | — | **Needed** |
| Projects | Pech Weg | `PROJECT-PECH-WEG` | Website screenshot | registry 1280×800 (file 1280×735) | cover, top | WebP | `/projects/pech-weg.webp` | Supplied |
| Projects | Sol Sprint | `PROJECT-SOL-SPRINT` | Website screenshot | registry 1280×800 (file 1280×661) | cover, top | WebP | `/projects/sol-sprint.webp` | Supplied |
| Projects | School of Hepatology | `PROJECT-SCHOOL-OF-HEPATOLOGY` | Website screenshot | registry 1280×800 (file 1280×597) | cover, top | WebP | `/projects/school-of-hepatology.webp` | Supplied |
| Projects | Bharath First School | `PROJECT-BHARATH-FIRST-SCHOOL` | Website screenshot | registry 1280×800 (file 1280×613) | cover, top | WebP | `/projects/bharath-first-school.webp` | Supplied |
| Projects | 18 Siddhars Research | `PROJECT-18-SIDDHARS-RESEARCH` | Website screenshot | registry 1280×800 (file 1280×707) | cover, top | WebP | `/projects/18-siddhars-research.webp` | Supplied |

The `{SLUG}` values are the seven service slugs in upper case (for example `SERVICE-WEB-DEVELOPMENT-HERO`).

**Also a placeholder:** the Home hero's grey "interface panel" (`DemoPanel`). Replace it with real RancoTech UI, or remove it if the final hero asset already contains UI.

**Replacement workflow:**
1. Put the file in `public/media/`.
2. Set `src` and `alt` on the slot in `src/data/media.js`.
3. Run `npm run build`.

No component change is needed; see `docs/MEDIA_ASSET_REQUIREMENTS.md` for per-slot notes.

---

## 16. Animations and micro-interactions

| Behaviour | Implementation | Timing |
|---|---|---|
| Header hide/show and fill | `translate` and background transition, toggled by scroll direction | 300 ms ease-in-out |
| Mega menu open/close | opacity + translate + visibility; `inert` when closed | 150 ms `ease-standard` |
| Mega menu resize | measured height transition between menus | 200 ms `cubic-bezier(0,0,.2,1)` |
| Mobile menu | appears instantly (no animation); chevrons rotate 200 ms | — |
| Scroll reveal (`.reveal`) | opacity 0 → 1, y 8 px → 0 via IntersectionObserver | 500 ms |
| Word reveal (`.reveal-words`) | each word rises from 105% within an overflow mask | 700 ms, 40 ms stagger |
| Hero demo rows | 6 rows appear once | 400 ms each, 150 ms stagger, 500 ms delay |
| Carousel | progress bar width 0 → 100%; `animationend` advances; paused by hover or button | 7 s per slide |
| Accordion | `::details-content` block-size transition where supported; the plus icon rotates 45° | 250 ms |
| Hover | Solid pills invert; header pills fill orange; card images scale 1.03; arrow icons shift 3 px; benefit cards darken; logos 90 → 100% opacity; WhatsApp button scales 1.05 | 200–300 ms |

**Reduced motion** (`prefers-reduced-motion: reduce`):
- All motion rules are wrapped in `no-preference`.
- Transitions and animations are forced to 0.01 ms, and smooth scrolling is off.
- The carousel progress bar shows full with no autoplay, and the pause button is hidden.
- Without JavaScript, content is visible because the `.js` class gates the hidden states.

**Cleanup and performance:**
- Every listener and observer is removed in effect cleanups: scroll, keydown, pointerdown, matchMedia, IntersectionObserver.
- The observer unobserves each element after it is revealed.
- Animations use opacity, transform/translate, width (progress bar only) and height (mega panel only).
- There is no animation library and no scroll-linked JavaScript per frame.

---

## 17. Responsive design

| Range | Gutter | Header | Key layout changes |
|---|---|---|---|
| 320–639 (mobile) | 16 | 64 px bar + full-screen menu | Single column. Hero stacks label → H1 → lead → pills → media. Cards 1-up. Logos 2-up. Standards 2-up from 360 (1-up below). Footer groups in 2 columns |
| 640–767 | 16 | same | Card grids 2-up; metric columns 2×2 |
| 768–1023 (tablet) | 32 | same | Alternating rows and splits 50/50. Logos 4-up. Review routes 3-up. Standards 3-up. 4-up grids stay 2×2 (fix over the reference) |
| 1024–1279 (laptop) | 64 | 80 px with mega menu | 12-column split headings. H1 72. Section padding 96. Logos in 1 row of 8 |
| 1280–1439 (desktop) | 64 | same | Standards 6-up; full layouts |
| ≥1440 (large) | grows | same | Container capped at 1440 (content edge x240 at 1920 without a scrollbar); logo label inline |

**Measured** (**new**):
- No horizontal overflow at 320, 375, 390, 430, 768, 1024, 1280, 1440 or 1920 on any of the 17 routes.
- Header logo, H1 and footer logo share the left edge at every width: 16 / 32 / 64, and 240 at 1920.
- H1 is 43/43 below 1024 and 72/72 at or above it.

**Remaining limitations:**
- Emulation only: no real touch devices or mobile browsers.
- No landscape-phone checks.
- At 320 px the 2-column logo grid and 1-column standards are tight but not overflowing.

---

## 18. Forms and business functionality

| Feature | Source | Behaviour | Status |
|---|---|---|---|
| Contact form | `ContactForm.jsx` | Fields: name*, email*, phone*, service* (7 + Other), budget, message. Native HTML validation (`required`, `type=email/tel`, `:user-invalid` styling). Loading: button disabled. Success: `role="status"` panel with the submitted email and a "Send another message" option. Error: `role="alert"` box with email and WhatsApp fallbacks | Works up to submission (not submitted in tests) |
| Newsletter | `EmailCapture` in `sections.jsx` | Email field with a mono label; source `newsletter`; same idle/loading/success/error pattern | As above |
| Lead workflow | `src/lib/submitLead.js` | Always posts the fields to a Google Apps Script web app as `FormData` with `mode: 'no-cors'`, so the response is opaque. If a Web3Forms key exists, it also sends an email through `api.web3forms.com` and throws unless the response says `success` | **Partially configured** |
| Google Sheets | `GOOGLE_SHEET_URL` in `submitLead.js` | Endpoint set. Because the request is opaque, the site reports success when the request leaves the browser, not when the sheet confirms a row | Configured; delivery **not verified** in this project |
| Web3Forms email | `WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY"` | Placeholder, so `hasWeb3FormsKey` is false and **no email notification is sent** | **Unconfigured** |
| WhatsApp | `SITE.whatsappHref` (`wa.me/919361660714` with a prefilled message) | Floating button, header pill, mega menu, contact rows | Working (link only) |
| Phone and email | `tel:` and `mailto:` links from `SITE` | Contact page, footer, menus | Working |
| Map | Google Maps embed iframe, `loading="lazy"`, titled | Contact page | Working (third-party) |

No form was submitted and no request was sent to Google Apps Script or Web3Forms during any test; those hosts were blocked in the test browser.

---

## 19. SEO and static prerendering

| Item | Implementation |
|---|---|
| Metadata | `src/seo/meta.js` `pages` map (9 static routes) plus per-service `metaTitle` and `metaDescription`. `renderHeadTags()` writes title, description, robots (`index, follow, max-snippet:-1, max-image-preview:large`; 404 is `noindex, follow`), canonical, Open Graph (type, url, title, description, image 1200×630, site_name, locale) and Twitter card tags |
| Structured data | One JSON-LD `@graph` per page: `ProfessionalService` organisation (address, hours, `sameAs` socials, founding 2022) on Home (with `WebSite`) and Contact; `BreadcrumbList` on every route except Home; `FAQPage` (FAQ page and each service page); `Service` per service. **No `aggregateRating` or `Review` markup** |
| Client navigation | `usePageMeta` updates title, description, robots, OG title/description/url and canonical on route change |
| Prerendering | Section 5.1. The `<!--app-head-->` and `<!--app-html-->` markers in `index.html` are replaced per route; files are written as `about.html` and `services/web-development.html` |
| Sitemap / robots | `dist/sitemap.xml`: 16 URLs with the build date as `lastmod`. `robots.txt`: `Allow: /` plus the sitemap URL. Base URL `https://www.rancotechnology.com` |
| Clean URLs and redirects | `.htaccess`: `DirectorySlash Off`, `.html` → clean 301, trailing slash → 301, `-f` rewrite to `x.html`, three legacy 301s, `ErrorDocument 404 /404.html`. Cache: HTML no-cache, CSS/JS 1 year, images 1 month. Deflate compression |
| Analytics | `gtag.js` with two GA4 IDs in `index.html`, on every page |

---

## 20. Performance and code quality

**Measurements** (**new**, `npm run build` on this machine):

| Item | Value |
|---|---|
| Client JS | `index-7ww8gd41.js` 357.96 kB (gzip 111.85 kB); one bundle, no code splitting |
| CSS | `index-BNUAu07k.css` 42.59 kB (gzip 8.61 kB). Yesterday it was 42.52 kB with identical source. Tailwind 4's automatic source detection also scans the committed `docs/*.md` files, so class names quoted in the reports add a few rules |
| Modules | 1,647 client / 31 SSR |
| Build time | Client 3.33 s; SSR 0.30 s (`dist-ssr/entry-server.js` 152.74 kB, removed after prerender) |
| `dist/` | 2.4 MB, 39 files |
| Lint time | 1.5 s |
| Source size | 34 source files, 3,674 lines: 33 files in `src/` (`.js`, `.jsx`, `.css`) plus `scripts/prerender.mjs`. Counted with `wc -l`, including blank and comment lines; excludes `node_modules`, `dist`, docs and config. Config adds 182 lines (`index.html`, `vite.config.js`, `eslint.config.js`, `.htaccess`, `deploy.yml`) |

**Observations:**
- **Reuse:** 31 shared components cover every page pattern, and no section is implemented twice.
- **Tailwind scanning:** Tailwind scans the `docs/` Markdown (above). Optional: add `@source not "../docs";` to `src/index.css`.
- **Minor tidy-ups possible:**
  - `MetricColumns`, `TestimonialColumns` and `EmailCapture` are exported but used only inside `sections.jsx`.
  - The `HOME-BADGE` slot labels in `media.js` still read "(unpublished until approved)".
- **Images:**
  - Screenshots and logos are WebP (3–73 KB).
  - Team PNGs (190–265 KB) are unused.
  - `og-image.png` is 153 KB.
  - Below-the-fold images are `loading="lazy"`.
- **Layout stability:** every media frame has `aspect-ratio`, and logos carry `width`/`height`. Placeholder frames have the final ratios, so supplying assets will not shift layout.
- **Fonts:** Google Fonts CSS with `preconnect` and `display=swap`. Only the needed weights are loaded (Bricolage 700, Instrument 400–700, DM Mono 400–500). Fonts are not self-hosted.
- **Dependencies:** 7 runtime dependencies, all in use. `react-icons` is used for 2 brand icons; tree-shaken.
- **Not measured:** Lighthouse, Core Web Vitals and real-network load times. No such scores are claimed.

---

## 21. Accessibility

| Area | Implementation | Verified |
|---|---|---|
| Semantics | `header`, `nav aria-label="Main"`, `main#main`, `footer`; sections labelled where needed (for example the logo strip); `<figure>`/`<blockquote>` for quotes; `<details>` for FAQs | By code review |
| Headings | One `h1` per page (**new**: 16 routes × 2 widths) | Yes |
| Skip link | First tab stop, visible pill on focus | Yes (historical and new interaction run) |
| Keyboard | Tab order: skip → logo → Services → Work → Company → Contact → Get a free quote → WhatsApp. Escape closes the menus. Mega-menu focus returns to the trigger. Review route links are focusable | Yes (**new**) |
| Focus indicator | `:focus-visible` 3 px `rgba(13,95,83,.5)` ring, 2 px offset | Yes (**new**) |
| ARIA | `aria-expanded`/`aria-controls` on menu triggers, `inert` on the closed panel, `aria-pressed` on carousel selectors, pause/play `aria-label`, `aria-hidden` on decorative icons, `sr-only` text for "opens in a new tab" and "Explore" service names | By code review |
| Forms | Every field has a `<label for>`; required fields are marked visually (with `aria-hidden` on the star) and with `required`; status/alert roles | By code review |
| Images | Projects: descriptive alt. Logos: "Bharath First School logo" / "Client logo". Placeholders are decorative boxes. Map iframe has a `title` | By code review |
| Reduced motion | Section 16 | Yes (**new**: reveal blocks at full opacity, carousel static, pause hidden) |
| Contrast | Body ink `#161616` on white; `.text-dim` ≈ 60% black on white (about 5.7:1, estimated); white on `#0D5F53` and black on orange hover | **Not tool-verified** |
| Unverified | Screen readers (VoiceOver, NVDA), an automated audit (axe or Lighthouse), real-device zoom and reflow, contrast of grey text on tinted heroes | — |

---

## 22. Git and deployment architecture

**Repository** (**new**, read-only):
- Branch: `master`, which is also the main branch.
- Remote `origin`: `https://github.com/RanjithKumarKarnan/ranco_tech.git`.
- Latest commit: `51968f6` (2026-12-11 12:30:41 +0530), "feat : complete ui design updated".

**Commits since the redesign began** (newest first):
- `51968f6` 2026-12-11 12:30:41 +0530, by Ranjith1110: "feat : complete ui design updated". 33 files changed, +4,215 / −1,089. It contains every redesign change, the four `docs/` files including the previous final report, `approvals.js`, `media.js`, `cx.js`, and the owner's `package-lock.json` version bump.
- `a4646fb` 2026-11-10: "Feat: full site redesign with pre-rendered pages and SEO overhaul".

**Push status:** `git status -sb` shows `master...origin/master` with nothing ahead or behind, and the local `origin/master` ref equals `51968f6`. So the commit was pushed (no `git fetch` was run; this is the last state recorded locally). By the workflow below, that push started a deployment. Its outcome could not be read here, because the GitHub CLI is not installed.

**Working tree:** clean before this report was written. No source or config file was changed while preparing this report.

**Deployment** (`.github/workflows/deploy.yml`, unchanged):

```mermaid
flowchart LR
  P[git push to master] --> A[GitHub Actions: ubuntu, Node 20]
  A --> I[npm install] --> B[npm run build]
  B --> C["SSH (appleboy/ssh-action@master):<br/>rm -rf public_html/*"]
  C --> U["SCP (appleboy/scp-action@master):<br/>dist/* → public_html"]
```

- **Trigger:** every push to `master`, with no manual approval step.
- **Credentials:** the workflow reads `HOST`, `USERNAME`, `SSH_KEY` and `PORT` from GitHub secrets. Their values are not stored in the repository and are not reproduced here.

**Risks:**
1. **Pushing to `master` publishes the site immediately.**
2. The workflow empties `public_html` before uploading, so a failed upload leaves the site empty.
3. The actions are pinned to `@master`, not to a version.
4. It uses `npm install` rather than `npm ci`.

Recommended (not implemented):
- check the Actions run log after every push;
- review on a branch or pull request first;
- push to `master` only when the owner approves;
- consider a staging target.

### 22.3 Live deployment state (checked 2026-12-12)

All checks were read-only HTTPS GET requests plus one page view in real Chrome. No forms were submitted and nothing was changed on the server.

| Request | Result |
|---|---|
| `/` (www and apex) | 200, `text/html`, 1,348 bytes. The raw repository `index.html`: unreplaced `<!--app-head-->` and `<!--app-html-->`, `<script type="module" src="/src/main.jsx">`. Headers `platform: hostinger`, `server: hcdn`, `last-modified: Sat, 12 Dec 2026 06:30:53 GMT` |
| `/src/main.jsx` | 200, `text/plain`: the source file is on the server. Browsers refuse to run it as a module, so React never starts |
| `/index.html` | 200 |
| `/.htaccess` | 403: a `.htaccess` file exists |
| `/assets/index-*.js`, `/favicon.png`, `/og-image.png`, `/clients/client8.webp`, `/404.html`, `/sitemap.xml`, `/robots.txt` | 404 |
| `/projects`, `/about`, `/testimonials`, `/services/web-development`, `/about.html`, `/about/`, `/servicespage`, `/testimonial`, `/team` | 404 |
| Real Chrome, `/` | Blank white page: `document.title` is empty, `#root` has 0 children, body text is empty |

**Interpretation:** `public_html` holds repository source files (at least `index.html`, `src/` and `.htaccess`) rather than the contents of `dist/`. A correct deploy of this commit would serve the prerendered `index.html` with `/assets/index-*.js`, which the local build produces. The homepage's modification time (12:00:53 IST on 12 December) is about 19.5 hours after the push (12:30 IST on 11 December). That points to a later upload or a Hostinger-side Git deployment of the repository root rather than to the Actions run itself, but this could not be confirmed from here.

**What to check (owner actions):**
1. The GitHub Actions run for `51968f6`, and any later runs.
2. Hostinger hPanel: Git deployment settings, File Manager contents of `public_html`, and recent uploads.
3. Restore by deploying the **contents of `dist/`** produced by `npm run build`: prerendered HTML, `assets/`, `clients/`, `projects/`, `.htaccess`, sitemap and robots.

Re-running the workflow, or pushing to `master`, redeploys automatically. Do either only with the owner's explicit approval.

---

## 23. Testing and verification

### 23.1 Newly executed for this report (2026-12-12, 13:38–13:44 IST)

**Environment:** headless Chrome over the DevTools protocol (no added dependencies), plus **real Chrome through the Claude in Chrome extension**, which was available for the first time in this project. `dist/` was served by a local static server that implements the clean-URL rewrites, but not the three legacy 301s. The dev server was not re-checked for this report. Analytics, Web3Forms, Apps Script and Google Maps requests were blocked.

| Check | Result |
|---|---|
| `npm run lint` | **Pass**: 0 errors, 0 warnings |
| `npm run build` | **Pass**: client, SSR and prerender completed; 17 HTML files, sitemap with 16 URLs, robots.txt |
| Automated tests | **None exist** (no test script in `package.json`) |
| Page rendering | 16 routes at 1440 and 375: each renders with its own title and exactly one `h1`; 404 returns HTTP 404 |
| Responsive sweep | 153 runs (17 routes × 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920): **0 with horizontal overflow**; the left edge matches the container at every width |
| Broken images | 0 across all routes at 1440 and 375, after scrolling each page so lazy images load |
| Client logos | 8/8 loaded on Home and Projects at all 9 widths; 0 stretched; 0 overlapping |
| Navigation | Mega menu at x64 y80, 1312 wide; height 368 (Services) → 301 (Company); Escape closes it and focuses "Company". Header hides on scroll down and returns at 80 px with white fill and shadow on scroll up |
| Keyboard | Tab sequence and 3 px rings as in section 21 |
| Reduced motion | Reveal opacity 1; words not offset; carousel static; pause control hidden |
| Carousel | In an isolated run, it advanced Pech Weg → School of Hepatology after 7 s, and the progress bar continued after the pointer left. In the combined interaction run the test pointer rested over the hero (which pauses it), so that run shows no advance |
| Console (16 routes) | No errors or warnings during the sweep. The only console entry is the intended 404 resource log for `/does-not-exist` |
| Client-side redirects | `/servicespage` → `/services`, `/testimonial` → `/testimonials`, `/team` → `/about` |
| Hydration | No hydration errors on the 16 prerendered routes. **Finding:** opening a legacy URL through the 404 fallback (which the local server does, because it lacks the 301 rules) logs React error #418 (hydration mismatch). React then re-renders on the client and the redirect still works. On Hostinger, `.htaccess` returns a 301 before any HTML is served, so this should not occur there, but that was not verified live (26.3) |
| Real Chrome (local build, `/`, 1792 px window) | Renders correctly: title present, 1 `h1`, 8/8 logos decoded, no horizontal overflow, no "Dev preview" text, no page console errors |
| Live site | **Blank**; see 22.3 |
| Prerendered HTML | Logos present on Home and Projects. No "Dev preview", "unapproved", "50+", "11+", "5.0", "2 hours", review names, `HOME-BADGE`, `aggregateRating`, ISO, SOC 2 or HIPAA strings (content scan from 2026-12-11; the source is unchanged since, as confirmed by the clean tree at `51968f6`) |

### 23.2 Historical (2026-12-11; not re-run)

- Dev server rendered the same sections as production, with no preview markers.
- Production head tags (titles, canonical, OG, JSON-LD) were present, and both GA config calls were present.

### 23.3 Never tested

- Safari, Firefox and Edge.
- Real iOS and Android devices.
- Screen readers.
- Lighthouse or Core Web Vitals.
- Real form delivery.
- The live Hostinger `.htaccess` behaviour (it cannot be tested while the live site holds source files).
- A live side-by-side comparison with devrev.ai. The Claude in Chrome tools were not available during the redesign, so the reference document's measurements were used. They became available on 2026-12-12, but this documentation-only task did not include a comparison.

---

## 24. Implementation history

| # | Milestone | Evidence |
|---|---|---|
| 1 | Initial RancoTech website, then the 10 November 2026 overhaul (prerendering, SEO, `.htaccess`, contact delivery) | Git history: `1cdc379`, `958a921`, `e331607`, `88bc12d`, `a4646fb` |
| 2 | DevRev research (≈35 templates measured, 9 widths on Home) | Reference doc, section 2 |
| 3 | UI/UX design reference written (22 sections) | `docs/RancoTech_Complete_Website_UI_UX_Design_Reference.md` |
| 4 | Read-only analysis of the existing site; approval to work on local `master` | Session record; Implementation Report header |
| 5 | Global design system: tokens, type scale, layout, pills, media | `src/index.css`; Report §2 |
| 6 | Header (mega menu, mobile panel, scroll behaviour) and black footer | `Header.jsx`, `Footer.jsx`; Report §4, §7 |
| 7 | Homepage redesign to reference §10 | `HomePage.jsx` |
| 8 | Internal pages: Services, 7 service pages, Projects, About, Reviews, FAQ, Contact, Legal, 404 | `src/pages/*`; Report §5 |
| 9 | Responsive fixes beyond the reference: nowrap nav labels, 2×2 tablet grids, shortened pills | Report §8 |
| 10 | Motion: reveals, word reveal, menus, carousel, accordion, reduced motion | `index.css`, `Layout.jsx`; Report §7 |
| 11 | Media registry (49 slots) and `MediaFrame` placeholders | `media.js`; Media doc |
| 12 | Evidence gating: approvals file; unverified claims removed from prose and SEO | `approvals.js`; Report §6 |
| 13 | Pending sections finished: track record, review routes, engineering practices; dev-preview states removed; "Client reviews" links restored | Report §13 |
| 14 | All 8 client logos approved by the owner and integrated | `approvals.js`, `LogoStrip`; Report §14 |
| 15 | Final report of 2026-12-11 | `docs/RancoTech_Final_Project_Report_2026-12-11_12-21-52_IST.md` |
| 16 | Owner committed and pushed the redesign | `51968f6` (2026-12-11 12:30 IST); `origin/master` = `51968f6` |
| 17 | Live site found blank (source files on the server) | Section 22.3 (2026-12-12) |
| 18 | Re-verification and this report | Section 23 |

---

## 25. Completed features inventory

| Module | Feature | Status | Source files | Verification | Known limitations |
|---|---|---|---|---|---|
| Design system | Tokens, type, layout, pills, media | Completed | `index.css`, `ui.jsx` | Measured (H1, gutters, edges) | Contrast not tool-checked |
| Navigation | Desktop header + mega menu | Completed | `Header.jsx` | Interaction test (**new**) | — |
| Navigation | Mobile menu | Completed | `Header.jsx` | Historical interaction test | No open/close animation |
| Footer | Black footer, 3 groups, socials, legal | Completed | `Footer.jsx` | Sweep | — |
| Home | 15 sections | Completed | `HomePage.jsx` | Sweep, screenshots | 6 media placeholders; `DemoPanel` placeholder |
| Services | Overview + 7 detail pages | Completed | `ServicesPage.jsx`, `ServiceDetailPage.jsx`, `services.js` | Sweep | 29 media placeholders |
| Projects | Carousel, mosaic, features | Completed | `ProjectsPage.jsx` | Sweep, carousel test | Client authorisation to confirm |
| About | Hero, story, values, tech, media | Completed | `AboutPage.jsx` | Sweep | 2 placeholders; one unconfirmed claim |
| Client logos | 8 logos, shared strip | Completed | `LogoStrip`, `approvals.js`, `content.js` | **New**: 8/8 at 9 widths | Uneven padding in the files |
| Track record | Non-numerical fallback | Completed | `StatsSection`, `trackRecord` | Sweep | Figures await confirmation |
| Reviews | Review routes; Testimonials page | Completed | `TestimonialsSection`, `TestimonialsPage.jsx` | Sweep | Quotes await approval |
| Standards | 6 practices | Completed | `StandardsSection`, `engineeringPractices` | Sweep | No genuine certifications supplied |
| FAQ | Accordion, sticky box, JSON-LD | Completed | `FaqPage.jsx`, `FaqList` | Sweep | — |
| Contact | Page + form UI + map | Completed | `ContactPage.jsx`, `ContactForm.jsx` | Rendered; not submitted | Email unconfigured |
| Lead delivery | Sheet + Web3Forms | Partially completed | `submitLead.js` | Requires verification | No key; opaque sheet response |
| Newsletter | Email capture | Partially completed | `EmailCapture` | Requires verification | Same delivery path |
| Legal | Privacy, Terms | Completed | `LegalPage.jsx`, two pages | Sweep | Legal text not reviewed by counsel |
| 404 | Not-found page | Completed | `NotFoundPage.jsx` | HTTP 404 + render | — |
| SEO | Meta, OG, JSON-LD, sitemap, robots | Completed | `seo/*`, `prerender.mjs` | Build output | — |
| Prerendering | 17 static pages + hydration | Completed | `entry-server.jsx`, `prerender.mjs`, `main.jsx` | **New** build | Legacy-URL hydration warning locally (26.3) |
| Redirects | 3 legacy + clean URLs | Completed | `.htaccess`, `App.jsx` | Client-side verified | Apache 301s not verified live |
| Media | Registry + placeholders | Partially completed | `media.js`, `MediaFrame` | Rendered | 37 visible placeholders |
| Motion | Reveals, menus, carousel, accordion | Completed | `index.css`, `Layout.jsx`, `ProjectsPage.jsx` | Reduced-motion test | — |
| Accessibility | Keyboard, focus, ARIA, reduced motion | Partially completed | various | Keyboard and focus tests | No screen-reader or axe audit |
| Analytics | GA4 ×2 | Completed (unchanged) | `index.html` | Tags present | No consent banner (if one is required) |
| Deployment | GitHub Actions → Hostinger | **Requires verification** (live site broken) | `deploy.yml` | Live checks (**new**) | Server holds source files instead of `dist/`; pushing to `master` deploys |
| Tests | Automated test suite | Pending (none exists) | — | — | — |

---

## 26. Remaining tasks and known issues

### 26.1 High priority (before launch)

0. **🔴 Restore the live website (critical).** It currently serves a blank page (22.3). Find out why source files reached `public_html` (Actions log, hPanel Git deployment, manual upload), then deploy the `dist/` contents with the owner's approval. Afterwards, verify `/`, a service page, `/sitemap.xml`, the legacy 301s and `/does-not-exist` → 404 live.
1. **Supply media for the 37 visible placeholders** (section 15) and decide on the Home `DemoPanel`.
2. **Configure Web3Forms** (`WEB3FORMS_KEY` in `src/lib/submitLead.js`). Until then no email notification is sent for leads or newsletter sign-ups.
3. **Verify lead delivery end to end** with a controlled test on a non-production setup: confirm the Apps Script deployment writes rows.
4. **Deployment hygiene:** after the outage is fixed, check every Actions run, and deploy only on explicit approval (pushing to `master` deploys).

### 26.2 Content and approvals

5. Confirm client authorisation for listing the five projects.
6. Decide on the 11 testimonials (`testimonials: true` to publish quotes).
7. Confirm the four figures, including the 2-hour reply time (`stats: true`). If the reply time is confirmed, the "business hours" wording can return to "within 2 hours".
8. **About story** (`src/pages/AboutPage.jsx`, line 9): "clients across India, Europe, North America and Asia" is not backed by any published data. It comes from the unapproved review countries. Confirm it or reword it.
9. Genuine certifications only, if any (`HOME-BADGE-*`, `trustBadges: true`).
10. Optional: tightly cropped logo files; names for client2–client8 for better alt text.

### 26.3 Technical (low priority)

11. **Hydration mismatch on legacy URLs (React #418)** whenever `/servicespage`, `/testimonial` or `/team` is served the prerendered 404 page instead of a 301. The page recovers and redirects. It should not happen on Apache with `.htaccess`; verify after the next deploy. If it does happen, prerender those paths as redirect stubs.
12. Registry sizes for `PROJECT-*` say 1280×800; the files are 1280×597–735. Display is unaffected (cover crop), but the registry or doc values could be corrected.
13. Stale label text "(unpublished until approved)" on the `HOME-BADGE` slots in `media.js`.
14. Exported-but-internal components (`MetricColumns`, `TestimonialColumns`, `EmailCapture`). Exporting is harmless; un-exporting is optional.
15. The single 358 kB JS bundle could be code-split per route if performance testing shows a need.
16. Deployment hardening: pin action versions, use `npm ci`, upload before cleaning, and consider staging.
17. A cookie/analytics consent banner, if required for the target markets (GA4 loads unconditionally).

### 26.4 Corrections to earlier documentation

- The 2026-12-11 final report described the redesign as uncommitted. It is now committed and pushed (`51968f6`).
- `MEDIA_ASSET_REQUIREMENTS.md` (§13 update) said "38 placeholders on the site". **Correct figure: 37 rendered**. `PROJECTS-HERO` is registered but not rendered, so 7 slots are not rendered in total.
- Project screenshots are not 1280×800 (see item 12).
- The 1920 px left edge is 240 in the current headless runs. Earlier runs reported 233 because a scrollbar was present; both match the centred 1440 container.

### 26.5 Testing gaps

- Safari, Firefox and Edge.
- Real iOS and Android devices.
- Screen readers.
- Lighthouse and Core Web Vitals.
- Contrast audit.
- Live `.htaccess` behaviour.
- No automated tests exist.

---

## 27. Production readiness assessment

| Area | Rating | Evidence |
|---|---|---|
| UI/UX | **Ready** | All pages redesigned to one system; no preview states (section 13) |
| Responsive | **Ready (emulated)** | 153/153 runs without overflow; real devices untested |
| Code quality | **Good** | Lint clean; shared components; centralised data; no automated tests |
| Functionality | **Not ready** | Email notifications unconfigured; sheet delivery unverified |
| Accessibility | **Partially verified** | Keyboard, focus and reduced motion pass; no screen-reader or contrast audit |
| Performance | **Unmeasured** | 112 kB gzip JS, 9 kB gzip CSS, lazy images, reserved ratios; no Lighthouse run |
| SEO | **Ready** | Prerendered head tags, JSON-LD, sitemap, robots and canonicals; claims neutralised |
| Media | **Not ready** | 37 visible grey placeholders on public pages |
| Content | **Mostly ready** | Truthful fallbacks are in place; one unconfirmed About claim; reviews and figures are optional upgrades |
| Deployment | **Failing** | Redesign pushed, but the live site serves source files and renders blank (22.3). The pipeline auto-deploys on push and wipes `public_html` first |

**Overall:** the code is stable and the design is consistent, and the local production build is correct. However, **the public website is currently down (blank)**, which is the most urgent issue. Beyond that, the site is not launch-ready until media is supplied and lead email delivery is configured and tested; otherwise visitors would see grey placeholders, and enquiries would reach only the sheet.

---

## 28. Development handover

**Setup**
```bash
cd /Users/mac/AVG/Demo/ranco_tech
npm install          # Node 20+ (CI uses 20; verified locally on 24)
npm run dev          # http://localhost:5173 — same content as production
npm run lint         # ESLint 9 flat config
npm run build        # client + SSR build + prerender → dist/ (17 HTML, sitemap, robots)
npm run preview      # Vite preview of dist/ (does not apply .htaccess rules)
```

**Files to know first:**

| File | What it controls |
|---|---|
| `src/index.css` | Tokens and type |
| `src/components/ui.jsx` and `sections.jsx` | Building blocks |
| `src/data/site.js` | Business facts |
| `src/data/services.js` | Services, their pages and their SEO |
| `src/data/content.js` | Projects, logos, reviews, FAQs, fallbacks |
| `src/data/media.js` | Media slots |
| `src/data/approvals.js` | Publication switches |
| `src/seo/meta.js` | Page SEO and the prerender route list |
| `src/App.jsx` | Routes; every route must also be listed in `meta.js` |

**Architectural decisions:**
- Static prerender plus hydration; no server runtime.
- Content lives in data files, with no CMS.
- One container and one grid.
- Approval switches with truthful fallbacks, identical in dev and production.
- A media registry with ratio-reserving placeholders.
- No animation or UI libraries beyond icons.

**Approved design direction:**
- DevRev-derived layout.
- Brand teal `#0D5F53` and orange `#FF6F00`.
- Bricolage Grotesque, Instrument Sans and DM Mono.
- 1440 container; gutters 64 / 32 / 16; 96 px section padding.
- Square surfaces, pill controls, black footer.

**Business restrictions:**
- Don't change lead submission logic, routes or SEO architecture without a request.
- Publish no figure, review, logo or certification without owner approval.
- Use no stock, AI-generated, DevRev or invented media.

**Media replacement workflow:** section 15 (`public/media/` → `src`/`alt` in `media.js` → build).

**Git and deployment precautions:**
- Work locally.
- Commit only when asked.
- **Never push to `master` without explicit approval**, because it deploys.
- Keep the owner's `package-lock.json` change.

**Recommended next phase:**
1. **Restore the live site** (26.1 item 0), with the owner's approval.
2. Configure Web3Forms and test delivery.
3. Produce and integrate media, starting with the Home hero, service heroes and About.
4. Resolve the content items in 26.2.
5. Run cross-browser, device, Lighthouse and screen-reader checks.
6. After each deploy, verify the live site: pages, assets, `.htaccess` redirects and 404 handling.

---

## 29. Future development rules

1. Preserve the design system: tokens, type scale, container, grid, gutters, section padding, square surfaces and pill controls.
2. Keep the UI consistent: new sections use `Section`, `SplitHeading`, `Label`, `Button` and `MediaFrame`.
3. Reuse components in `ui.jsx` and `sections.jsx` before creating new ones. Extend with props rather than copying.
4. Preserve all routes, redirects (`App.jsx` and `.htaccess`) and the `prerenderRoutes` list.
5. Preserve business logic: `submitLead.js`, form fields, WhatsApp, analytics.
6. Add no dependency without a clear need.
7. No redesigns without a request; this report documents the approved direction.
8. Check every change at 320–1920 px for overflow and alignment.
9. Keep every media slot in `media.js`; never hard-code image sizes outside the registry.
10. Publish no business claim, figure, review, client logo or certification without owner approval. Unapproved content gets a truthful fallback, not a preview box.
11. Use only RancoTech-owned or authorised assets.
12. Run `npm run lint` and `npm run build` after every code change, and report the real results.
13. Never commit, push, merge or deploy without explicit approval.

---

## 30. Final project summary

**Completed:**
- **Redesign:** all 17 pages rebuilt to the reference layout with RancoTech's brand.
- **Shared components:** 31.
- **Media:** a 49-slot registry.
- **Approvals:** a publication-switch system with truthful fallbacks.
- **Live content:** 8 client logos and 5 projects.
- **Navigation:** a hide-on-scroll header with mega menu and mobile panel.
- **Motion:** respects reduced-motion settings.
- **Preserved:** SEO, prerendering, redirects and analytics.

**Verified (new, 2026-12-12):**
- Lint and build pass.
- 153/153 responsive runs without overflow.
- No broken images; 8/8 logos at every width.
- Navigation, keyboard and reduced-motion checks pass.
- Client-side redirects work.
- No console errors on prerendered routes.
- The local build also renders correctly in real Chrome.

**Pending:**
- 37 visible media placeholders.
- Web3Forms configuration and lead-delivery testing.
- Owner decisions on reviews, figures, project authorisation and one About claim.
- Cross-browser, device and accessibility audits.
- **Restoring the live site** (currently blank) and confirming the deployment path.

**Stability:** high. The build is deterministic, there is no runtime server, and console output is clean. The one known warning applies only to legacy URLs served without `.htaccess`.

**Design consistency:** high. One system, one container and shared components across every page.

**Overall status:** development of the redesign is complete and committed. The live site is **down** until a correct `dist/` deployment is restored. After that, production readiness depends on media, email configuration and the content decisions above.
