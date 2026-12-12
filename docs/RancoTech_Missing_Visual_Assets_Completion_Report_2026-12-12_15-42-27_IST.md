# RancoTech: Missing Visual Assets Completion Report

| | |
|---|---|
| Date | 2026-12-12, 15:42:27 IST |
| Branch | `master` (local, nothing committed, pushed or deployed) |
| Scope | The 14 missing image slots in the brief, plus the 7 `SERVICE-*-CTA` slots found missing during the site-wide audit |
| Result | **14 of 14 required slots** created, integrated and verified in the browser and the production build. The 7 extra CTA slots were also completed. |

---

## 1. Executive summary

All 14 missing slots now have an image. Each one is registered in the central media registry (`src/data/media.js`) and has been checked in the browser and in the production build. The brief described the 7 service CTA images as already done, but they were also missing. They were produced the same way, so **no image placeholder is left anywhere on the site**.

These assets are **code-drawn interface and editorial illustrations, not photographs**. They are labelled as illustrations in this report, in `MEDIA_ASSET_REQUIREMENTS.md` and in every image's alt text. The only image-generation tool available, Figma AI `generate_image`, uses paid credits, and that spend had not been authorized. It was therefore not used: no external API charge was incurred and no company asset was uploaded anywhere. The artwork continues the pipeline, palette and visual language of the 16 images from the first production run, which were not touched.

No people are shown. Video-call tiles use initials and generic roles ("Designer", "Developer"), not names or faces, so nobody can be mistaken for a real founder, employee or director.

## 2. Root cause of the missing images

- **Registry.** All 21 slots had `src: null` in `src/data/media.js`, so the site showed grey ID and size placeholders.
- **Previous run.** It produced the 16 non-photographic slots (overview, diagram, rows, features). It held every photographic slot pending approval to use a paid image generator.
- **The question.** The report asked for that approval. It was not answered, so no file was ever created for these slots.
- **Missing reference.** The primary reference named in the brief, `docs/RancoTech_Complete_Visual_Asset_Analysis_2026-12-12_13-14-01_IST.md`, **does not exist** in the repository. Slot sizes and intent were taken from `MEDIA_ASSET_REQUIREMENTS.md` and the registry instead.

## 3. Inventory and audit

**Site-wide audit**
- All 49 registry slots were checked, and every `.media` frame on the 17 routes was scanned in the browser.

**Required (14):**
- HOME-HERO, HOME-ROW-WEB, HOME-ROW-APP, HOME-CTA
- SERVICES-HERO
- the 7 `SERVICE-*-HERO` slots
- ABOUT-HERO, ABOUT-MEDIA

**Found in the audit and completed (7):**
- the 7 `SERVICE-*-CTA` slots, one per service page.

**Not changed, by design:**
- **PROJECTS-HERO.** Not rendered; the projects hero shows the active project screenshot.
- **6 badge slots.** Reserved and not rendered.
- **5 supplied project screenshots.** Real assets, used as-is.
- **The 16 images from the first run.**
- **The Contact page map.** Its only `.media` frame is the Google Maps embed, not an image placeholder.

**Team photos**
- `public/team/ranjith-kumar.png` and `ranjith.png` were not used.
- They are 500×500, too small for any of these slots without upscaling.
- The subjects' roles and consent for marketing use are unconfirmed.

## 4. Production method

**Pipeline** (the same one as the first run):
- Each composition is written in HTML/CSS with the site's own fonts (Bricolage Grotesque, Instrument Sans, DM Mono) and Lucide icons.
- Headless Chrome renders it to WebP at 2× (3× for the mobile variants) through `node assets/media-source/render.mjs [name-filter]`.
- The renderer checks that the fonts loaded and stops if they did not.

**Source files**
- `assets/media-source/interface-art/scenes.mjs`: home, services hero and About scenes, including the mobile variants.
- `assets/media-source/interface-art/service-media.mjs`: 7 service heroes and 7 CTAs.
- Jobs are listed in `assets/media-source/jobs.mjs`.

**Art direction**
- Warm off-white and tint backgrounds, deep teal (`#0D5F53`), orange accent (`#FF6F00`), soft shadows.
- Paper, sticky-note and device props, so the CTA and About images feel editorial rather than like dashboards.

**Content rules**
- Every business is a placeholder: "Your business", `yourbusiness.in`.
- Every brief is a sample, with no real clients, statistics, results or certifications.
- The SEO hero shows a search-result *preview* with no ranking or traffic claims.
- The hosting hero shows check states only, with no uptime figures.

**Inspection.** Every file was opened and reviewed as an image, and re-rendered after fixes:
- tight phone navigation → hamburger menu;
- CTA accent stroke crossing the brief title → pen motif;
- overlapping cards on the home CTA and About scenes;
- card covering the app tab bar;
- tags on the services board matched to the service named on each card;
- wrapped navigation text on the web hero.

## 5. Assets created

All files are under `public/media/`, which the site serves from the `/media/…` path.

| Slot | File (served path) | Pixels | Ratio | Size | Mobile variant |
|---|---|---|---|---|---|
| HOME-HERO | `/media/home/home-hero.webp` | 2850×1448 | 1.97:1 | 97.6 KB | `/media/home/home-hero-mobile.webp`, 1125×843, 4:3, 37.0 KB |
| HOME-ROW-WEB | `/media/home/home-website-development.webp` | 1282×960 | 4:3 | 36.2 KB | – |
| HOME-ROW-APP | `/media/home/home-mobile-app-development.webp` | 1282×960 | 4:3 | 47.3 KB | – |
| HOME-CTA | `/media/home/home-cta.webp` | 1426×1068 | 4:3 | 89.4 KB | – |
| SERVICES-HERO | `/media/services/services-hero.webp` | 2594×956 | 2.71:1 | 102.3 KB | `/media/services/services-hero-mobile.webp`, 1125×843, 4:3, 46.4 KB |
| SERVICE-WEB-DEVELOPMENT-HERO | `/media/services/web-development/service-web-development-hero.webp` | 1266×1266 | 1:1 | 46.1 KB | – |
| SERVICE-MOBILE-APP-DEVELOPMENT-HERO | `/media/services/mobile-app-development/service-mobile-app-development-hero.webp` | 1266×1266 | 1:1 | 38.6 KB | – |
| SERVICE-ECOMMERCE-DEVELOPMENT-HERO | `/media/services/ecommerce-development/service-ecommerce-development-hero.webp` | 1266×1266 | 1:1 | 33.3 KB | – |
| SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-HERO | `/media/services/custom-software-development/service-custom-software-development-hero.webp` | 1266×1266 | 1:1 | 32.8 KB | – |
| SERVICE-UI-UX-DESIGN-HERO | `/media/services/ui-ux-design/service-ui-ux-design-hero.webp` | 1266×1266 | 1:1 | 39.4 KB | – |
| SERVICE-SEO-SERVICES-HERO | `/media/services/seo-services/service-seo-services-hero.webp` | 1266×1266 | 1:1 | 59.4 KB | – |
| SERVICE-HOSTING-MAINTENANCE-HERO | `/media/services/hosting-maintenance/service-hosting-maintenance-hero.webp` | 1266×1266 | 1:1 | 37.9 KB | – |
| ABOUT-HERO | `/media/about/about-hero.webp` | 1410×1410 | 1:1 | 134.0 KB | – |
| ABOUT-MEDIA | `/media/about/about-media.webp` | 1866×1400 | 4:3 | 56.6 KB | – |
| SERVICE-WEB-DEVELOPMENT-CTA (extra) | `/media/services/web-development/service-web-development-cta.webp` | 1426×1068 | 4:3 | 41.1 KB | – |
| SERVICE-MOBILE-APP-DEVELOPMENT-CTA (extra) | `…/mobile-app-development/service-mobile-app-development-cta.webp` | 1426×1068 | 4:3 | 39.0 KB | – |
| SERVICE-ECOMMERCE-DEVELOPMENT-CTA (extra) | `…/ecommerce-development/service-ecommerce-development-cta.webp` | 1426×1068 | 4:3 | 40.4 KB | – |
| SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-CTA (extra) | `…/custom-software-development/service-custom-software-development-cta.webp` | 1426×1068 | 4:3 | 41.8 KB | – |
| SERVICE-UI-UX-DESIGN-CTA (extra) | `…/ui-ux-design/service-ui-ux-design-cta.webp` | 1426×1068 | 4:3 | 40.5 KB | – |
| SERVICE-SEO-SERVICES-CTA (extra) | `…/seo-services/service-seo-services-cta.webp` | 1426×1068 | 4:3 | 39.1 KB | – |
| SERVICE-HOSTING-MAINTENANCE-CTA (extra) | `…/hosting-maintenance/service-hosting-maintenance-cta.webp` | 1426×1068 | 4:3 | 41.1 KB | – |

The slot sizes are the CSS sizes in the brief; every file is 2× that, and the mobile files 3× of 375×281.
- **Total:** 23 files, ≈1.17 MB.
- **Loading:** HOME-HERO is the only eager, high-priority image; everything else lazy-loads.

## 6. Integration

- **Registry.** Every slot got a `src` and an `alt` in `src/data/media.js`, as root-relative URLs (no filesystem paths).
- **Service slots.** The `SERVICE-*-HERO` and `SERVICE-*-CTA` paths are generated from each service's slug, so no page component hardcodes an image path.
- **Mobile variants.** HOME-HERO and SERVICES-HERO have `mobile: { w: 375, h: 281 }` and `mobileSrc`. `MediaFrame` emits a `<source media="(max-width: 767px)">`, and the frame's ratio changes at the same breakpoint.
- **DemoPanel.** The home hero artwork has its own "Project workflow" panel. The coded grey `DemoPanel` overlay therefore now renders only when HOME-HERO has no `src` (`HomePage.jsx`, 2 lines). In the browser, the count of its `.demo-row` elements is 0 at every width.
- **Alt text.** Every alt says "illustration" or "illustrative" and describes what is drawn. None claims to be a photo or names a person.

## 7. Modified files

| File | Change |
|---|---|
| `src/data/media.js` | `src`, `alt` (and mobile variants) for the 21 slots |
| `src/pages/HomePage.jsx` | Imports `getMedia`; renders `DemoPanel` only when HOME-HERO has no image |
| `assets/media-source/interface-art/scenes.mjs` | **New**: home, services and About compositions |
| `assets/media-source/interface-art/service-media.mjs` | **New**: service hero and CTA compositions |
| `assets/media-source/jobs.mjs` | Phase G render jobs added |
| `assets/media-source/missing-assets-checklist.md` | **New**: persistent checklist, all rows Production Verified |
| `public/media/**` | 23 new WebP files |
| `docs/MEDIA_ASSET_REQUIREMENTS.md` | 21 rows marked Done, counts, slot notes |
| `docs/RancoTech_Visual_Asset_Production_Report_2026-12-12_14-54-35_IST.md` | Addendum pointing here |
| This report | **New** |

Not touched:
- design, layout, CSS and components (besides the DemoPanel gate);
- testimonials, client logos, projects, forms and any business logic;
- the 16 earlier images.

`src/components/ui.jsx` already contained the `mobileSrc` support from the first run; it was not changed in this run.

## 8. Verification

**Lint and build**
- `npm run lint`: 0 errors, 0 warnings.
- `npm run build`: pass. 16 routes plus 404 prerendered; sitemap (16 URLs) and robots.txt written.
- The prerendered HTML references each new file. Home, Services, About and all 7 service pages were checked; each service page contains its own hero and CTA.

**Production build in the browser.** `dist/` was served locally and checked in headless Chrome:

| Check | Result |
|---|---|
| Media check: the 21 slots on 10 routes at 375, 768, 1440 and 1920 px | 84/84 images loaded with correct natural size; mobile sources chosen at 375 (`home-hero-mobile`, `services-hero-mobile`); frame ratios match the files except the intended flush-split crops (below); 0 page overflow; DemoPanel absent; 0 console errors |
| Responsive sweep: 17 routes × 9 widths (320–1920) | 153 runs, 0 horizontal overflow, 0 console messages |
| Broken-image check (whole page scrolled, 1440 and 375) | 0 broken images; 0 image placeholders (the only image-less `.media` is the Contact map iframe) |
| In-page screenshots: home hero 1440, About hero 768, service CTA 768, services hero 375 | Reviewed visually |

**Not caused by this change.** The broken-image script logged React #418 (hydration mismatch) on the legacy redirect URLs (`/servicespage` etc.). This only happens because the local static server lacks the 301 rules. It is already documented as item 11 of the 13-44-34 final report.

## 9. Responsive behaviour

- **HOME-HERO**
  - Full bleed at 1.97:1 from 768 px up.
  - Below 768 px, a 4:3 composition: phone plus a larger workflow panel.
- **SERVICES-HERO**
  - 2.71:1 at 768 px and up.
  - Below 768 px, a 4:3 2×2 board. At 375 px the wide version was 343×126 px and unreadable, so this variant was added.
- **Square service heroes and the 4:3 rows and About media**
  - Shown at their native ratio at every width.
- **Flush-split images** (HOME-CTA, `SERVICE-*-CTA`, ABOUT-HERO)
  - At md+ the frame takes the section's height and the image is cropped (cover), as the existing design specifies.
  - Measured frames: CTA ≈0.82–0.94:1 at 768 and 4:3 at 1440/1920; About hero ≈0.54:1 at 768, 0.9:1 at 1440, 1:1 at 1920.
  - Compositions keep their key content centred, so the crops trim margins and secondary cards.

## 10. Limitations

1. **Not photography.** These images are high-quality illustrations of RancoTech's process and deliverables, not photos of the team or office. If you want real or AI-generated photography, the slots can be swapped by changing `src`. AI photos would use Figma AI credits or another paid service, so that needs your go-ahead. Real team photos need higher-resolution originals and the subjects' consent.
2. **Small text on phones.** Interface text inside the artwork is small at phone widths. The two widest slots got mobile variants; the rest stay readable as pictures but their fine print is not meant to be read at 375 px.
3. **CTA crop at 768 px.** The consultation card in the CTA images is partly cropped at exactly tablet width (768 px). The brief card stays whole.
4. **Missing analysis document.** `RancoTech_Complete_Visual_Asset_Analysis_2026-12-12_13-14-01_IST.md` does not exist, so its prompts could not be used.
5. **Live site.** It was not verified, and it is still serving the unbuilt source `index.html` (blank page) as reported earlier. Nothing was deployed.

## 11. Final status

| Media Slot ID | Image Created | Integrated | Browser Verified | Production Verified |
|---|---|---|---|---|
| HOME-HERO | Yes (+ mobile) | Yes | Yes | Yes |
| HOME-ROW-WEB | Yes | Yes | Yes | Yes |
| HOME-ROW-APP | Yes | Yes | Yes | Yes |
| HOME-CTA | Yes | Yes | Yes | Yes |
| SERVICES-HERO | Yes (+ mobile) | Yes | Yes | Yes |
| SERVICE-WEB-DEVELOPMENT-HERO | Yes | Yes | Yes | Yes |
| SERVICE-MOBILE-APP-DEVELOPMENT-HERO | Yes | Yes | Yes | Yes |
| SERVICE-ECOMMERCE-DEVELOPMENT-HERO | Yes | Yes | Yes | Yes |
| SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-HERO | Yes | Yes | Yes | Yes |
| SERVICE-UI-UX-DESIGN-HERO | Yes | Yes | Yes | Yes |
| SERVICE-SEO-SERVICES-HERO | Yes | Yes | Yes | Yes |
| SERVICE-HOSTING-MAINTENANCE-HERO | Yes | Yes | Yes | Yes |
| ABOUT-HERO | Yes | Yes | Yes | Yes |
| ABOUT-MEDIA | Yes | Yes | Yes | Yes |
| **Total (required)** | **14/14** | **14/14** | **14/14** | **14/14** |

**Extra:** the 7 `SERVICE-*-CTA` slots, 7/7 on every column.

"Production Verified" means the built `dist/` output, served locally. It does **not** mean the live Hostinger site, which was not deployed or checked.
