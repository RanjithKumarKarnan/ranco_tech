# RancoTech Complete Website UI/UX Design Reference

Reference: https://devrev.ai/ · Inspected 11 December 2026 in Chrome.

**How to read values.** **[M]** measured from the live page (computed styles or element boxes). **[O]** observed on screen. **[E]** estimated. **[N]** not verified. All sizes are CSS px.

**Use rule.** Take layout, proportions, rhythm and behaviour from this document. Do not take DevRev's wording, logo, images, video, product interfaces, fonts or code. RancoTech supplies its own content, colors and media.

---

## 1. Reference website overview

An enterprise marketing site built on a strict wide grid, very large tight headlines, large flat color fields, square-cornered surfaces and fully rounded (pill) buttons.

Defining traits:
- Split header on most pages: headline left (about 7–8 columns), short paragraph and button right (columns 9–12).
- A large media block follows the split header.
- Each page family has its own flat hero color; the header is transparent over it.
- Surfaces have square corners and almost no shadow. Buttons, inputs and tags are pills.
- Small uppercase monospace labels introduce sections.
- A black footer closes standard pages.

## 2. Analysis coverage and limitations

| Area | Status |
|---|---|
| Sitemap | Read: 1,045 URLs [M] |
| Page templates measured at 1440 | About 35 representative URLs |
| Repeated pages (blog posts, customer stories, authors, webinars) | One sample each; consistency across the rest **not verified** |
| Japanese pages (`/ja/*`, 192 URLs) | Only the home hero measured |
| Widths | 1920, 1440, 1280, 1024, 768, 430, 390, 375, 320 on Home. Fewer widths on other templates (section 17–18) |
| Forms | Looked at, never submitted. Embedded third-party form internals not inspected |

Limits:
- Other widths were emulated with a same-origin frame of that width. This triggers CSS breakpoints but not touch input, a mobile user agent or a real phone browser.
- A 15 px desktop scrollbar was present, so "1440" has 1425 px of content width.
- Some media loads late, so section heights at non-1440 widths are indicative (±150 px on media sections).
- The home hero demo was only seen in its finished state; its entrance sequence is **[N]**.
- No screenshot files were exported (section 20).
- Safari, Firefox, reduced-motion rendering and keyboard-only use were not tested.
- Not inspected: `/computer/download`, `/open-desktop-app` (did not load in the frame), `/request-to-desktop-app`, `/compare/*` detail beyond the index, `/interview-process`, `/job-openings`, `/windchimes`, `/cnxt`, `/abm-gift-box`, `/computer-kyc`, `/federal-contact`, `/the-essential-methodology-whitepaper`, `/computer/waitlist-nan`, individual `/hub/*` episodes, other `/documents/*`, `/index/*` and `/plp/*` variants.

## 3. Complete website page inventory

Sections counts include header and footer [M]. "Shared" = standard header and footer.

| Page | URL | Category / nav parent | Layout type | Sections | Distinctive | Status |
|---|---|---|---|---|---|---|
| Home | `/` | Core | Split hero + storytelling | 15 | Metrics, diagram, results, email CTA | Full |
| Operator | `/operator` | Products | Product narrative | 17 | Text/media split hero, dark bands, alternating rows | Measured |
| Meet Computer | `/meet-computer` | Products | Product on solid color | 13 | Yellow hero, large UI mock, 50/50 color CTA | Measured |
| Service desk | `/use-cases/service-desk-automation` | Use cases | Long solution page | 16 | Bento package grid on grey | Measured |
| Enterprise search | `/enterprise-search-and-answers` | Use cases | Solution page | – | Same family | Loaded, not itemised |
| Voice AI | `/voice-ai` | Use cases | Solution on tint | – | Green hero, full-width media | Partial |
| How Computer works | `/how-computer-works` | Resources | Explainer | – | Pink hero, full-width media | Partial |
| Agent Studio | `/agent-studio` | Resources | Product page | 11 | 99 px hero, color CTA split | Measured |
| Marketplace | `/marketplace` | Resources | Centered listing | – | Dark centered hero | Partial |
| Customers | `/customers` | Our customers | Featured carousel + story mosaic | 3 | Full-bleed dark hero with selector tabs | Measured |
| Customer story (37) | `/customers/uniphore` | Our customers | Editorial story | 4 | Tinted hero, big stats, narrow text | 1 sample |
| Blog index | `/blog` | Resources | Centered hero + grids | 13 | Search pill, category tiles | Measured |
| Blog post (574) | `/blog/customer-service-trends` | Resources | Article + sidebar | 5 | Sticky contents box and promo card | 1 sample |
| Author (51) | `/authors/*` | Resources | 50/50 profile + list | – | Tall portrait right | 1 sample |
| Webinars | `/webinars` | Resources | Featured + card grid | 6 | Video poster with play button | Measured |
| Webinar detail (54) | `/webinars/*` | Resources | Narrow event detail | – | Poster 814×458, radius 8 | 1 sample |
| Whitepapers | `/whitepapers` | Resources | 3-column covers | 3 | Typographic covers | Measured |
| Whitepaper detail (24) | `/whitepapers/*` | Resources | Dark hero + report | 8 | Dark top and CTA | 1 sample |
| Events | `/events` | Resources | Featured card + 2-column list | 5 | Peach hero | Measured |
| Event detail (49) | `/events/*` | Resources | Campaign page | 10 | Per-event colors, looping video | 1 sample |
| Hub | `/hub` | Resources | Streaming-style | 5 | Full-bleed dark hero, poster rails | Measured |
| Hub shorts | `/hub/shorts` | Resources | Full-screen player | 1 | No header or footer | Observed |
| DevRevU | `/devrevu` | Resources | Index on yellow | – | 99 px title | Partial |
| Resources | `/resources` | Footer | Directory | 11+ | Yellow hero, repeating label/list blocks | Measured |
| Pricing | `/pricing` | Footer | Color header + 3 plans | 7 | Purple hero, plan cards | Full |
| About | `/about` | Footer / Company | Editorial company | 15 | Lavender split hero, team grids | Measured |
| Careers | `/careers` | Footer / Company | Editorial recruiting | 19 | Lavender, yellow bands, photo strips | Measured |
| Job detail | `/job/*` | Company | Narrow document | 3 | Text column starts mid-grid | 1 sample |
| Contact sales | `/contact-sales` | Footer | Split text / form | 3 | Grey field, white form panel | Measured |
| Content download | `/documents/search` | Campaign | Split benefits / form | – | Same as contact | Observed |
| Demo (federal) | `/demo/federal` | Campaign | Dark split with embed | – | No standard nav links | Measured |
| Request a demo | `/request-a-demo/*` | Campaign | Split with scheduler | 7 | Green hero | 1 sample |
| Partners | `/partners` | Initiatives | Program page | 14 | Green tint, logo grid | Measured |
| Startups apply | `/startups/apply` | Initiatives | Split with tall form | 5 | Green, form 631×780 | Measured |
| Ask Computer | `/ask-computer` | Campaign | Interactive on dark | 4 | Dark green | Measured |
| Sign-up / waitlist | `/computer-for-*/sign-up`, `/computer/waitlist` | Campaign | 50/50 image and form | 3 | Square image 713×713, yellow | Measured |
| Work softer | `/work-softer` | Campaign | Reduced header | – | 99 px title | Partial |
| Play demo | `/plp/play-demo` | Campaign | Minimal | 3 | Reduced header | Measured |
| Compare, Legal | `/compare`, `/legal` | Footer | Title + 3-column card grid | 4 | Cards 295×166 | Measured |
| Thank you | `/thankyou` | System | Split with embed | – | Scheduler 633×640 | Measured |

## 4. Global design system

| Token | Value |
|---|---|
| Content max width | 1440 [M] |
| Gutters | 64 (≥1024), 32 (768–1023), 16 (<768) [M] |
| Grid | 12 columns; gap 32 or 16 [M] |
| Standard section padding | 96 top and bottom [M] |
| Surface radius | 0 on cards, images, panels [M]; 8 or 12 on some media and bento tiles [M] |
| Control radius | pill [M] |
| Border | 1 px `rgba(0,0,0,.15)` [M] |
| Shadow | header on scroll only: `0 1px 2px -1px rgba(0,0,0,.1)` [M] |
| Breakpoints | 640, 768, 1024, 1280, 1536, plus 1300 [M] |
| Default transition | 150 ms `cubic-bezier(.4,0,.2,1)` [M] |
| Layout methods | CSS Grid for columns, Flexbox for rows and stacks, full-bleed media, fixed header, sticky article sidebar |
| Underlying utilities | Tailwind-style scale with a 4 px spacing unit [M] |

Consistency rules:
1. Header logo, every headline and the footer logo share the same left edge.
2. Right-hand supporting text begins at the same x on every split row (950 at 1440).
3. Backgrounds span the viewport; content stays in the container.
4. Color changes are hard edges between sections, with no gradients or curves.

## 5. Color system

### 5.1 Core
| Role | Value | RancoTech token |
|---|---|---|
| Page | `#ffffff` | `--surface` |
| Ink | `#161616` | `--ink` |
| Solid button, footer, black bands | `#000000` | `--solid` |
| Secondary text | `rgba(0,0,0,.6)` | `--ink-60` |
| Muted label | `#7a7579` | `--ink-muted` |
| Card fill | `#fbfbfb` | `--surface-1` |
| Soft section | `#f5f5f5`, `#f2f2f2`, `#faf9f9` | `--surface-2` |
| Dark section | `#211e20` | `--surface-dark` |
| Border | `rgba(0,0,0,.15)`; on dark `rgba(255,255,255,.1)` | `--line` |
| Accent numerals | `#a46fff` | `--accent` |
| Button hover | `#ffe600` | `--hover` |

### 5.2 Named palette families (100 → 700) [M]
| Family | 100 | 200 | 300 | 400 | 500 | 600 | 700 |
|---|---|---|---|---|---|---|---|
| Red | ffd9e2 | ff93ac | ff4570 | ff0032 | c90651 | b2002d | 770123 |
| Green | e0fcc2 | c2ff80 | a7ff49 | 78ff2a | 7adb12 | 549a09 | 124d00 |
| Purple | f0e1ff | ccb7f9 | 8854f6 | 5800e6 | 4707d1 | 2d106c | 22014b |
| Yellow | fffcd9 | fff799 | fff361 | ffe600 | ffcd06 | c09d00 | 807500 |
| Blue | cdedf9 | 95dfff | 6daeff | 5996ff | 3968f6 | 002aa6 | 05256b |
| Orange | fceade | ffad76 | ff893a | ff6c0a | f35106 | f63606 | ce3308 |

Neutrals: `#161616, #191616, #211f20, #302e2f, #3e3c3d, #514c4f, #7a7579, #a5a2a4, #cecece, #e8e8e8, #f4f4f4, #fbfbfb, #ffffff`.

### 5.3 Page-family hero colors [M]
| Page | Hero background | Headline |
|---|---|---|
| Home, Operator, Blog | white | ink |
| Pricing | purple 400 | white |
| About, Careers | light purple | purple 400 |
| Resources, DevRevU | yellow 300 | ink |
| Meet Computer | ≈`#ffea00` | ink |
| Events | orange 100 | ink |
| Voice AI, Partners | green 100 | ink |
| Customer story | red 100 | ink |
| Contact | `#f2f2f2` | ink |
| Request demo, Startups | green 700 | white |
| Federal demo | blue 700 | white |
| Customers, Hub | full-bleed dark media | white |
| Whitepaper detail | `#161616` | white |

Pattern for RancoTech: pick one brand hue plus 3–4 tints, and assign one flat color per page family. Keep Home white.

Light/dark rhythm on Home: white (nearly all) → `#f5f5f5` CTA → black footer. Product pages insert one or two `#211e20` bands mid-page.

## 6. Typography system

Families in use [M]: `chipDisplay` (headings), `chip` (body, navigation), `chipMono` (labels, buttons). These appear to be DevRev's own or licensed. `degular` and `Inter` are also declared.

Free alternatives (SIL OFL): display **Bricolage Grotesque** (700); body **Instrument Sans** or **Figtree**; mono **DM Mono** or **JetBrains Mono**.

| Style | ≥1024 (size/line) | ≤768 | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Display XL | 99/99 | ≈43–55 [E] | 700 | -1px | Blog, whitepaper, Agent Studio titles |
| H1 | 72/72 | 43/43 | 700 | -1px | Home and most heroes |
| H1 article | 64/64 (story 64/57) | 40/40 at 375 (story 36/32) | 700 | -0.5px / 0 | Posts, stories |
| Numeral | 72/72 | ≈41 [O] | 700 | -1px | Metrics, accent color |
| H2 large | 55/55 | ≈34 [E] | 700 | -0.5px | Section titles |
| H2 | 41/45 | 27 | 700 | -0.5px | Feature rows, CTA |
| H3 | 34/37 | ≈24 [E] | 700 | normal | Listing cards |
| H4 | 28/30 | – | 500–600 | normal | Tiles |
| Subtitle | 24/26 | – | 500 | normal | Metric caption |
| Lead | 21/27 | ≈16 [E] | 400 | -0.5px | Hero paragraph (60% black) |
| Body L | 18/21 | 15 | 500 | -0.5px | Feature text |
| Body | 16/20 | 15–16 | 500 | normal | Cards, intro columns |
| Footer link | 16/24 | – | 600 | normal | Footer [M]; secondary links render smaller [O] |
| Nav | 16/24 | – | 400 (one item 18/500) | normal | Header |
| Small | 12/18 | 12/18 | 400 | normal | Helper, legal |
| Label | 12/16 mono, uppercase | same | 500 | +0.5px | Above headings |
| Button | 14/14 mono, uppercase | same | 500 | -2% | All pill buttons |

Scaling is **stepped at breakpoints** [M: sizes were identical at 1024–1920 and again at 320–768]. Main switch is 1024. Article titles step again on phones.

Paragraph widths [M]: lead 411; body 512; article 752–757; story text ≈640–860; CTA 672. Heading widths: hero 768; centered CTA 736.

## 7. Layout and grid system

| Viewport | Content left edge | Behaviour |
|---|---|---|
| 1920 | 233 (container centered at 1440) | Gutters absorb extra width |
| 1440 / 1280 / 1024 | 64 | 12-column |
| 768 | 32 | Mostly stacked; some multi-column rows stay |
| 430–320 | 16 | Single column |

Column patterns at 1440 (content 1297) [M]:

| Pattern | Tracks | Gap | Use |
|---|---|---|---|
| 12-col | 78 each | 32 | Heroes |
| 12-col | 93 each | 16 | Feature rows |
| 2-up | 641 | 16 | Image/text halves |
| 3-up | 416 | 24 | Metrics, results |
| 3-up media | 427 | 8 | Tight image cards |
| 3-up plans | 421 | 16 | Pricing |
| 3-up listing | 443 | 64 (row gap 0) | Blog cards |
| 4-up | 312 | 16 | Benefit cards |
| 5-up / 6-up | 246 / 202 | 16 | Logo and badge grids |

```
Split hero, ≥1024
|64| label                                             |64|
|  | HEADLINE (≈768 wide)          |      lead (411)   |  |
|  | HEADLINE                      |      [ button ]   |  |
|  |================ media, full container =============|  |

Split hero, <1024
|16| label
|  | HEADLINE
|  | lead
|  | [ button ]
|====== media (edge to edge) ======|
```

Narrow editorial layouts: job and story text begin near column 5 (x≈496–502, width 750–865). Article layout: text 752 from x173, sidebar 324 at x1037.

## 8. Spacing system

Scale (4 px base): **4, 8, 16, 24, 32, 48, 64, 96, 128, 160, 192, 208**. Do not add other values.

| Use | Value |
|---|---|
| Section padding | 96 / 96 |
| Compact section | 64 / 64 |
| Hero top (includes the 80 header) | 128 (Home), 160 (most), 192–208 (color heroes) |
| Hero bottom | 64–96 |
| Label → heading | ≈16–32 (Home hero: label at y128, heading at y160) |
| Heading → content row | ≈96–150 |
| Card padding | 32 |
| Card gap | 16 (cards), 8 (media cards), 24 (metric columns) |
| Image ↔ text columns | ≈88 (text starts x793 after a 641 image) |
| Header buttons gap | 8 |
| Footer padding | 64 top / 96 bottom |

Rhythm on Home: spacious hero → very large media → thin logo strip → text-only intro → large media → two alternating rows → dense metrics → full-bleed diagram → four cards → three results → badges → centered CTA → black footer. Dense blocks always sit between large media or open text.

## 9. Header and navigation design

### Desktop (≥1024) [M]
| Item | Spec |
|---|---|
| Height / position | 80, fixed, z 50 |
| Logo | 124×20 at x64 (x32 at 1024–1100) |
| Menu | starts ≈48–112 right of logo; items 44 high, padding 10×16, three with chevrons and one plain link |
| Right side | pills 40 high: solid, outline, 40×40 round account icon; 8 apart |
| At top | transparent over the hero color |
| Scroll down | slides up out of view |
| Scroll up | returns with white fill and 1 px soft shadow; fill transition 300 ms |
| Dark heroes | white text; right pills invert [O] |

At 1024–1100 two menu labels wrap to two lines (item height 62–64) [M]. Use `white-space: nowrap` in the build.

### Dropdown (mega menu)
- White panel from y=80, about 1280 wide, left edge ≈101 at a 1519 viewport [M]. Height fits content: ≈200 (products), ≈280 (use cases), 434 (resources).
- Width and height animate 200 ms `cubic-bezier(0,0,.2,1)` when switching menus [M]. Opens on hover [O].
- Left rail holds the group name; then two columns, each ≈456 wide.
- Column heading ≈20 px bold with a hairline under it. Item = optional 16 px line icon, title, grey one-line description, hairline between items.
- Small yellow "new" tag supported.
- Open trigger shows a light grey pill and an upward chevron.

### Mobile (<1024) [M]
- Bar: logo 124×20 at 16; one outline pill 118×32; menu button 32×32 at the right.
- Panel replaces the page below: top row with two small pills and a round close button; accordion rows 56 high with round chevron buttons.
- Expanded group: grey background, uppercase mono sub-heading, items with title and description, hairlines between.
- Pinned at the bottom: two secondary rows (Company, Legal) and language and sign-in pills.
- Open/close transition: **[N]**.

For RancoTech: Services (dropdown), Work (only when real), About (dropdown if needed), plain link, one solid and one outline pill.

## 10. Complete homepage design specification (1440)

| # | Section | Height | Padding | Layout | Content spec |
|---|---|---|---|---|---|
| 0 | Header | 80 | 0 / 64 | flex | Section 9 |
| 1 | Hero text | 440 | 128 / 64 | 12-col gap 32 | Label y128; H1 72/72 width 768 at y160; right: lead 21/27 width 411 at x950 y172; solid pill 141×40 at y316 |
| 2 | Hero media | 820 | 0 / 96 | full container | **1425×724** (≈1.97:1), square; floating interface panel on the right third; round pause control bottom-right |
| 3 | Logo strip | 130 | 0 / 96 | 12-col, gap 0 | Mono label (≈2 columns) + 6 monochrome logos in one row |
| 4 | Intro | 384 | 96 | 12-col gap 32 | Left: 55/55 statement, 768 wide. Right (x950): short paragraphs 16/20, with bold lead-ins |
| 5 | Product media | 826 | 0 / 96 | full container | **1297×730** (16:9), square; shows two product cards, one light and one dark |
| 6 | Use case A | 672 | 96 | 12-col gap 16 | Image **641×480** (4:3) left; text from x793: H2 41/45 at y96, 18/21 at y317, pill ≈309×40 at y406 |
| 7 | Use case B | 672 | 96 | mirrored | Text x64; image **641×480** at x721 |
| 8 | Three claims | 656 | 96 | 3×416 gap 24 | Label y96; H2 55 y136; each column 416×218, padding 32: label, numeral 72 accent, 24/26 caption, 16/20 body; thin vertical dividers. Third column uses a line icon instead of a number |
| 9 | Integration diagram | 1069 | 0 | full bleed | **1425×1069** (4:3), cover |
| 10 | Benefit cards | 646 | 96 | 4×312 gap 16 | Two-line H2 41/45; cards 312×300, `#fbfbfb`, square, padding 32: title 16/700, body 16/500 grey, line icon pinned bottom-left |
| 11 | Results | 770 | 96 / 64 | 3×416 gap 24 | Label; H2 55; columns ≈416×364, padding 32, dividers: company label, numeral 72, 21/27 text, logo at the bottom |
| 12 | Trust badges | 570 | 96 | 6×202 gap 16 | Label; H2 72/72 left; 18/21 right (x939); six outlined boxes **203×122**, badge image contain plus caption |
| 13 | Email CTA | 592 | 96 | centered column | `#f5f5f5`; H2 41/45 (736 wide); 16/20 (672); pill field **448×48** with tiny mono label and inset solid button 143×40; 12/18 helper |
| 14 | Footer | ≈1000–1090 | 64 / 96 | 12-col | Section 19 |

## 11. Individual page design specifications (1440)

Notation: height · background · layout · media. Header (80) and footer omitted.

### Pricing
1. 416 · purple · split title (two lines) and right paragraph, 160/64.
2. 1005 · `#f2f2f2` · three white plan cards 421 wide, gap 16: plan name 41/45 in accent; one-line pitch; hairline; "Price" label; price; full-width pill (first solid, others outline); checklist with 12 px green check icons; optional add-on group under a hairline.
3. 258 · `#f2f2f2` · two halves 649: H2 left, text and "+ read more" disclosure right.
4. 186 · split heading row.
5. 559 · three columns, then an 8-up logo grid (146×81, contain).
No comparison table or FAQ block was seen on this page.

### Product (`/operator`)
1. 889 · white · text left, **633×633** media right at x729; 160/96.
2. 939 · `#211e20` · heading + three media **427×304**, gap 8, radius 12.
3. 222 intro row; then five rows on `#faf9f9` (192, 472, 472, 472, 568) each with right media **609×456** (4:3).
4. 293 heading; three alternating rows of 518 with **649×486** media and 422×102 overlay card, flipping sides.
5. 876 · three **427×320** media cards, radius 12.
6. 844 dark band · 640 white split with **641×480** media.
7. 542 · full-bleed image band 1425×542 with centered text (672).

### Meet Computer / Agent Studio
Colored hero (660–979, 208/96) → large interface mock → a repeating pair: statement row (≈400, text 72/72) then feature media (**969×545**, **965×543**, **859×483**, all 16:9) → three **432×324** cards, no gap → 534 color split CTA (712/712, image **713×534**, 4:3).

### Use case (`/use-cases/service-desk-automation`)
889 split hero (media 633×581) → 1106 two media **641×483** → 398 statement → 973 media **1297×973** (4:3) → thin text and logo rows → 2629 bento on `#f2f2f2` (columns 604, gap 24; tiles white; media 525×393 and 1153×865, radius 8; blue pill tags) → statement → three 427×320 cards → 703 dark three-column → media/text rows (641×480) → quote block (text 770 wide at 28/30) → closing CTA.

### Customers
Hero: full-bleed dark media with headline bottom-left, round play button right, and three selector cards (≈416 wide, thumbnail + title + person) with a progress bar on the active one. Hero art 1568×990. Then a repeating mosaic: two square tiles **312×312** + one wide **641×314**, then **649×649** image beside a tinted text panel. Meta per card: mono category, 2–3 line title, date.

### Customer story
Tinted hero (208 top): category and date, H1 64/57 (865 wide), media **1362×662** → three large accent statistics with captions → narrow article column starting x≈496 → 635 related-stories row of four **306×306** squares → footer.

### Blog index
Centered hero (208 top): title 99/99, subtitle 672 wide, search pill with round submit → 2×3 tinted category tiles → featured row (list with 192×165 thumbnails + 576×346 feature) → two-up tinted panel (art 281×281) → repeating section: 41/45 heading + three cards **411×231** (16:9), 523 high → centered newsletter band `#f5f5f5` → long grid of 16 cards.

### Blog post
Title 64/64 (752 wide, x173) → article 752–757, body 18/21 → right sticky rail 324: grey contents box with its own scroll, then colored promo card with pill → tinted summary box inside the article → three related cards → 459 `#f2f2f2` centered CTA.

### Webinars / Events / Whitepapers
- Webinars: heading + outline "browse all" pill at right → featured **737×414** poster with play button beside title, speakers, solid pill → grey grid, 3 columns of 419 (posters 419×236, 16:9) plus a 5-up rail of vertical **247×438** (9:16, radius 8) → subscribe row.
- Events: peach hero with title left → white featured card straddling into the next section (art 600×360, 5:3) → 2-column list, images **405×228**.
- Whitepapers: title 99/99 → three tall typographic covers 405 wide, gap 40, alternating black and tint.

### Resources
Yellow split hero → 1297×478 photo → repeating blocks: heading row (55/55, short text right) then a list or two-column group with 40/42 titles.

### About / Careers
- About: lavender 50/50 hero (text left, **705×705** portrait right, flush) → label/text rows (text 641 wide) → portrait grids **312×312** → three small cards → accordion-like list rows → 933×700 media → footer.
- Careers: lavender split hero with two pills → full-width photo 1425×587 → yellow statement band → alternating light bands, 3-up 427×247 media, sliding 709×532 gallery, department list rows.

### Contact sales
`#f2f2f2`, 160 top. Left: label, H1 55, lead, bulleted list. Right: white panel **633×441** at x729 holding five stacked fields (36–76 high, thin grey border, small radius, required marker) and a small solid "Submit" button. Then footer. The form is a third-party embed.

### Hub
Full-bleed dark hero 864: episode meta in mono with dot, title, two pills (yellow, outline), two "previous" thumbnails **252×142** → rows of **422×237** (16:9) posters → horizontal rail of **315×560** (9:16) shorts.

### Simple templates
- Legal / Compare: title block, 3-column grid of **295×166** cards.
- Job: text column 865 from x496.
- Sign-up / waitlist: 712/712 split, square image left, form right on yellow.
- Demo / thank-you / startups: split with embedded form (633×309 to 631×780).

## 12. Reusable component inventory

| Component | Structure and size | Radius / fill | Scope |
|---|---|---|---|
| Header | 80 high; logo, menu, actions | transparent → white | Global |
| Mega menu | 1280 panel, rail + 2 columns | square, white | Global |
| Mobile panel | accordion list + pinned footer | square | Global |
| Section label | mono 12 uppercase | none | Global |
| Split section heading | heading 7–8 col, text col 9–12 | none | Global |
| Pill button | 40 high, 0×18 padding | pill, 1 px border | Global |
| Small pill | 32 high | pill | Mobile header |
| Media frame | fixed aspect ratio | 0 (8 or 12 in dark/bento) | Global |
| Logo strip | label + 6 logos | none | Home |
| Metric column | label, numeral, caption, body; 32 padding | divider only | Home, story |
| Benefit card | 312×300, 32 padding | square `#fbfbfb` | Home |
| Result column | label, numeral, text, logo | divider only | Home |
| Badge box | 203×122 | square, 1 px | Home, demo |
| Email capture | 448×48, inset button | pill | Home, blog, subscribe |
| Plan card | 421 wide | square, white | Pricing |
| Story tile | image + label, title, date | square | Customers |
| Article card | 411×231 image + title | square | Blog |
| Contents box / promo card | 324 wide, sticky | square | Post |
| Poster card | 16:9 or 9:16 | 0 or 8 | Webinars, Hub |
| Carousel selector | three thumbnail cards with progress bar | square, translucent | Customers |
| Disclosure "+ read more" | text toggle | none | Pricing |
| Accordion | height animation | none | Menu, lists |
| Search pill | input + round submit | pill | Blog |
| Tag chip | mono small | pill, blue tint | Use case |
| Floating pause control | ≈40 round, bottom-right, fixed | black circle | Pages with motion |
| Form panel | white box with stacked fields | square | Contact |
| Footer | section 19 | black | Global |

Not observed on inspected pages: testimonial slider with quotes and avatars as its own component, full comparison tables, FAQ block, tab bar (`role=tab` count was 0 on Voice AI).

## 13. Button and interaction states

| Element | Default | Hover | Focus / other |
|---|---|---|---|
| Header solid pill | black, white text | fill and border `#ffe600`, black text, 250 ms [M from CSS] | 3 px ring at 50% [M] |
| Header outline pill | white, black 1 px | same yellow [M from CSS] | same |
| Hero / section solid pill | black | inverts to white with black outline [O] | **[N]** |
| Menu trigger | plain | light grey pill, 200 ms [M] | open: chevron up |
| Cards with media | rest | image scales 1.03–1.10, or lifts 4 px, or overlay opacity changes [M from CSS; per-card mapping N] | – |
| Back control | – | arrow shifts left 2 px, 15% white fill [M] | – |
| Links in arrows | – | arrow or box widens slightly [M] | – |
| Footer link | grey/white | **[N]** | – |
| Form fields | thin grey border | **[N]** | validation states **[N]** |
| Disabled | not observed | | |

Active (pressed) states were not verified.

## 14. Image and video placeholder inventory

Placeholder style: flat `#e8e8e8` (on dark `#302e2f`), centered mono label with the slot ID, `object-fit: cover` unless noted, `object-position: center` [E], CSS `aspect-ratio`.

| ID | Page / section | Type | 1440 size | Ratio | Radius | Fit | At 375 |
|---|---|---|---|---|---|---|---|
| H1 | Home hero | photo + UI overlay, animated | 1425×724 | 1.97:1 | 0 | cover | full width, ≈1.9:1 [O] |
| H2 | Home product | composite | 1297×730 | 16:9 | 0 | cover | full container, 16:9 [O] |
| H3/H4 | Home use cases | photo + overlay card | 641×480 | 4:3 | 0 | cover | full width, 4:3 |
| H5 | Home diagram | diagram | 1425×1069 | 4:3 | 0 | cover | provide a separate mobile art direction [E] |
| H6 | Home badges ×6 | logo | 201×120 | 5:3 | 0 | contain | grid wraps |
| P1 | Product hero | photo + UI | 633×633 | 1:1 | 0 | cover | stacked, 1:1 [E] |
| P2 | Product dark trio | media | 427×304 | 7:5 | 12 | cover | stacked |
| P3 | Product rows | media | 609×456 | 4:3 | 0 | – | stacked |
| P4 | Product alternating | media | 649×486 | 4:3 | 0 | cover | stacked |
| P5 | Product cards | media | 427×320 | 4:3 | 12 | cover | stacked |
| F1 | Feature media | UI | 965×543 / 859×483 | 16:9 | 0 | – | scaled |
| U1 | Use case large | media | 1297×973 | 4:3 | 0 | cover | scaled |
| S1 | Split CTA | image | 713×534 | 4:3 | 0 | cover | stacked |
| C1 | Customers hero | video/photo | full bleed 1568×990 | ≈16:10 | 0 | cover | **[N]** |
| C2 | Story tiles | image/logo | 312×312; 641×314; 649×649 | 1:1, 2:1 | 0 | cover | stacked |
| C3 | Story hero | image | 1362×662 | ≈2:1 | 0 | cover | scaled |
| B1 | Blog card | image | 411×231 | 16:9 | 0 | cover | 1 column |
| B2 | Blog feature / thumb | image | 576×346; 192×165 | 5:3; 7:6 | 0 | cover | stacked |
| W1 | Webinar feature | video poster | 737×414 | 16:9 | 0 | contain | scaled |
| W2 | Vertical clips | poster | 247×438 | 9:16 | 8 | cover | rail |
| E1 | Events list | image | 405×228 | 16:9 | 0 | cover | 1 column |
| A1 | About hero | portrait | 705×705 | 1:1 | 0 | cover | stacked |
| A2 | Team grid | portrait | 312×312 | 1:1 | 0 | cover | 1–2 columns [E] |
| V1 | Event detail | video | 577×299 | ≈1.93:1 | 0 | contain | scaled |

Video behaviour:
- V1: autoplay and loop confirmed [M]; muted **[N]**.
- Customers and Voice AI: no `<video>` element at load; a poster with a 48 px "Play video" button [M]. Playback controls, full screen: **[N]**.
- Hub shorts: full-screen vertical player with mute, share, close and a bottom progress line [O].

Interactive demo (H1): container = media frame; panel on right ≈32% width, translucent with blur; four white request rows each with icon tile, two-line text and outline pill; dotted vertical connector; result row with green check and solid pill. Build as neutral blocks of the same geometry. Trigger and sequence **[N]**.

## 15. Animation and micro-interaction specifications

| Animation | Trigger | From → to | Timing | Evidence |
|---|---|---|---|---|
| Header hide/show | scroll direction | y 0 ↔ -80 | ≈300 ms [E] | [M] position, [E] timing |
| Header fill | leaving top | transparent → white + shadow | 300 ms ease-in-out | [M] |
| Mega menu resize | switching menus | size A → B | 200 ms ease-out | [M] |
| Menu enter/exit | open/close | opacity + translate/scale | 150 ms default | [M] keyframes |
| Word reveal | heading enters view | words offset → 0 | duration and stagger **[N]** | keyframes `chars-in` |
| Listing enter | list change | opacity 0, y 8 → 1, 0 | **[N]** | [M] keyframes |
| Accordion | toggle | height 0 → content | **[N]** | [M] |
| Marquee | continuous | x 0 → -50% | **[N]** | [M] keyframes; not seen moving |
| Carousel progress | active slide | width 0 → 100% | slide length **[N]** | [M] |
| Shine on email pill | continuous | gradient position loop | 14 s linear | [M] |
| Status/play ping | continuous | pulse ring | 1 s | [M] |
| Card image zoom | hover | scale 1 → 1.03–1.10 | ≈300 ms [E] | [M] CSS |
| Hero demo | load [E] | rows appear, ending in resolved row | suggest 400 ms each, 150 ms stagger [E] | **[N]** |

- No scroll hijacking, parallax or pinned scroll sections were seen.
- Reduced motion: 17 `prefers-reduced-motion` rule groups exist [M]; their effect was not tested.
- A floating pause button accompanies moving content. Keep it.

## 16. Desktop design specifications (≥1024)

Home heights [M]:

| Width | Left edge | H1 | Hero text | Hero media | Use case | Diagram | Cards | Page height |
|---|---|---|---|---|---|---|---|---|
| 1920 | 233 | 72 | 440 | 827 | ≈726 | ≈1429 | 626 | ≈9750 |
| 1440 | 64 | 72 | 440 | 819 | 672 | 1069 | 646 | ≈9300 |
| 1280 | 64 | 72 | 448 | 738 | ≈612 | ≈949 | 666 | ≈9000 |
| 1024 | 64 | 72 | 584 | 608 | ≈525 | ≈757 | 746 | ≈8650 |

Use-case and diagram heights are the values after media had loaded; they follow the 4:3 media ratio.

12-column layouts hold down to 1024. Media scales proportionally. No horizontal overflow at any desktop width [M].

## 17. Tablet design specifications (768)

- Gutter 32; H1 43/43; H2 27; body 15–16.
- Header becomes the compact bar (this happens below 1024).
- Heroes stack: label, headline, lead, button, then media.
- Home use cases stack with **image above text** [O].
- Home benefit cards stay **four across** and results stay **three across**, which is visibly narrow [O].
- Logo strip wraps (130 → ≈216 high).
- Footer grows to ≈1349.
- Other templates [M], page height: Pricing 6018 (plans stack, section 2178); Operator 12007; Blog 9943; Post 13751 (H1 stays 64); Story 10916; About 9804; Use case 11725; Events 5501; Contact 2513 (stacked).
- No horizontal overflow [M].

## 18. Mobile design specifications (320–430)

- Gutter 16; H1 43/43 on Home; H2 27; body 15–16.
- Hero: stacked, left-aligned; button keeps its natural width (not full width); media runs edge to edge.
- All feature rows, metrics, cards and results stack in one column [O].
- Cards keep 32 padding and the grey fill; metric columns lose vertical dividers.
- Footer ≈1283: link groups in two columns [O].
- Contents rail on posts: placement **[N]**.

Home section heights [M] (header excluded):

| Width | Hero text | Hero media | Logos | Intro | Product | Use cases | Claims | Diagram | Cards | Results | Badges | CTA | Footer | Page |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 430 | 586 | 259 | 418 | 464 | 264 | 566 each | 999 | 234 | 1351 | 1266 | 746 | 484 | 1283 | ≈9490 |
| 390 | 629 | 238 | 384 | 504 | 241 | 544 each | 999 | 211 | 1391 | 1346 | 754 | 504 | 1283 | ≈9580 |
| 375 | 629 | 231 | 371 | 504 | 233 | 536 each | 1055 | 203 | 1391 | 1346 | 759 | 504 | 1283 | ≈9580 |
| 320 | 667 | 203 | 325 | 560 | 202 | 554 each | 1139 | 172 | 1531 | 1346 | 728 | 534 | 1281 | ≈9800 |

Other templates at 375 [M], page height and headline: Pricing 5905; Operator 10713; Blog 17688 (title 43); Post 21926 (H1 40/40); Story 11860 (H1 36/32); Customers 10968 (H1 27/29); About 8892; Use case 12647; Events 5914; Contact 2612. Home, Pricing and Customers showed no horizontal overflow down to 320.

## 19. Footer design specification

- Black, full width; ≈1000–1090 high at 1440; padding 64 / 96.
- Logo 124×20 top-left at (64, 64).
- Link groups start at x420, x776 and x1131, so they sit on columns 4, 7 and 10 [M]. First column: logo only.
- Group heading white 16/600; links grey, smaller, ≈22 px vertical pitch [M].
- Top right: "Follow us" with four monochrome social icons; legal links below it.
- Hairline separator near the bottom, then three cells: language switch, system status with green dot, certification marks (128×37).
- No newsletter or CTA inside the footer; CTAs sit in the section above.
- Mobile: logo, then groups in two columns, then social and legal.
- The same footer appears on standard pages. Hub shorts has none; the federal demo has a shorter one (≈459) [M].

For RancoTech: omit status and certification cells unless real.

## 20. Screenshot reference index

No image files were saved or exported. Screens viewed during inspection, for anyone re-checking:

| Page | Views |
|---|---|
| Home | 1534 top, hero, claims, cards, badges, CTA, footer; 768 top and mid; 390 top, mid, footer |
| Navigation | three desktop dropdowns; mobile panel closed and expanded |
| Heroes at desktop | Customers, Story, Pricing, Operator, Blog, Post, Contact, About, Webinars, Whitepapers, Events, Resources, Careers, Hub, Meet Computer, Voice AI |
| Layout details | Pricing plans, use case bento, story statistics, article rail, hub shorts |

## 21. RancoTech UI implementation guidelines

### Pages
RancoTech's known offer is software development, mobile apps and wider IT services, with "Let's talk" as the main action.

| RancoTech page | Follow template | Build when |
|---|---|---|
| Home | Section 10 | Now |
| Services overview and detail | Product / Use case | Now |
| About | About | Real company information exists |
| Contact | Contact sales | Now |
| Privacy, Terms | Legal / Job column | Now |
| Case studies, story | Customers, Customer story | Real, authorised work exists |
| Blog, post | Blog | Content exists |
| Pricing | Pricing | Prices exist |
| Events, webinars, hub, careers | matching templates | Only if needed |

### Content fit
Claims, results, logos, badges and metrics (sections 3, 8, 11, 12 of Home) need real evidence. Keep their layout in the component library and leave them unpublished until then.

### Build tokens
```css
:root{
  --container:1440px;
  --gutter:16px;
  --surface:#fff; --surface-1:#fbfbfb; --surface-2:#f5f5f5; --surface-dark:#211e20;
  --ink:#161616; --ink-60:rgba(0,0,0,.6); --ink-muted:#7a7579; --solid:#000;
  --line:rgba(0,0,0,.15);
  --accent:/* RancoTech */; --accent-tint:/* RancoTech */; --hover:/* RancoTech */;
  --radius-media:0px; --radius-media-alt:12px; --radius-pill:999px;
  --ease:cubic-bezier(.4,0,.2,1);
}
@media (min-width:768px){:root{--gutter:32px}}
@media (min-width:1024px){:root{--gutter:64px}}
.shell{width:min(var(--container), 100% - 2*var(--gutter)); margin-inline:auto}
.grid12{display:grid; grid-template-columns:repeat(12,minmax(0,1fr)); gap:16px}
.section{padding-block:96px}
.media{aspect-ratio:var(--ar); width:100%; object-fit:cover; background:#e8e8e8}
```
Section padding below 1024 is **[E]**: use 64.

### Components to build first
Header, MegaMenu, MobileMenu, Footer, SplitHero, SectionHeading, PillButton, MediaFrame, AlternatingRow, MetricColumns, CardGrid, LogoStrip, BadgeGrid, EmailCapture, ContactPanel, PlanCard, ArticleCard, ArticleLayout, PauseControl.

### Two reference behaviours to decide on
- Menu labels wrap at 1024–1100.
- Four-across cards at 768 are cramped.
A faithful copy keeps the second; fixing both means nowrap labels and a 2×2 grid at 768.

### Relation to the 10 December draft site
That draft uses its own layout and rounded cards. Building to this document means replacing its page layouts, header, footer and tokens.

## 22. Final design consistency checklist

- [ ] One container; logo, headlines and footer share a left edge
- [ ] Gutters 64 / 32 / 16 at the stated breakpoints
- [ ] Only the spacing values in section 8
- [ ] Split heading pattern used on every page family
- [ ] Surfaces square; controls pill
- [ ] One flat hero color per page family; no gradients
- [ ] Mono uppercase labels, display headings, body face used only as specified
- [ ] H1 72 → 43 and H2 41 → 27 below 1024
- [ ] Every media slot has its ratio set before content loads
- [ ] Header hides on scroll down, returns on scroll up
- [ ] Moving content can be paused and respects reduced motion
- [ ] Keyboard focus visible on every control
- [ ] No horizontal scrolling at 320
- [ ] No DevRev text, marks, media, fonts or code
- [ ] No unverified claims, logos or badges published
