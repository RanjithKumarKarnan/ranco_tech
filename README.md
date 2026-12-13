# RanCoTech website

Marketing site for [rancotechnology.com](https://www.rancotechnology.com) — Next.js 16 (App Router), React 19 and Tailwind CSS 4, with the contact form mail API built in. Hosted on Hostinger as a Node.js app.

## Commands

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build                # production build
npm start                    # serve the production build
npm run lint
```

Create a `.env` file in the project root with the variables listed under [Contact form](#contact-form). Git ignores it.

## How it works

| Path | What it holds |
| --- | --- |
| `src/app/` | One folder per URL, plus `sitemap.js`, `robots.js`, `not-found.jsx` and `api/contact/route.js` |
| `src/views/` | The content of each page |
| `src/components/` | Shared UI; files starting with `'use client'` are the interactive parts |
| `src/seo/meta.js` | Titles, descriptions, Open Graph tags and JSON-LD |
| `src/lib/mailer.js` | Sends enquiry emails over SMTP |
| `next.config.mjs` | Redirects from old URLs, and cache headers |

Pages are pre-rendered at build time. `/api/contact` runs on the server, so the site needs Node.js and cannot be hosted as static files.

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
Adding a new top-level page requires `src/app/<name>/page.jsx` (copy an existing one) and an entry in `pages` in `src/seo/meta.js`.

The design system follows `docs/RancoTech_Complete_Website_UI_UX_Design_Reference.md`; `docs/UI_IMPLEMENTATION_REPORT.md` explains how it is implemented.

## Contact form

The form posts to `/api/contact`, which validates the enquiry and emails it over SMTP. A backup copy goes to Google Sheets.
Each IP address may send 5 enquiries in 15 minutes.

| Variable | Meaning |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT` | Mail server (`smtp.hostinger.com`, `465`) |
| `SMTP_USER`, `SMTP_PASS` | Mailbox that sends the email |
| `MAIL_TO` | Who receives enquiries |

Never commit real values. A submission made locally with a real password sends a real email.

The newsletter field uses Google Sheets and, once configured, [Web3Forms](https://web3forms.com)
(`WEB3FORMS_KEY` in `src/lib/submitLead.js`).

## Deploying

Create a Node.js web app for `rancotechnology.com` in Hostinger hPanel and connect this repository:

1. Framework Next.js, Node 22, build command `npm run build`, start command `npm start`.
2. Add the variables above as environment variables.
3. Deploy, then send one enquiry from `/contact` and check that the email arrives.

The domain was previously a static site. Keep a copy of its files until the Node.js app is confirmed working.
