# RancoTech Media Asset Requirements

Every image and video slot on the redesigned site, with the size it is designed for at a 1440 px viewport. The list is generated from the media registry in `src/data/media.js`, which is the source of truth. Reference IDs (H1, P3, S1 …) point to section 14 of `RancoTech_Complete_Website_UI_UX_Design_Reference.md`.

## How to replace a placeholder

1. Export the asset at **2× the listed size** (for example 2850×1448 for `HOME-HERO`) as WebP, or as SVG for diagrams and badges.
2. Put it in `public/media/`, for example `public/media/home-hero.webp`.
3. In `src/data/media.js`, set `src: '/media/home-hero.webp'` and a meaningful `alt` on that slot.

The frame keeps its aspect ratio before the image loads, so nothing shifts. Until a `src` is set, the slot shows a flat `#e8e8e8` box (`#302e2f` on dark bands) labelled with its ID and size.

## Rules for all assets

- Use only RancoTech's own photography, screens and diagrams. No stock photography, AI-generated images or DevRev media, and no invented product screenshots.
- Images are cropped with `object-fit: cover` from the centre, except where `fit` says `contain`. Project screenshots are anchored to the top. Keep key content away from the edges.
- Corners are square, except slots marked with a radius.
- At 768 px and below, media runs full width and keeps the same ratio, except `HOME-DIAGRAM`, which switches to a separate 4:5 mobile version.

## Slots

| Page | Section | ID | Ref | Size at 1440 | Ratio | Fit | Recommended asset | Status |
|---|---|---|---|---|---|---|---|---|
| Home | Hero media (full bleed) | `HOME-HERO` | H1 | 1425×724 | ≈1.97:1 | cover | Photo or short muted loop with product UI overlay | Done: interface illustration `/media/home/home-hero.webp` + mobile `home-hero-mobile.webp` (4:3) |
| Home | Services overview media | `HOME-OVERVIEW` | H2 | 1297×730 | 16:9 | cover | Composite: two product screens, one light and one dark | Done: interface art (`/media/home/home-overview.webp`) |
| Home | Alternating row A: website development | `HOME-ROW-WEB` | H3 | 641×480 | 4:3 | cover | Photo with a website UI overlay card | Done: interface illustration `/media/home/home-website-development.webp` |
| Home | Alternating row B: mobile app development | `HOME-ROW-APP` | H4 | 641×480 | 4:3 | cover | Photo with a mobile app UI overlay card | Done: interface illustration `/media/home/home-mobile-app-development.webp` |
| Home | Process / technology diagram (full bleed) | `HOME-DIAGRAM` | H5 | 1425×1069 | 4:3 (mobile 4:5) | cover | Diagram (SVG preferred); supply a separate 4:5 mobile version | Done: SVG diagram, desktop and mobile (`/media/home/home-diagram-desktop.webp`, `-mobile.webp`) |
| Home | Split call-to-action image | `HOME-CTA` | S1 | 713×534 | 4:3 | cover | Photo of the team at work | Done: editorial illustration `/media/home/home-cta.webp` |
| Home | Certification badge 1 (row hidden until approved) | `HOME-BADGE-1` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Home | Certification badge 2 (row hidden until approved) | `HOME-BADGE-2` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Home | Certification badge 3 (row hidden until approved) | `HOME-BADGE-3` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Home | Certification badge 4 (row hidden until approved) | `HOME-BADGE-4` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Home | Certification badge 5 (row hidden until approved) | `HOME-BADGE-5` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Home | Certification badge 6 (row hidden until approved) | `HOME-BADGE-6` | H6 | 201×120 | 5:3 | contain | Genuine certification logo only (SVG/PNG, transparent) | Reserved, not rendered |
| Services | Hero media | `SERVICES-HERO` | – | 1297×478 | ≈2.71:1 | cover | Wide photo of the team or a workspace | Done: illustration `/media/services/services-hero.webp` + mobile `services-hero-mobile.webp` (4:3) |
| Projects | Hero backdrop (full bleed, behind the carousel) | `PROJECTS-HERO` | C1 | 1568×990 | 16:10 | cover | Video or photo; until supplied the active project screenshot is used | Placeholder |
| About | Hero portrait (flush right) | `ABOUT-HERO` | A1 | 705×705 | 1:1 | cover | Portrait or team photo | Done: editorial illustration `/media/about/about-hero.webp` |
| About | Office / culture media | `ABOUT-MEDIA` | About media | 933×700 | 4:3 | cover | Photo of the office or team | Done: editorial illustration `/media/about/about-media.webp` |
| Services | Service row: Website Development | `SERVICES-ROW-WEB-DEVELOPMENT` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/web-development/services-row-web-development.webp`) |
| Service: Website Development | Hero media (right half) | `SERVICE-WEB-DEVELOPMENT-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/web-development/service-web-development-hero.webp` |
| Service: Website Development | What’s included feature media (dark band) | `SERVICE-WEB-DEVELOPMENT-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/web-development/service-web-development-feature.webp`) |
| Service: Website Development | Split call-to-action image | `SERVICE-WEB-DEVELOPMENT-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/web-development/service-web-development-cta.webp` |
| Services | Service row: Mobile App Development | `SERVICES-ROW-MOBILE-APP-DEVELOPMENT` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/mobile-app-development/services-row-mobile-app-development.webp`) |
| Service: Mobile App Development | Hero media (right half) | `SERVICE-MOBILE-APP-DEVELOPMENT-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/mobile-app-development/service-mobile-app-development-hero.webp` |
| Service: Mobile App Development | What’s included feature media (dark band) | `SERVICE-MOBILE-APP-DEVELOPMENT-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/mobile-app-development/service-mobile-app-development-feature.webp`) |
| Service: Mobile App Development | Split call-to-action image | `SERVICE-MOBILE-APP-DEVELOPMENT-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/mobile-app-development/service-mobile-app-development-cta.webp` |
| Services | Service row: E-commerce Development | `SERVICES-ROW-ECOMMERCE-DEVELOPMENT` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/ecommerce-development/services-row-ecommerce-development.webp`) |
| Service: E-commerce Development | Hero media (right half) | `SERVICE-ECOMMERCE-DEVELOPMENT-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/ecommerce-development/service-ecommerce-development-hero.webp` |
| Service: E-commerce Development | What’s included feature media (dark band) | `SERVICE-ECOMMERCE-DEVELOPMENT-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/ecommerce-development/service-ecommerce-development-feature.webp`) |
| Service: E-commerce Development | Split call-to-action image | `SERVICE-ECOMMERCE-DEVELOPMENT-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/ecommerce-development/service-ecommerce-development-cta.webp` |
| Services | Service row: Custom Software & Web Apps | `SERVICES-ROW-CUSTOM-SOFTWARE-DEVELOPMENT` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/custom-software-development/services-row-custom-software-development.webp`) |
| Service: Custom Software & Web Apps | Hero media (right half) | `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/custom-software-development/service-custom-software-development-hero.webp` |
| Service: Custom Software & Web Apps | What’s included feature media (dark band) | `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/custom-software-development/service-custom-software-development-feature.webp`) |
| Service: Custom Software & Web Apps | Split call-to-action image | `SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/custom-software-development/service-custom-software-development-cta.webp` |
| Services | Service row: UI/UX Design | `SERVICES-ROW-UI-UX-DESIGN` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/ui-ux-design/services-row-ui-ux-design.webp`) |
| Service: UI/UX Design | Hero media (right half) | `SERVICE-UI-UX-DESIGN-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/ui-ux-design/service-ui-ux-design-hero.webp` |
| Service: UI/UX Design | What’s included feature media (dark band) | `SERVICE-UI-UX-DESIGN-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/ui-ux-design/service-ui-ux-design-feature.webp`) |
| Service: UI/UX Design | Split call-to-action image | `SERVICE-UI-UX-DESIGN-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/ui-ux-design/service-ui-ux-design-cta.webp` |
| Services | Service row: SEO & Digital Marketing | `SERVICES-ROW-SEO-SERVICES` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/seo-services/services-row-seo-services.webp`) |
| Service: SEO & Digital Marketing | Hero media (right half) | `SERVICE-SEO-SERVICES-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/seo-services/service-seo-services-hero.webp` |
| Service: SEO & Digital Marketing | What’s included feature media (dark band) | `SERVICE-SEO-SERVICES-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/seo-services/service-seo-services-feature.webp`) |
| Service: SEO & Digital Marketing | Split call-to-action image | `SERVICE-SEO-SERVICES-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/seo-services/service-seo-services-cta.webp` |
| Services | Service row: Hosting & Maintenance | `SERVICES-ROW-HOSTING-MAINTENANCE` | P3 | 609×456 | 4:3 | cover | Screen or photo representing the service | Done: interface art (`/media/services/hosting-maintenance/services-row-hosting-maintenance.webp`) |
| Service: Hosting & Maintenance | Hero media (right half) | `SERVICE-HOSTING-MAINTENANCE-HERO` | P1 | 633×633 | 1:1 | cover | Photo with product UI | Done: interface illustration `/media/services/hosting-maintenance/service-hosting-maintenance-hero.webp` |
| Service: Hosting & Maintenance | What’s included feature media (dark band) | `SERVICE-HOSTING-MAINTENANCE-FEATURE` | F1 | 965×543 | 16:9 | cover, radius 12px | Screen recording or UI composite | Done: interface art (`/media/services/hosting-maintenance/service-hosting-maintenance-feature.webp`) |
| Service: Hosting & Maintenance | Split call-to-action image | `SERVICE-HOSTING-MAINTENANCE-CTA` | S1 | 713×534 | 4:3 | cover | Photo | Done: editorial illustration `/media/services/hosting-maintenance/service-hosting-maintenance-cta.webp` |
| Projects | Project: Pech Weg | `PROJECT-PECH-WEG` | C2 | 1280×800 | 16:10 | cover | Website screenshot (supplied) | Supplied (`/projects/pech-weg.webp`) |
| Projects | Project: Sol Sprint | `PROJECT-SOL-SPRINT` | C2 | 1280×800 | 16:10 | cover | Website screenshot (supplied) | Supplied (`/projects/sol-sprint.webp`) |
| Projects | Project: School of Hepatology | `PROJECT-SCHOOL-OF-HEPATOLOGY` | C2 | 1280×800 | 16:10 | cover | Website screenshot (supplied) | Supplied (`/projects/school-of-hepatology.webp`) |
| Projects | Project: Bharath First School | `PROJECT-BHARATH-FIRST-SCHOOL` | C2 | 1280×800 | 16:10 | cover | Website screenshot (supplied) | Supplied (`/projects/bharath-first-school.webp`) |
| Projects | Project: 18 Siddhars Research | `PROJECT-18-SIDDHARS-RESEARCH` | C2 | 1280×800 | 16:10 | cover | Website screenshot (supplied) | Supplied (`/projects/18-siddhars-research.webp`) |

**49 slots in all** (status 2026-12-12, see `RancoTech_Missing_Visual_Assets_Completion_Report_2026-12-12_15-42-27_IST.md`):
- 37 done with RancoTech interface artwork, editorial illustrations or diagrams: HOME-HERO, HOME-OVERVIEW, HOME-ROW-WEB, HOME-ROW-APP, HOME-DIAGRAM, HOME-CTA, SERVICES-HERO, 7 `SERVICES-ROW-*`, 7 `SERVICE-*-HERO`, 7 `SERVICE-*-FEATURE`, 7 `SERVICE-*-CTA`, ABOUT-HERO, ABOUT-MEDIA
- 0 placeholders left on the site. None of the artwork is photography: every image is code-drawn illustration and is labelled as such in its alt text. Real photography (team, office) can replace any slot later by changing its `src`.
- 1 slot not rendered by design: PROJECTS-HERO (the hero uses the active project screenshot)
- 6 reserved badge slots that are not rendered
- 5 supplied project screenshots

The four service slot families (`SERVICES-ROW-*`, `SERVICE-*-HERO`, `SERVICE-*-FEATURE`, `SERVICE-*-CTA`) are generated from `src/data/services.js`. Adding a service there adds its slots automatically.

## Generated artwork

Interface art and the diagram are built from code in `assets/media-source/` (HTML/CSS and SVG, using the site fonts and Lucide icons) and rendered to WebP at 2× by headless Chrome: `node assets/media-source/render.mjs [name-filter]`. Edit the composition, re-run, and the file in `public/media/` is replaced. The SVG masters of the diagram are in `assets/media-source/diagrams/`. `mobileSrc` on a slot adds a separate image below 768 px (used by HOME-DIAGRAM, HOME-HERO and SERVICES-HERO, each with its own `mobile` ratio).

## Notes on specific slots

| Slot | Note |
|---|---|
| `HOME-HERO` | Full bleed, capped at 1632 px wide on very wide screens. Below 768 px a separate 4:3 composition (`home-hero-mobile.webp`) is served. The artwork already contains its own workflow panel, so the coded `DemoPanel` overlay in `src/pages/HomePage.jsx` is now rendered only when the slot has no `src`. |
| `HOME-DIAGRAM` | Done. Full bleed. The 4:3 desktop and separately arranged 4:5 mobile versions are served through `<picture>` (`mobileSrc`). Nodes come from the seven services and the four process steps. |
| `HOME-BADGE-1…6` | Not rendered. "Standards we work to" now shows six engineering-practice boxes with line icons, which need no media. If genuine certifications exist, supply them here and set `trustBadges: true`; they appear as a "Certifications" row under the practices. |
| `PROJECTS-HERO` | The hero currently shows the active featured project's screenshot, blurred, behind a 75% black overlay. A dedicated video or photo can replace it later. |
| `PROJECT-*` | The existing screenshots (1280×800) are reused at several crops: 4:3 cards (Home, service pages), 1:1 and 641:314 tiles, and 1:1 feature rows (Projects page). Supply 1600×1600-safe originals with the main content in the top-centre. |
| `SERVICE-*-FEATURE` | Sits on the dark `#211e20` band with a 12 px radius. It spans columns 4–12 (≈973 px at 1440). |
| `ABOUT-MEDIA` | Spans columns 4–12 (≈973 px at 1440) at 4:3. |
| `ABOUT-HERO` | Flush to the right edge of the viewport, half the screen wide, square at 1920 but cropped (cover) to the section height elsewhere (≈0.54:1 at 768, ≈0.9:1 at 1440). Key content is kept central. |
| `SERVICES-HERO` | ≈2.71:1 on tablet and desktop; below 768 px a 4:3 version (`services-hero-mobile.webp`) shows the four stages as a 2×2 board so the text stays legible. |
| `HOME-CTA`, `SERVICE-*-CTA` | Flush split: cropped (cover) to the section height at md+ (≈0.82:1 at 768, 4:3 at 1440). The brief card stays whole; the consultation card is trimmed at 768. |
| Client logos | **In use:** all 8 files `public/clients/client1.webp`–`client8.webp` (160 px square, padded) appear in the "Trusted by our clients" strip on Home and Projects, in original colours, in 72 px slots (64 px below 1024) with `object-fit: contain`. Optional improvement: versions cropped tight to the artwork (transparent PNG/SVG, same file names) would even out the visual sizes; client6 and client7 currently look small because of their padding. |

## Existing assets kept for future use

- `public/team/ranjith-kumar.png`, `public/team/ranjith.png` (not placed. The About template has no team grid until real team content is supplied.)
- `public/clients/client1–8.webp` (8 logos, all in use in the client logo strip)
- `public/projects/*.webp` (5 screenshots, in use)
- `public/og-image.png`, `public/favicon.png`
