import { services } from './services';
import { projects } from './content';

// Central media registry. Every image/video slot on the site is listed here with the size it is
// designed for at a 1440px viewport. To replace a placeholder, put the file in public/media/ and set
// `src` (and `alt`); `mobileSrc` adds separate art direction below 768px. Slots without a `src` render a sized
// grey placeholder that shows the slot ID. Generated artwork is rebuilt with `node assets/media-source/render.mjs`.
// docs/MEDIA_ASSET_REQUIREMENTS.md lists the same slots for whoever produces the assets.

const slot = (id, page, section, w, h, type, extra = {}) => ({
  id,
  page,
  section,
  w,
  h,
  ratio: `${w} / ${h}`,
  type,
  fit: 'cover',
  src: null,
  alt: '',
  ...extra,
});

const base = [
  // Home
  slot('HOME-HERO', 'Home', 'Hero media (full bleed)', 1425, 724, 'Photo or short muted loop with product UI overlay', {
    ref: 'H1',
    priority: true,
    mobile: { w: 375, h: 281 },
    src: '/media/home/home-hero.webp',
    mobileSrc: '/media/home/home-hero-mobile.webp',
    alt: 'Illustration of a business website on laptop and phone beside a RanCoTech project workflow panel',
  }),
  slot('HOME-OVERVIEW', 'Home', 'Services overview media', 1297, 730, 'Composite: two product screens, one light and one dark', { ref: 'H2', src: '/media/home/home-overview.webp', alt: 'RanCoTech services in two groups: build (websites, mobile apps, e-commerce, custom software, UI/UX design) and run and grow (hosting, maintenance, SEO and reporting)' }),
  slot('HOME-ROW-WEB', 'Home', 'Alternating row A: website development', 641, 480, 'Photo with a website UI overlay card', {
    ref: 'H3',
    src: '/media/home/home-website-development.webp',
    alt: 'Illustrative website layout on a tablet with page structure and launch checklist cards',
  }),
  slot('HOME-ROW-APP', 'Home', 'Alternating row B: mobile app development', 641, 480, 'Photo with a mobile app UI overlay card', {
    ref: 'H4',
    src: '/media/home/home-mobile-app-development.webp',
    alt: 'Illustrative mobile app prototype showing an order screen between sign-in and order detail wireframes',
  }),
  slot('HOME-DIAGRAM', 'Home', 'Process / technology diagram (full bleed)', 1425, 1069, 'Diagram (SVG preferred); supply a separate 4:5 mobile version', {
    ref: 'H5',
    mobile: { w: 375, h: 469 },
    src: '/media/home/home-diagram-desktop.webp',
    mobileSrc: '/media/home/home-diagram-mobile.webp',
    alt: 'How a RanCoTech project comes together: your goals, audience and requirements go to one project team covering seven services, which delivers a live website or app, analytics set-up and support after launch, through four steps: discover, design, build and test, launch and support',
  }),
  slot('HOME-CTA', 'Home', 'Split call-to-action image', 713, 534, 'Photo of the team at work', {
    ref: 'S1',
    src: '/media/home/home-cta.webp',
    alt: 'Illustration of a sample project brief with a free consultation booking card and a WhatsApp message',
  }),
  ...[1, 2, 3, 4, 5, 6].map((n) =>
    slot(`HOME-BADGE-${n}`, 'Home', `Trust badge ${n} (unpublished until approved)`, 201, 120, 'Badge or certification logo (SVG/PNG, transparent)', { ref: 'H6', fit: 'contain' }),
  ),

  // Services overview
  slot('SERVICES-HERO', 'Services', 'Hero media', 1297, 478, 'Wide photo of the team or a workspace', {
    mobile: { w: 375, h: 281 },
    src: '/media/services/services-hero.webp',
    mobileSrc: '/media/services/services-hero-mobile.webp',
    alt: 'Illustrative planning board with discover, design, build and launch stages across RanCoTech services',
  }),

  // Projects
  slot('PROJECTS-HERO', 'Projects', 'Hero backdrop (full bleed, behind the carousel)', 1568, 990, 'Video or photo; until supplied the active project screenshot is used', { ref: 'C1' }),

  // About
  slot('ABOUT-HERO', 'About', 'Hero portrait (flush right)', 705, 705, 'Portrait or team photo', {
    ref: 'A1',
    src: '/media/about/about-hero.webp',
    alt: 'Illustrated design desk with a wireframe, brand palette card and phone mockup',
  }),
  slot('ABOUT-MEDIA', 'About', 'Office / culture media', 933, 700, 'Photo of the office or team', {
    ref: 'About media',
    src: '/media/about/about-media.webp',
    alt: 'Illustration of a weekly project check-in call with role placeholders, agenda and timeline',
  }),
];

// Services overview rows and each service page
const serviceSlots = services.flatMap((s) => {
  const key = s.slug.toUpperCase();
  return [
    slot(`SERVICES-ROW-${key}`, 'Services', `Service row: ${s.name}`, 609, 456, 'Screen or photo representing the service', {
      ref: 'P3',
      src: `/media/services/${s.slug}/services-row-${s.slug}.webp`,
      alt: `Illustrative ${s.name.toLowerCase()} interface by RanCoTech`,
    }),
    slot(`SERVICE-${key}-HERO`, `Service: ${s.name}`, 'Hero media (right half)', 633, 633, 'Photo with product UI', {
      ref: 'P1',
      src: `/media/services/${s.slug}/service-${s.slug}-hero.webp`,
      alt: `Illustrative ${s.name.toLowerCase()} interface composition by RanCoTech`,
    }),
    slot(`SERVICE-${key}-FEATURE`, `Service: ${s.name}`, 'What’s included feature media (dark band)', 965, 543, 'Screen recording or UI composite', {
      ref: 'F1',
      radius: 12,
      src: `/media/services/${s.slug}/service-${s.slug}-feature.webp`,
      alt: `Illustrative interface showing what RanCoTech’s ${s.name.toLowerCase()} service includes`,
    }),
    slot(`SERVICE-${key}-CTA`, `Service: ${s.name}`, 'Split call-to-action image', 713, 534, 'Photo', {
      ref: 'S1',
      src: `/media/services/${s.slug}/service-${s.slug}-cta.webp`,
      alt: `Illustration of a sample ${s.name.toLowerCase()} brief with a free consultation booking card`,
    }),
  ];
});

// Existing project screenshots are real assets and are used as-is
const projectSlots = projects.map((p) =>
  slot(`PROJECT-${p.id.toUpperCase()}`, 'Projects', `Project: ${p.title}`, 1280, 800, 'Website screenshot (supplied)', {
    ref: 'C2',
    src: p.image,
    alt: `${p.title} website designed and built by RanCoTech`,
    position: 'top',
  }),
);

export const media = Object.fromEntries([...base, ...serviceSlots, ...projectSlots].map((m) => [m.id, m]));

export const getMedia = (id) => {
  const entry = media[id];
  if (!entry && import.meta.env.DEV) console.warn(`[media] unknown slot ${id}`);
  return entry;
};
