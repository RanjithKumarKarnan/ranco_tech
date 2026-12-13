// Every rendered asset: name (HTML source file), output path under public/, CSS size, device pixel ratio.
import { rows } from './interface-art/rows.mjs';
import { features } from './interface-art/features.mjs';

export const jobs = [
  ...Object.entries(rows).map(([slug, html]) => ({ name: `services-row-${slug}`, out: `media/services/${slug}/services-row-${slug}.webp`, w: 609, h: 456, html })),
  ...Object.entries(features).map(([slug, html]) => ({ name: `service-${slug}-feature`, out: `media/services/${slug}/service-${slug}-feature.webp`, w: 965, h: 543, html })),
];

import { desktopSvg, mobileSvg, htmlFor } from './diagrams/diagram.mjs';
jobs.push(
  { name: 'home-diagram-desktop', out: 'media/home/home-diagram-desktop.webp', w: 1425, h: 1069, svg: desktopSvg, html: () => htmlFor(desktopSvg(), 1425, 1069) },
  { name: 'home-diagram-mobile', out: 'media/home/home-diagram-mobile.webp', w: 375, h: 469, dpr: 4, svg: mobileSvg, html: () => htmlFor(mobileSvg(), 375, 469) },
);

import { overview } from './interface-art/home.mjs';
jobs.push({ name: 'home-overview', out: 'media/home/home-overview.webp', w: 1297, h: 730, html: overview });

// Client project illustrations
import { projectArt } from './interface-art/projects.mjs';
jobs.push(...Object.entries(projectArt).map(([id, html]) => ({ name: `project-${id}`, out: `media/projects/${id}.webp`, w: 640, h: 480, html })));

// Missing-asset completion (2026-12-12): Home, Services hero, service heroes and CTAs, About.
import { scenes } from './interface-art/scenes.mjs';
import { heroes, ctas } from './interface-art/service-media.mjs';
jobs.push(
  { name: 'home-hero', out: 'media/home/home-hero.webp', w: 1425, h: 724, html: scenes['home-hero'], quality: 88 },
  { name: 'home-hero-mobile', out: 'media/home/home-hero-mobile.webp', w: 375, h: 281, dpr: 3, html: scenes['home-hero-mobile'] },
  { name: 'home-row-web', out: 'media/home/home-website-development.webp', w: 641, h: 480, html: scenes['home-row-web'] },
  { name: 'home-row-app', out: 'media/home/home-mobile-app-development.webp', w: 641, h: 480, html: scenes['home-row-app'] },
  { name: 'home-cta', out: 'media/home/home-cta.webp', w: 713, h: 534, html: scenes['home-cta'] },
  { name: 'services-hero', out: 'media/services/services-hero.webp', w: 1297, h: 478, html: scenes['services-hero'] },
  { name: 'services-hero-mobile', out: 'media/services/services-hero-mobile.webp', w: 375, h: 281, dpr: 3, html: scenes['services-hero-mobile'] },
  { name: 'about-hero', out: 'media/about/about-hero.webp', w: 705, h: 705, html: scenes['about-hero'] },
  { name: 'about-media', out: 'media/about/about-media.webp', w: 933, h: 700, html: scenes['about-media'] },
  ...Object.entries(heroes).map(([slug, html]) => ({ name: `service-${slug}-hero`, out: `media/services/${slug}/service-${slug}-hero.webp`, w: 633, h: 633, html })),
  ...Object.entries(ctas).map(([slug, html]) => ({ name: `service-${slug}-cta`, out: `media/services/${slug}/service-${slug}-cta.webp`, w: 713, h: 534, html })),
);
