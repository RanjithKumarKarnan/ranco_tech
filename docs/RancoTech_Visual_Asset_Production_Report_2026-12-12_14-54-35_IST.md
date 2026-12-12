# RancoTech Visual Asset Production Report

| | |
|---|---|
| **Generated** | 2026-12-12 14:54:35 IST (Asia/Kolkata) |
| **Branch** | `master`, local only. Nothing committed, pushed or deployed |
| **Scope** | Original visual assets for the media slots rendered on the site, and their integration |

## 1. Executive summary

- **16 of the 37 rendered media slots are finished and integrated:**
  - the home services overview;
  - the home service-ecosystem diagram, in desktop and mobile versions;
  - all 7 Services-page row visuals;
  - all 7 service-page feature visuals.
- **About the 16 finished assets:**
  - They are original interface artwork and vector diagrams, built in code and exported to WebP.
  - All text in them is real, readable and taken from the site's own content.
  - The 17 files total 1.2 MB.
- **21 photographic slots are not produced, and their placeholders remain:**
  - the home hero, the two home rows and the home CTA;
  - the Services hero;
  - the 7 service heroes and 7 service CTAs;
  - the 2 About images.
- **Why the photography is blocked:**
  - The only photographic generator in this environment is the Figma connector's `generate_image`, a paid feature billed in Figma AI credits.
  - The brief forbids incurring charges without authorization, so it was not used. See section 20.
- **Checks:**
  - Lint and build pass.
  - The responsive sweep (17 routes × 9 widths) shows no overflow and no console errors.
  - No image is broken.
- **Not affected:** existing logos, project screenshots, approvals, routes and the site design.

## 2. Available image-production capabilities (inspected 2026-12-12)

| Capability | Available | Used |
|---|---|---|
| Headless Google Chrome 159 (DevTools protocol, WebP capture) | Yes | Yes: renders every composition at 2× (diagram mobile 4×) |
| Node.js 24 with the project's React and lucide-react | Yes | Yes: icons rendered to inline SVG |
| Google Fonts used by the site (Bricolage Grotesque, Instrument Sans, DM Mono) | Yes (loaded in the render page, same as the site) | Yes |
| Figma connector `generate_image` / `generate_vector_illustration` | Yes, **paid (Figma AI credits)** | **No**, pending approval |
| Python Pillow, ImageMagick, cwebp, rsvg, ffmpeg, sharp | Not installed | No (no dependencies added) |
| Existing photography in `public/team/` | 2 portrait files | Not used: the files' subject and consent were not confirmed, and the brief forbids implying team identities |

**Missing reference.** The primary reference named in the brief, `docs/RancoTech_Complete_Visual_Asset_Analysis_2026-12-12_13-14-01_IST.md`, **does not exist** in `docs/`, so its P01–P20 prompts could not be read. The reference IDs below follow the brief's own mapping. The art direction follows the brief's "Daylight Workshop" section, `MEDIA_ASSET_REQUIREMENTS.md` and the UI/UX design reference.

## 3. Complete media slot inventory

- `src/data/media.js` defines 49 slots.
- **Rendered on the site:** 37 slots, which need assets, plus 5 project screenshots.
- **Not rendered:**
  - `PROJECTS-HERO`: the carousel uses the active project screenshot. Preserved unchanged.
  - `HOME-BADGE-1…6`: the engineering-practices section replaced them. Not reintroduced.

## 4. Original creative direction

- **Colour:**
  - teal `#0D5F53` as the primary;
  - tints `#E6F1EE` / `#CFE5E0`, warm neutrals `#F3EFEA` / `#EAE4DC`, and near-black `#161616`;
  - interface white `#FBFAF9`;
  - orange `#FF6F00` as a single small accent per image.
- **Type:** the site's own fonts.
  - Bricolage for headings;
  - Instrument Sans for UI text;
  - DM Mono uppercase for labels and pills.
- **Surfaces:**
  - 10 px radius cards with a 1 px border;
  - a soft teal-tinted shadow;
  - outline pill tags, round check marks and Lucide line icons (the same set as the site).
- **Composition:**
  - one large interface plane, plus one or two overlapping secondary cards;
  - negative space kept on each tinted field.
- **Variety:** every service uses a different structure.
- **Feature fields:** light (soft teal, warm, grey canvas, light teal) or deep teal, so each image separates from the `#211e20` band.
- **Not used:** glass panels, neon, gradients over UI, holograms or fake logos.
- **Brand mark:** "Your business" / `yourbusiness.in` is the generic customer placeholder.

## 5. Actual generated assets (photography)

None. No AI photography was generated (section 20).

## 6. Programmatically created graphics

16 slots, 17 files. They are listed in section 12.

| Service | Row visual (`SERVICES-ROW-*`) | Feature visual (`SERVICE-*-FEATURE`) |
|---|---|---|
| Website Development | Browser page, phone version and launch checklist | Same page on desktop, tablet and phone, with an "Included" strip |
| Mobile App Development | Booking screen, order tracking, release plan (iOS / Android pills, Flutter) | Three-screen flow (sign in → choose a service → track it) on deep teal; "Built in" card |
| E-commerce Development | Product grid, cart with UPI / Cards / COD, packed-order card | Checkout stepper, payment methods, orders table with statuses |
| Custom Software & Web Apps | Admin workspace with sidebar, sparklines and kanban; integrations; deploy | Roles × modules permission matrix, REST API card, automation rule |
| UI/UX Design | Wireframe → prototype on a dotted canvas, component kit, user flow | Design-system board: colour tokens, type scale, button states, form validation, checkout flow, deliverables |
| SEO & Digital Marketing | Technical-audit task list, keyword plan with intent tags, Business Profile | Monthly report layout (the FAQ's report sections), work completed, next steps |
| Hosting & Maintenance | Maintenance log, setup (domain / DNS / SSL / email), next backup | Hosting chain (domain → DNS → hosting → SSL, plus email), backup calendar, monthly tasks |

**Home overview:** a light "Build" card (5 services) and a dark "Run & grow" card (hosting, updates, SEO, reporting) on a neutral surface.

**Claims safeguards:**
- No customer names, results, uptime figures, certifications or app-store marks.
- Charts have no axis values, and their lines show no upward trend.
- SEO visuals are labelled "layout preview", "sample data" and "Charts show the report layout, not real results".
- Prices, order numbers and keywords are illustrative UI content.

## 7. Genuine existing photographic assets reused

None were reused for new slots. These are preserved unchanged:
- `public/projects/*` (5);
- `public/clients/*` (8);
- `public/team/*` (2).

## 8. Interface composition architecture

| File | Role |
|---|---|
| `assets/media-source/interface-art/lib.mjs` | Tokens, base CSS, card / pill / check / browser / phone components, Lucide icon helper |
| `interface-art/rows.mjs`, `features.mjs`, `home.mjs` | One function per composition |
| `assets/media-source/diagrams/diagram.mjs` | Generator for the desktop and mobile SVGs |
| `assets/media-source/jobs.mjs` | Asset list: name, output path, CSS size, pixel ratio |
| `assets/media-source/render.mjs` | Writes the HTML source to `assets/media-source/html/` and the SVG masters, waits for web fonts (fails if they are missing), captures the WebP to `public/media/` |
| `assets/media-source/html/*.html` | Editable rendered sources (open in a browser) |

Rebuild everything with `node assets/media-source/render.mjs`, or a subset with `node assets/media-source/render.mjs feature`.

## 9. SVG diagram implementation

- **Masters:** `assets/media-source/diagrams/home-diagram-desktop.svg` (1425×1069) and `home-diagram-mobile.svg` (375×469). Both include a `<title>` and fall back to system fonts.
- **Desktop layout:**
  - on the left, "What you bring": goals, audience, requirements;
  - in the centre, a teal "Your project" hub with the 7 actual services on an ellipse, joined by dashed connectors;
  - on the right, "What you get": live website or app, analytics set up, support after launch;
  - along the bottom, the four process steps, with orange on "Launch & support".
- **Mobile layout:** a separate arrangement.
  - input pills feed the hub;
  - the services form a 2-column grid;
  - output pills sit below.
- **Why the site serves WebP renders:** an SVG in an `<img>` cannot load web fonts, so the site uses WebP renders of the SVGs to keep the brand typography.
- **Label sizes:** desktop labels are 14.5–17 px at 1425 wide, about 8–9 px at 768. Mobile labels are 11–11.5 px at 375.

## 10. Desktop and mobile image variants

- **Diagram:**
  - `MediaFrame` now renders `<picture>`, with `<source media="(max-width: 767px)">` when a slot has `mobileSrc`.
  - This matches the existing `--ar-m` ratio switch.
  - Checked: the 4:5 file loads at 375, and the 4:3 file at 768 and above.
- **Other finished slots:** one file each, with the ratio kept at every width.
- **Limitation:** text in the feature and row art is small on phones (about 4–7 px at 343 px wide). It reads as illustration there; simplified mobile variants are a recommended follow-up (section 20).

## 11. Final image dimensions

| Asset family | CSS design size | Export | Ratio check |
|---|---|---|---|
| Home overview | 1297×730 | 2594×1460 | 1.777 = frame |
| Diagram desktop / mobile | 1425×1069 / 375×469 | 2850×2138 / 1500×1876 | 1.333 / 0.800 = frame |
| Services rows | 609×456 | 1218×912 | 1.336 = frame |
| Service features | 965×543 | 1930×1086 | 1.777 = frame |

## 12. Original and final filenames

Final names follow the brief's convention with the real slugs from `src/data/services.js`. There were no intermediate names: each file is written directly.

| Slot | Page | Section | Ref | Method | Asset | Dimensions | Size | Mobile variant | Integration | Verification |
|---|---|---|---|---|---|---|---|---|---|---|
| `HOME-OVERVIEW` | Home | Services overview | P02 | Interface art (HTML/CSS → WebP) | `/media/home/home-overview.webp` | 2594×1460 | 204 kB | — | Integrated | Verified |
| `HOME-DIAGRAM` | Home | Diagram (full bleed) | P05 | Vector diagram (SVG → WebP) | `/media/home/home-diagram-desktop.webp` | 2850×2138 | 167 kB | home-diagram-mobile.webp 1500×1876, 94 kB | Integrated | Verified |
| `SERVICES-ROW-WEB-DEVELOPMENT` | Services | Row: Website Development | P14 | Interface art | `/media/services/web-development/services-row-web-development.webp` | 1218×912 | 42 kB | — | Integrated | Verified |
| `SERVICES-ROW-MOBILE-APP-DEVELOPMENT` | Services | Row: Mobile App Development | P14 | Interface art | `/media/services/mobile-app-development/services-row-mobile-app-development.webp` | 1218×912 | 39 kB | — | Integrated | Verified |
| `SERVICES-ROW-ECOMMERCE-DEVELOPMENT` | Services | Row: E-commerce Development | P14 | Interface art | `/media/services/ecommerce-development/services-row-ecommerce-development.webp` | 1218×912 | 30 kB | — | Integrated | Verified |
| `SERVICES-ROW-CUSTOM-SOFTWARE-DEVELOPMENT` | Services | Row: Custom Software & Web Apps | P14 | Interface art | `/media/services/custom-software-development/services-row-custom-software-development.webp` | 1218×912 | 38 kB | — | Integrated | Verified |
| `SERVICES-ROW-UI-UX-DESIGN` | Services | Row: UI/UX Design | P14 | Interface art | `/media/services/ui-ux-design/services-row-ui-ux-design.webp` | 1218×912 | 37 kB | — | Integrated | Verified |
| `SERVICES-ROW-SEO-SERVICES` | Services | Row: SEO & Digital Marketing | P14 | Interface art | `/media/services/seo-services/services-row-seo-services.webp` | 1218×912 | 53 kB | — | Integrated | Verified |
| `SERVICES-ROW-HOSTING-MAINTENANCE` | Services | Row: Hosting & Maintenance | P14 | Interface art | `/media/services/hosting-maintenance/services-row-hosting-maintenance.webp` | 1218×912 | 53 kB | — | Integrated | Verified |
| `SERVICE-WEB-DEVELOPMENT-FEATURE` | Service: Website Development | Feature (dark band) | P15 | Interface art | `/media/services/web-development/service-web-development-feature.webp` | 1930×1086 | 62 kB | — | Integrated | Verified |
| `SERVICE-MOBILE-APP-DEVELOPMENT-FEATURE` | Service: Mobile App Development | Feature (dark band) | P15 | Interface art | `/media/services/mobile-app-development/service-mobile-app-development-feature.webp` | 1930×1086 | 55 kB | — | Integrated | Verified |
| `SERVICE-ECOMMERCE-DEVELOPMENT-FEATURE` | Service: E-commerce Development | Feature (dark band) | P15 | Interface art | `/media/services/ecommerce-development/service-ecommerce-development-feature.webp` | 1930×1086 | 59 kB | — | Integrated | Verified |
| `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-FEATURE` | Service: Custom Software & Web Apps | Feature (dark band) | P15 | Interface art | `/media/services/custom-software-development/service-custom-software-development-feature.webp` | 1930×1086 | 55 kB | — | Integrated | Verified |
| `SERVICE-UI-UX-DESIGN-FEATURE` | Service: UI/UX Design | Feature (dark band) | P15 | Interface art | `/media/services/ui-ux-design/service-ui-ux-design-feature.webp` | 1930×1086 | 86 kB | — | Integrated | Verified |
| `SERVICE-SEO-SERVICES-FEATURE` | Service: SEO & Digital Marketing | Feature (dark band) | P15 | Interface art | `/media/services/seo-services/service-seo-services-feature.webp` | 1930×1086 | 69 kB | — | Integrated | Verified |
| `SERVICE-HOSTING-MAINTENANCE-FEATURE` | Service: Hosting & Maintenance | Feature (dark band) | P15 | Interface art | `/media/services/hosting-maintenance/service-hosting-maintenance-feature.webp` | 1930×1086 | 61 kB | — | Integrated | Verified |
| `HOME-HERO` | Home | Hero | P01 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `HOME-ROW-WEB` | Home | Row A | P03 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `HOME-ROW-APP` | Home | Row B | P04 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `HOME-CTA` | Home | Split CTA | P17 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICES-HERO` | Services | Hero | P13 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-WEB-DEVELOPMENT-HERO` | Service: Website Development | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-MOBILE-APP-DEVELOPMENT-HERO` | Service: Mobile App Development | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-ECOMMERCE-DEVELOPMENT-HERO` | Service: E-commerce Development | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-HERO` | Service: Custom Software & Web Apps | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-UI-UX-DESIGN-HERO` | Service: UI/UX Design | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-SEO-SERVICES-HERO` | Service: SEO & Digital Marketing | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-HOSTING-MAINTENANCE-HERO` | Service: Hosting & Maintenance | Hero | P06–P12 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-WEB-DEVELOPMENT-CTA` | Service: Website Development | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-MOBILE-APP-DEVELOPMENT-CTA` | Service: Mobile App Development | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-ECOMMERCE-DEVELOPMENT-CTA` | Service: E-commerce Development | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-CTA` | Service: Custom Software & Web Apps | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-UI-UX-DESIGN-CTA` | Service: UI/UX Design | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-SEO-SERVICES-CTA` | Service: SEO & Digital Marketing | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `SERVICE-HOSTING-MAINTENANCE-CTA` | Service: Hosting & Maintenance | Split CTA | P16 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `ABOUT-HERO` | About | Hero | P19 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |
| `ABOUT-MEDIA` | About | Office / culture | P20 | Photography: not produced (awaiting approval to use a paid generator) | — | — | — | — | Placeholder kept | — |

## 13. Asset formats

- WebP (lossy, quality 90), sRGB (`--force-color-profile=srgb`), no metadata.
- SVG masters for the diagram.
- HTML sources for the interface art.

## 14. Final file sizes

- Each file is 29–203 kB (table in section 12).
- 17 files total 1.2 MB in `public/media/`; sources total 348 kB in `assets/media-source/`.
- Largest: home overview 203 kB and diagram desktop 167 kB.

## 15. Media registry changes

- `src/data/media.js`:
  - `src`/`alt` set on HOME-OVERVIEW and HOME-DIAGRAM (plus `mobileSrc`);
  - the generated `SERVICES-ROW-*` and `SERVICE-*-FEATURE` slots now carry `src` and `alt` built from the service slug and name;
  - IDs, ratios, `fit` and `radius: 12` are unchanged.
- `src/components/ui.jsx` (`MediaFrame`):
  - `<picture className="contents">` with an optional mobile `<source>`;
  - the `img` keeps its attributes and now sets width and height to 100% inline (needed inside `picture`).
- No page component, layout, route, approval or config was changed.

## 16. Completed page integrations

- **Home:** overview and diagram.
- **Services:** 7 rows.
- **Each of the 7 service pages:** its feature visual on the dark band.
- **Placeholders remaining:** Home hero, rows and CTA; Services hero; service heroes and CTAs; About.

## 17. Responsive testing results (new, 2026-12-12)

| Check | Result |
|---|---|
| Sweep: 17 routes × 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 (production build behind the clean-URL static server) | 153/153 runs with no horizontal overflow; no console errors except the intended 404 log |
| Broken images, 1440 and 375 | 0 on 32 of 32 route checks |
| Media at 375 / 768 / 1440 / 1920 on `/`, `/services` and two service pages | Every new image decoded; rendered ratio equals the file's ratio (no stretching, no crop); correct diagram source per width |
| Page console during media checks | 0 errors |

## 18. Visual inspection results

- I inspected every exported image at full resolution after each render.
- Issues found and fixed before integration:
  - card overlaps and a clipped notch (website row);
  - a missing icon (custom-software row);
  - wrapped labels (e-commerce, UI/UX, SEO);
  - an upward chart that implied results (SEO);
  - overlapping and clipped diagram cards;
  - process labels off their dots;
  - empty lower areas (features).
- In-page screenshots at 1440 confirmed contrast on the dark feature band and the light rows.
- I did not run a separate contact sheet; each image was reviewed one by one.

## 19. Lint and production build results (new)

- `npm run lint`: 0 errors, 0 warnings.
- `npm run build`: pass. 16 routes plus 404 prerendered, sitemap (16 URLs) and robots.txt.
- Prerendered `index.html`, `services.html` and the service pages reference the new `/media/...` paths, including the `<source>` for the mobile diagram.
- The project has no automated tests.

## 20. Remaining limitations and blocked assets

1. **21 photographic slots are blocked on authorization.**
   - Figma `generate_image` costs Figma AI credits per call. At least 21 calls are needed, more if retries are required.
   - Once approved, the plan is:
     - generate backgrounds without text;
     - inspect each one (anatomy, hands, devices, artifacts);
     - composite the interface-card layer from `lib.mjs`;
     - export and integrate through the same pipeline.
   - People in generated images will be described as illustrative, never as RancoTech staff or clients.
   - ABOUT-HERO / ABOUT-MEDIA will be non-identifying workspace concepts unless authorized team photography is supplied.
2. **The analysis document is missing** (section 2). If it exists elsewhere, adding it to `docs/` would let the photography follow its exact P01–P20 prompts.
3. **Text is small on phones.** Simplified mobile variants (`mobileSrc`) of the feature and row art would improve legibility on phones.
4. **HOME-HERO's `DemoPanel`** is unchanged. When a hero composite that contains its own interface panel is integrated, the overlay must be removed so the panels are not duplicated.
5. **Not tested:** Safari, Firefox and real devices.
6. **Live site:** the production outage recorded in the 2026-12-12 13:44 final report is unrelated to this work and was not touched.


---

## Addendum (2026-12-12 15:42 IST): the 21 remaining slots are now done

The 21 slots held above for paid photography were completed later on 2026-12-12, using the same code-drawn pipeline and art direction as this report. They are illustrations, not photographs, and no paid generator was used. The 21 slots are the 14 from the follow-up brief plus the 7 `SERVICE-*-CTA` slots, which that brief assumed already existed.

- Files: 23 WebPs (21 slots, plus mobile variants for HOME-HERO and SERVICES-HERO).
- Integration: through `src/data/media.js`.
- Code change: `HomePage.jsx` now renders the `DemoPanel` overlay only when HOME-HERO has no image.
- Status: 0 placeholders remain on the site.

Full detail: `docs/RancoTech_Missing_Visual_Assets_Completion_Report_2026-12-12_15-42-27_IST.md`.
