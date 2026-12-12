# Missing visual assets checklist (started 2026-12-12)

Statuses: Pending → Created → Integrated → Visually Verified → Production Verified, or Blocked (reason).
Root cause for all: the slots had `src: null` in `src/data/media.js` because the previous run produced only the
non-photographic slots and held the photographic ones for paid-generator approval. No file existed for any of them.

| No. | Slot | Status |
|---|---|---|
| 01 | HOME-HERO | Production Verified |
| 02 | HOME-ROW-WEB | Production Verified |
| 03 | HOME-ROW-APP | Production Verified |
| 04 | HOME-CTA | Production Verified |
| 05 | SERVICES-HERO | Production Verified |
| 06 | SERVICE-WEB-DEVELOPMENT-HERO | Production Verified |
| 07 | SERVICE-MOBILE-APP-DEVELOPMENT-HERO | Production Verified |
| 08 | SERVICE-ECOMMERCE-DEVELOPMENT-HERO | Production Verified |
| 09 | SERVICE-CUSTOM-SOFTWARE-DEVELOPMENT-HERO | Production Verified |
| 10 | SERVICE-UI-UX-DESIGN-HERO | Production Verified |
| 11 | SERVICE-SEO-SERVICES-HERO | Production Verified |
| 12 | SERVICE-HOSTING-MAINTENANCE-HERO | Production Verified |
| 13 | ABOUT-HERO | Production Verified |
| 14 | ABOUT-MEDIA | Production Verified |
| + | SERVICE-*-CTA ×7 (found in audit; brief assumed they existed) | Production Verified |

Completed 2026-12-12 15:42 IST. Every row passed: created → integrated (`src/data/media.js`) → inspected as an image →
checked in the browser at 375 / 768 / 1440 / 1920 → checked in the production build (`dist/`, served locally).
Extra file: `services-hero-mobile.webp` (added because the 2.71:1 hero was unreadable at 343×126 on phones).
All artwork is code-drawn illustration, not photography. No paid generator was used.
