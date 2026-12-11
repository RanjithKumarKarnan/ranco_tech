// Evidence-dependent content stays in the data files but is published only once approved.
// Set a key to true after the underlying facts are verified. Development and production render the same:
// unapproved content is replaced by a finished, truthful fallback (see the components in src/components/sections.jsx).
export const CONTENT_APPROVALS = {
  projects: true, // the five live client websites in src/data/content.js
  testimonials: false, // client reviews in src/data/content.js (fallback: links to the public Fiverr reviews)
  stats: false, // 50+ projects, 11+ countries, 5.0 rating, 2 hrs reply (src/data/site.js) (fallback: non-numerical track record)
  trustBadges: false, // certification or platform badges (none supplied yet; HOME-BADGE-* media slots)
};

// Client logos cleared for publication (public/clients). All eight approved by the site owner on 11 December 2026.
// Remove a path here to take a logo off the site without deleting the file.
export const APPROVED_CLIENT_LOGOS = [
  '/clients/client1.webp',
  '/clients/client2.webp',
  '/clients/client3.webp',
  '/clients/client4.webp',
  '/clients/client5.webp',
  '/clients/client6.webp',
  '/clients/client7.webp',
  '/clients/client8.webp',
];

export const isApproved = (key) => CONTENT_APPROVALS[key] === true;
