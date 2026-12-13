import { SITE } from '../data/site';
import { services, getService } from '../data/services';
import { faqs } from '../data/content';

const OG_IMAGE = `${SITE.url}/og-image.png`;

const organization = {
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/favicon.png`,
  image: OG_IMAGE,
  description: 'RanCoTech is a web, mobile app and software development company in Trichy, India, serving businesses worldwide.',
  email: SITE.email,
  telephone: SITE.phone.replace(/\s/g, ''),
  foundingDate: String(SITE.foundingYear),
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: 'IN',
  },
  areaServed: 'Worldwide',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
  sameAs: Object.values(SITE.socials),
};

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE.url}${item.path === '/' ? '' : item.path}`,
  })),
});

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

const pages = {
  '/': {
    title: 'Web & App Development Company in India | RanCoTech',
    description:
      'RanCoTech builds fast, SEO-ready websites, mobile apps and custom software for businesses in India and worldwide. Get a free quote.',
    schema: [
      organization,
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { '@id': `${SITE.url}/#organization` } },
    ],
  },
  '/services': {
    title: 'Web, App & Software Development Services | RanCoTech',
    description:
      'Website development, mobile apps, e-commerce, custom software, UI/UX design, SEO and hosting — every digital service your business needs, from one team.',
    trail: [{ name: 'Services', path: '/services' }],
  },
  '/projects': {
    title: 'Our Work — Website & App Projects | RanCoTech',
    description:
      'See websites RanCoTech has designed and built for advisory, engineering, research, medical, retail and service businesses.',
    trail: [{ name: 'Projects', path: '/projects' }],
  },
  '/about': {
    title: 'About RanCoTech — Software Company in Trichy, India',
    description:
      'RanCoTech is a web and app development company based in Trichy, Tamil Nadu, delivering websites, apps and software for clients in India and abroad since 2022.',
    trail: [{ name: 'About', path: '/about' }],
  },
  '/testimonials': {
    title: 'Client Reviews & Testimonials | RanCoTech',
    description:
      'Read all 63 client reviews of RanCoTech from Fiverr, rated 4.9 out of 5, and see the live websites we have built.',
    trail: [{ name: 'Reviews', path: '/testimonials' }],
  },
  '/faq': {
    title: 'FAQ — Website & App Development Questions | RanCoTech',
    description:
      'Answers to common questions about website and app development costs, timelines, technologies, SEO and support at RanCoTech.',
    trail: [{ name: 'FAQ', path: '/faq' }],
    schema: [faqPage(faqs)],
  },
  '/contact': {
    title: 'Contact RanCoTech — Get a Free Quote',
    description:
      'Tell us about your website, app or software project and get a free quote. We reply during business hours, Monday to Saturday. Call or WhatsApp +91 93616 60714.',
    trail: [{ name: 'Contact', path: '/contact' }],
    schema: [organization],
  },
  '/privacy-policy': {
    title: 'Privacy Policy | RanCoTech',
    description: 'How RanCoTech collects, uses and protects the personal information you share through our website.',
    trail: [{ name: 'Privacy Policy', path: '/privacy-policy' }],
  },
  '/terms': {
    title: 'Terms of Service | RanCoTech',
    description: 'The terms that apply to your use of the RanCoTech website.',
    trail: [{ name: 'Terms of Service', path: '/terms' }],
  },
};

const notFound = {
  title: 'Page Not Found | RanCoTech',
  description: 'The page you are looking for does not exist.',
  noindex: true,
};

export const getPageMeta = (pathname) => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const service = getService(serviceMatch[1]);
    if (!service) return { ...notFound, path };
    return {
      path,
      title: service.metaTitle,
      description: service.metaDescription,
      schema: [
        {
          '@type': 'Service',
          name: service.name,
          serviceType: service.name,
          description: service.metaDescription,
          url: `${SITE.url}${path}`,
          provider: { '@id': `${SITE.url}/#organization`, '@type': 'ProfessionalService', name: SITE.name },
          areaServed: 'Worldwide',
        },
        breadcrumbs([{ name: 'Services', path: '/services' }, { name: service.name, path }]),
        faqPage(service.faqs),
      ],
    };
  }

  const page = pages[path];
  if (!page) return { ...notFound, path };
  return {
    path,
    title: page.title,
    description: page.description,
    schema: [...(page.schema || []), ...(page.trail ? [breadcrumbs(page.trail)] : [])],
  };
};

export const routes = [...Object.keys(pages), ...services.map((s) => `/services/${s.slug}`)];

// Next.js metadata for a route; rendered into <head> on the server and kept current during navigation
export const toMetadata = (pathname) => {
  const meta = getPageMeta(pathname);
  const url = `${SITE.url}${meta.path === '/' ? '/' : meta.path}`;
  return {
    title: meta.title,
    description: meta.description,
    robots: meta.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large',
    ...(meta.noindex ? {} : { alternates: { canonical: url } }),
    openGraph: {
      type: 'website',
      url,
      title: meta.title,
      description: meta.description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
      siteName: SITE.name,
      locale: 'en_US',
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [OG_IMAGE] },
  };
};
