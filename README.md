# RanCoTech website

Marketing site for [rancotechnology.com](https://www.rancotechnology.com) — React 19, React Router 7, Tailwind CSS 4 and Vite 6, pre-rendered to static HTML for SEO and hosted on Hostinger.

## Commands

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build + pre-render into dist/
npm run lint
```

## How it works

- `npm run build` runs a normal Vite build, then a server build of `src/entry-server.jsx`, then `scripts/prerender.mjs`, which renders every route to HTML (`dist/about.html`, `dist/services/web-development.html`, …) with its own title, meta description, canonical URL, Open Graph tags and JSON-LD. It also writes `sitemap.xml`, `robots.txt` and `404.html`.
- `public/.htaccess` serves those files at clean URLs (`/about`), 301-redirects old URLs and `.html`/trailing-slash variants, and returns a real 404 for unknown pages.
- In the browser the pre-rendered HTML is hydrated, and `src/seo/usePageMeta.js` keeps the head tags in sync during in-app navigation.
- Pushing to `master` deploys automatically (`.github/workflows/deploy.yml`).

## Editing content

| What | Where |
| --- | --- |
| Phone, email, address, hours, socials, headline stats | `src/data/site.js` |
| Services (each one is a page at `/services/<slug>`) | `src/data/services.js` |
| Projects, client logos, testimonials, FAQ, process steps | `src/data/content.js` |
| Page titles and meta descriptions | `src/seo/meta.js` |
| Colours, fonts, type scale, spacing | `@theme` and component classes in `src/index.css` |
| Image / video slots (replace placeholders) | `src/data/media.js` — see `docs/MEDIA_ASSET_REQUIREMENTS.md` |
| Publish reviews, stats, badges; add or remove client logos | `src/data/approvals.js` (until approved, each section shows a finished fallback; the logo strip shows every path listed in `APPROVED_CLIENT_LOGOS`) |

Adding a service to `src/data/services.js` automatically adds its page, menu links, sitemap entry and structured data.
Adding a new top-level page requires a route in `src/App.jsx` and an entry in `pages` in `src/seo/meta.js`.

The design system follows `docs/RancoTech_Complete_Website_UI_UX_Design_Reference.md`; `docs/UI_IMPLEMENTATION_REPORT.md` explains how it is implemented.

## Contact form

Enquiries are sent to `POST https://rancoapi.rancotechnology.com/api/contact`, with a backup copy in Google Sheets.
In `npm run dev` the request is proxied to the live API, so a test submission creates a real enquiry.

The newsletter field still uses Google Sheets and, once configured, [Web3Forms](https://web3forms.com)
(`WEB3FORMS_KEY` in `src/lib/submitLead.js`).
