import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Code2,
  Gauge,
  Globe,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Pause,
  Play,
  Plus,
  ShieldCheck,
  Star,
  TestTubeDiagonal,
} from 'lucide-react';
import { Button, Container, Label, MediaFrame, RevealHeading, Section, SplitHeading } from './ui';
import { cx } from '../lib/cx';
import { SITE, STATS } from '../data/site';
import { clientLogos, engineeringPractices, processSteps, trackRecord } from '../data/content';
import { featuredReviews, REVIEW_SUMMARY, reviews } from '../data/reviews';
import { APPROVED_CLIENT_LOGOS, isApproved } from '../data/approvals';
import { submitLead } from '../lib/submitLead';

// Image beside text, 641/641 at 1440 with the text inset ≈72px (reference: Home use cases)
export const AlternatingRow = ({ mediaId, label, title, text, action, reverse = false, tone = 'white' }) => (
  <Section tone={tone}>
    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-4">
      <div className={cx('reveal', reverse && 'md:order-2')}>
        <MediaFrame id={mediaId} />
      </div>
      <div className={cx('flex flex-col items-start lg:pt-0', reverse ? 'md:order-1 md:pr-16 lg:pr-24' : 'md:pl-8 lg:pl-[72px]')}>
        {label && <Label className="mb-6 text-brand-700">{label}</Label>}
        <RevealHeading className="t-h2 max-w-[520px]">{title}</RevealHeading>
        {text && <p className="t-body-l text-dim mt-6 max-w-[512px] lg:mt-24">{text}</p>}
        {action && <div className="mt-8">{action}</div>}
      </div>
    </div>
  </Section>
);

// Columns separated by thin vertical rules: label, large numeral, caption, body (reference: Home claims/results)
const metricBorders = (i, columns) => {
  if (columns === 3) return cx(i > 0 && 'border-t md:border-t-0 md:border-l md:pl-8', 'md:pr-8');
  return cx(
    i > 0 && 'border-t',
    i === 1 && 'sm:border-t-0',
    i % 2 === 1 && 'sm:border-l sm:pl-8',
    'sm:pr-8 lg:border-t-0',
    i > 0 && 'lg:border-l lg:pl-8',
  );
};

export const MetricColumns = ({ items, columns = 3, dark = false, className }) => (
  <ul className={cx('grid grid-cols-1', columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3', className)}>
    {items.map((item, i) => (
      <li
        key={item.key || item.caption || i}
        className={cx('reveal flex flex-col py-8', dark ? 'border-line-dark' : 'border-line', metricBorders(i, columns))}
      >
        {item.label && <p className="t-label text-dim">{item.label}</p>}
        {item.icon ? (
          <item.icon size={56} strokeWidth={1.25} className="mt-6 text-brand-700" aria-hidden="true" />
        ) : (
          <p className={cx('t-numeral mt-6', dark ? 'text-brand-300' : 'text-brand-700')}>{item.value}</p>
        )}
        {item.caption && <p className="t-sub mt-6">{item.caption}</p>}
        {item.text && <p className="t-body text-dim mt-3 max-w-[352px]">{item.text}</p>}
      </li>
    ))}
  </ul>
);

export const ProcessSection = ({ label = 'How we work', title = 'A simple, transparent process', text = 'You always know what’s happening, what’s next and when it will be ready.', tone = 'white' }) => (
  <Section tone={tone}>
    <SplitHeading label={label} title={title} text={text} />
    <MetricColumns
      columns={4}
      className="mt-16 lg:mt-24"
      items={processSteps.map((step, i) => ({ key: step.title, label: `Step 0${i + 1}`, value: `0${i + 1}`, caption: step.title, text: step.text }))}
    />
  </Section>
);

// Headline numbers (src/data/site.js) once verified; until then, the non-numerical track record in content.js
const trackRecordIcons = { live: Globe, reach: MapPin, scope: CalendarCheck, contact: MessageCircle };

export const StatsSection = ({ tone = 'white' }) => {
  const numbers = isApproved('stats');
  return (
    <Section tone={tone}>
      <SplitHeading
        label="Track record"
        title="Our track record"
        text={numbers ? undefined : 'What you can check for yourself before you hire us.'}
      />
      <MetricColumns
        columns={4}
        className="mt-16 lg:mt-24"
        items={
          numbers
            ? STATS.map((s) => ({ key: s.label, label: s.label, value: s.value }))
            : trackRecord.map((item) => ({ ...item, icon: trackRecordIcons[item.key] }))
        }
      />
    </Section>
  );
};

// Square card, #fbfbfb, 32 padding, line icon pinned bottom-left (reference: Home benefit cards)
export const BenefitCard = ({ title, text, icon: Icon, to, dark = false, children }) => {
  const body = (
    <>
      <div>
        <h3 className="text-[16px] leading-5 font-bold">{title}</h3>
        {text && <p className="t-body text-dim mt-3">{text}</p>}
      </div>
      {children}
      {Icon && <Icon size={28} strokeWidth={1.4} className={cx('mt-10', dark ? 'text-white' : 'text-brand-700')} aria-hidden="true" />}
    </>
  );
  const classes = cx(
    'reveal group flex min-h-[260px] flex-col justify-between p-8 transition-colors duration-200 lg:min-h-[300px]',
    dark ? 'bg-brand-700 text-white' : 'bg-surface-1 text-ink',
    to && !dark && 'hover:bg-surface-3',
  );
  return to ? <Link to={to} className={classes}>{body}</Link> : <div className={classes}>{body}</div>;
};

// 4-up, 2×2 on tablets, 1 column on phones
export const CardGrid = ({ children, columns = 4, className }) => (
  <div className={cx('grid grid-cols-1 gap-4 sm:grid-cols-2', columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3', className)}>
    {children}
  </div>
);

// Project media card (3-up, gap 8)
export const ProjectCard = ({ project, headingLevel: Heading = 'h3' }) => (
  <article className="reveal group flex flex-col">
    <a href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
      <MediaFrame id={`PROJECT-${project.id.toUpperCase()}`} zoom style={{ '--ar': '4 / 3' }} />
    </a>
    <div className="flex flex-grow flex-col pt-6 pr-6">
      <Label className="text-dim">{project.category}</Label>
      <Heading className="t-h4 mt-3">{project.title}</Heading>
      <p className="t-body text-dim mt-3 flex-grow">{project.description}</p>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="t-label arrow-link mt-6 self-start hover:text-brand-700">
        Visit site <ArrowUpRight size={14} aria-hidden="true" />
        <span className="sr-only">{project.title} (opens in a new tab)</span>
      </a>
    </div>
  </article>
);

// Five stars filled to the exact rating (4.7 fills 94% of the row)
const Stars = ({ rating, size = 14 }) => {
  const row = (filled) => (
    <span className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} strokeWidth={1.4} className={cx('flex-shrink-0', filled && 'fill-current')} aria-hidden="true" />
      ))}
    </span>
  );
  return (
    <span className="relative inline-flex text-accent-500" role="img" aria-label={`${rating} out of 5 stars`}>
      {row(false)}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>{row(true)}</span>
    </span>
  );
};

// The initial sits underneath, so it shows if there is no photo or the photo fails to load
const Avatar = ({ name, src }) => (
  <span className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-[18px] font-semibold text-brand-700 uppercase" aria-hidden="true">
    {name[0]}
    {src && <img src={src} alt="" width="48" height="48" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />}
  </span>
);

const ReviewCard = ({ review, className, quoteClassName }) => (
  <figure className={cx('flex flex-col rounded-[12px] border border-white/10 bg-white/5 p-6 text-white transition-colors duration-200 hover:border-accent-500/60', className)}>
    <figcaption className="flex items-center gap-4">
      <Avatar name={review.name} src={review.avatar} />
      <span className="min-w-0">
        <span className="block truncate text-[16px] leading-5 font-semibold text-accent-500">{review.name}</span>
        <span className="t-label text-dim mt-1 block">{review.country}</span>
      </span>
    </figcaption>
    <p className="mt-5 flex items-center gap-2">
      <Stars rating={review.rating} />
      <span className="t-label" aria-hidden="true">{review.rating}</span>
    </p>
    <blockquote className={cx('t-body mt-4 text-white/90', quoteClassName)} lang={review.lang}>
      <p className="break-words">{review.text}</p>
    </blockquote>
  </figure>
);

// Masonry columns, so short and long reviews pack without gaps
export const ReviewGrid = ({ items }) => (
  <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
    {items.map((review) => (
      <div key={review.id} className="mb-4 break-inside-avoid">
        <ReviewCard review={review} />
      </div>
    ))}
  </div>
);

const SLIDE_INTERVAL_MS = 3500;
const roundButton = 'flex h-10 w-10 items-center justify-center rounded-full border transition-colors';
const roundButtonTones = {
  light: 'border-line text-ink hover:border-ink',
  dark: 'border-white/25 text-white hover:border-accent-500 hover:text-accent-500',
};

// Distance from one card to the next, including the gap
const getStep = (track) => track.children[1].offsetLeft - track.children[0].offsetLeft;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scrolls one card forward (1) or back (-1), looping at either end
const moveTrack = (track, direction) => {
  const end = track.scrollWidth - track.clientWidth;
  let left = track.scrollLeft + direction * getStep(track);
  if (direction > 0 && track.scrollLeft >= end - 2) left = 0;
  if (direction < 0 && track.scrollLeft <= 2) left = end;
  const jump = Math.abs(left - track.scrollLeft) > track.clientWidth; // wrapping round: don't rewind through every card
  track.scrollTo({ left, behavior: jump || prefersReducedMotion() ? 'instant' : 'smooth' });
};

// Advances one card at a time and loops. It waits while the pointer or keyboard focus is on it, and never
// starts by itself for visitors who prefer reduced motion. Swiping and trackpad scrolling work natively.
const Carousel = ({ items, renderItem, label, noun, itemClassName, dark = false }) => {
  const button = cx(roundButton, roundButtonTones[dark ? 'dark' : 'light']);
  const trackRef = useRef(null);
  const [range, setRange] = useState(null); // cards in view, known once mounted
  const [playing, setPlaying] = useState(true);
  const [engaged, setEngaged] = useState(false);

  useEffect(() => {
    if (!playing || engaged || prefersReducedMotion()) return;
    const timer = setInterval(() => moveTrack(trackRef.current, 1), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [playing, engaged]);

  const updateRange = () => {
    const track = trackRef.current;
    const step = getStep(track);
    const first = Math.round(track.scrollLeft / step) + 1;
    const last = first + Math.max(1, Math.round(track.clientWidth / step)) - 1;
    setRange(last > first ? `${first}–${last}` : `${first}`);
  };

  useEffect(() => {
    updateRange();
    window.addEventListener('resize', updateRange);
    return () => window.removeEventListener('resize', updateRange);
  }, []);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        onScroll={updateRange}
        onPointerEnter={() => setEngaged(true)}
        onPointerLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={() => setEngaged(false)}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none]"
      >
        {items.map((item) => (
          <li key={item.id} className={cx('flex-shrink-0 basis-[85%] snap-start sm:basis-[calc((100%-16px)/2)] lg:basis-[calc((100%-32px)/3)]', itemClassName)}>
            {renderItem(item)}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="t-label text-dim">
          {range ? `${range} of ` : ''}{items.length} {noun}s
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => moveTrack(trackRef.current, -1)} className={button} aria-label={`Previous ${noun}`}>
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPlaying((p) => !p)} className={cx(button, 'motion-reduce:hidden')} aria-label={playing ? `Pause ${noun}s` : `Play ${noun}s`}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => moveTrack(trackRef.current, 1)} className={button} aria-label={`Next ${noun}`}>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProjectCarousel = ({ items }) => (
  <Carousel items={items} label="Selected work" noun="project" renderItem={(project) => <ProjectCard project={project} />} />
);

export const ReviewCarousel = ({ items }) => (
  <Carousel
    items={items}
    label="Client reviews"
    noun="review"
    dark
    itemClassName="h-[420px]"
    renderItem={(review) => <ReviewCard review={review} className="h-full" quoteClassName="min-h-0 flex-1 overflow-y-auto pb-8 [mask-image:linear-gradient(black_80%,transparent)]" />}
  />
);

// Home carousel: every review, starting with the three detailed ones
const carouselReviews = [...featuredReviews, ...reviews.filter((r) => !featuredReviews.includes(r))];

// Overall rating and review count, shown beside the section heading
export const RatingSummary = () => (
  <div className="flex items-center gap-5">
    <p className="t-numeral text-accent-500">{REVIEW_SUMMARY.rating}</p>
    <div>
      <Stars rating={Number(REVIEW_SUMMARY.rating)} size={20} />
      <p className="t-sub mt-2 whitespace-nowrap">{REVIEW_SUMMARY.count} reviews on Fiverr</p>
    </div>
  </div>
);

// Shown while the quotes are unapproved: where a visitor can check client feedback for themselves
const reviewRoutes = [
  { key: 'fiverr', label: 'Public reviews', title: 'Read our reviews on Fiverr', text: 'Feedback from clients who completed orders with us, on our public Fiverr profile.', cta: 'Open profile', href: SITE.socials.fiverr, icon: Star },
  { key: 'work', label: 'Live work', title: 'Visit sites we’ve built', text: 'Each project on our work page links to the live website.', cta: 'See our work', to: '/projects', icon: Globe },
  { key: 'ask', label: 'Free consultation', title: 'Ask us directly', text: 'Bring your questions to a free consultation before you commit to anything.', cta: 'Book a call', to: '/contact', icon: MessageCircle },
];

const ReviewRoutes = () => (
  <ul className="grid grid-cols-1 md:grid-cols-3">
    {reviewRoutes.map(({ key, label, title, text, cta, href, to, icon: Icon }, i) => {
      const external = Boolean(href);
      const Tag = external ? 'a' : Link;
      const linkProps = external ? { href, target: '_blank', rel: 'noopener noreferrer' } : { to };
      return (
        <li key={key} className={cx('reveal border-line', metricBorders(i, 3))}>
          <Tag {...linkProps} className="group flex h-full flex-col py-8">
            <p className="t-label text-dim">{label}</p>
            <Icon size={40} strokeWidth={1.25} className="mt-6 text-brand-700" aria-hidden="true" />
            <p className="t-sub mt-6 group-hover:text-brand-700">{title}</p>
            <p className="t-body text-dim mt-3 max-w-[352px] flex-grow">{text}</p>
            <span className="t-label arrow-link mt-8 self-start group-hover:text-brand-700">
              {cta}
              {external ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </span>
          </Tag>
        </li>
      );
    })}
  </ul>
);

// Approved: logo-green band with the overall rating and review cards (a carousel of all of them on Home, a full grid on /testimonials). Otherwise: the review routes above.
export const TestimonialsSection = ({ all = false, title = 'What clients say after working with us', tone = 'white', className }) => {
  const approved = isApproved('testimonials');
  const action = approved && (all ? (
    <Button href={SITE.socials.fiverr} variant={approved ? 'ghost-light' : 'outline'}>Reviews on Fiverr <ArrowUpRight size={16} aria-hidden="true" /></Button>
  ) : (
    <Button to="/testimonials" variant="ghost-light">View all {REVIEW_SUMMARY.count} reviews <ArrowRight size={16} aria-hidden="true" /></Button>
  ));
  return (
    <Section tone={approved ? 'brand-dark' : tone} className={className}>
      <SplitHeading
        labelClassName={approved ? 'text-accent-500' : undefined}
        label="Client reviews"
        title={title}
        text={approved ? <RatingSummary /> : 'We keep client feedback where you can verify it: on our public Fiverr profile, attached to completed orders.'}
        action={action}
      />
      <div className="mt-16 lg:mt-24">
        {!approved ? <ReviewRoutes /> : all ? <ReviewGrid items={reviews} /> : <ReviewCarousel items={carouselReviews} />}
      </div>
    </Section>
  );
};

// Mono label + client logos (reference: Home logo strip). Every cleared logo in APPROVED_CLIENT_LOGOS, original colours,
// in equal-height slots with object-fit: contain. One row on desktop, 4 columns on tablet, 2 on phones.
export const LogoStrip = ({ className = 'pb-16 lg:pb-24' }) => {
  const logos = clientLogos.filter((logo) => APPROVED_CLIENT_LOGOS.includes(logo.src));
  if (!logos.length) return null;
  return (
    <section className={cx('bg-white', className)} aria-label="Trusted by our clients">
      {/* Label beside the row from 1440 (reference); above it below that */}
      <Container className="grid grid-cols-1 items-center gap-8 min-[1440px]:grid-cols-12 min-[1440px]:gap-x-8">
        <Label className="text-dim min-[1440px]:col-span-2">Trusted by our clients</Label>
        <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-8 md:grid-cols-4 lg:flex lg:justify-between lg:gap-x-6 min-[1440px]:col-span-10">
          {logos.map((logo) => (
            <li key={logo.src} className="flex h-16 items-center justify-center lg:h-[72px]">
              <img
                src={logo.src}
                alt={logo.name ? `${logo.name} logo` : 'Client logo'}
                width={logo.w}
                height={logo.h}
                loading="lazy"
                decoding="async"
                className="h-full w-auto max-w-full object-contain opacity-90 transition-opacity duration-200 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

// Outlined squares with a line icon (reference: Home trust badges, 203×122 at 1440, growing with the text).
// Certification badges (HOME-BADGE-* slots) appear in a row below only once trustBadges is approved.
const practiceIcons = {
  security: ShieldCheck,
  quality: Code2,
  responsive: MonitorSmartphone,
  performance: Gauge,
  accessibility: Accessibility,
  reliability: TestTubeDiagonal,
};

export const StandardsSection = ({ tone = 'white' }) => (
  <Section tone={tone}>
    <SplitHeading
      label="Standards"
      size="h1"
      title="Standards we work to"
      text="How every project is built. Practices are part of our standard process; objectives are what we aim for in each design."
    />
    <ul className="mt-16 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:grid-cols-3 lg:mt-24 xl:grid-cols-6">
      {engineeringPractices.map(({ key, title, text, status }) => {
        const Icon = practiceIcons[key];
        return (
          <li key={key} className="reveal flex min-h-[122px] flex-col border border-line p-5 transition-colors duration-200 hover:border-ink">
            <Icon size={28} strokeWidth={1.4} className="text-brand-700" aria-hidden="true" />
            <h3 className="mt-8 text-[16px] leading-5 font-bold">{title}</h3>
            <p className="text-dim mt-2 flex-grow text-[14px] leading-5">{text}</p>
            <p className={cx('t-label mt-6', status === 'objective' ? 'text-accent-700' : 'text-dim')}>
              {status === 'objective' ? 'Objective' : 'Practice'}
            </p>
          </li>
        );
      })}
    </ul>
    {isApproved('trustBadges') && (
      <div className="mt-16 lg:mt-24">
        <Label className="text-dim">Certifications</Label>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n} className="border border-line p-3">
              <MediaFrame id={`HOME-BADGE-${n}`} className="!bg-transparent" />
            </li>
          ))}
        </ul>
      </div>
    )}
  </Section>
);

// Square accordion rows with hairlines; native <details> keeps answers in the HTML and works without JS
export const FaqList = ({ items, className }) => (
  <div className={cx('border-t border-line', className)}>
    {items.map(({ q, a }) => (
      <details key={q} className="accordion group border-b border-line">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left">
          <h3 className="text-[18px] leading-6 font-semibold lg:text-[20px]">{q}</h3>
          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-200 group-open:rotate-45 group-hover:border-ink">
            <Plus size={14} strokeWidth={2} aria-hidden="true" />
          </span>
        </summary>
        <p className="t-prose text-dim max-w-[757px] pr-12 pb-6">{a}</p>
      </details>
    ))}
  </div>
);

export const FaqSection = ({ items, title = 'Questions, answered', text, action, tone = 'white' }) => (
  <Section tone={tone}>
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
      <div className="flex flex-col items-start gap-6 lg:col-span-4">
        <Label>FAQ</Label>
        <RevealHeading className="t-h2">{title}</RevealHeading>
        {text && <p className="t-body text-dim max-w-[411px]">{text}</p>}
        {action}
      </div>
      <FaqList items={items} className="lg:col-span-7 lg:col-start-6" />
    </div>
  </Section>
);

// Plain list rows with hairlines and a trailing arrow (reference: About list rows)
export const LinkRows = ({ items, columns = 2 }) => (
  <ul className={cx('grid grid-cols-1 gap-x-8 border-t border-line', columns === 2 && 'md:grid-cols-2')}>
    {items.map((item) => (
      <li key={item.to} className="border-b border-line">
        <Link to={item.to} className="group flex items-center justify-between gap-4 py-5">
          <span className="flex items-center gap-4">
            {item.icon && <item.icon size={18} strokeWidth={1.6} className="text-brand-700" aria-hidden="true" />}
            <span className="text-[18px] font-semibold">{item.label}</span>
          </span>
          <span className="arrow-link"><ArrowRight size={18} aria-hidden="true" /></span>
        </Link>
      </li>
    ))}
  </ul>
);

const ctaDefaults = {
  title: 'Have a project in mind?',
  text: 'Tell us what you’re building. You’ll get a clear plan, timeline and free quote. We reply during business hours, Monday to Saturday.',
};

const CtaActions = ({ dark = false }) => (
  <div className="flex flex-wrap gap-2">
    <Button to="/contact" variant={dark ? 'light' : 'solid'}>
      Get a free quote <ArrowRight size={16} aria-hidden="true" />
    </Button>
    <Button href={SITE.whatsappHref} variant={dark ? 'ghost-light' : 'outline'}>
      <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
    </Button>
  </div>
);

// Centered closing band on #f5f5f5 (reference: Home email CTA / post CTA)
export const CtaBand = ({ title = ctaDefaults.title, text = ctaDefaults.text, tone = 'soft' }) => (
  <Section tone={tone}>
    <div className="mx-auto flex max-w-[736px] flex-col items-center text-center">
      <RevealHeading className="t-h2">{title}</RevealHeading>
      <p className="t-body text-dim mt-6 max-w-[672px]">{text}</p>
      <div className="mt-8"><CtaActions /></div>
    </div>
  </Section>
);

// 50/50 split: text in the container's left half, media flush to the viewport edge on the right half.
// minHeight keeps the media at its ratio (e.g. 4:3 over half the width = 37.5vw).
export const FlushSplit = ({ mediaId, minHeight, className, contentClassName, children }) => (
  <section className={cx('relative', className)}>
    <Container className="grid grid-cols-1 md:grid-cols-2">
      <div className={cx('flex flex-col md:min-h-[var(--flush-min)] md:pr-16', contentClassName)} style={{ '--flush-min': minHeight }}>
        {children}
      </div>
    </Container>
    <MediaFrame id={mediaId} className="md:!absolute md:inset-y-0 md:right-0 md:w-1/2 md:!aspect-auto" />
  </section>
);

// Brand colour split CTA with a 4:3 image (reference: Meet Computer closing CTA, 712/712)
export const SplitCta = ({ mediaId, title = ctaDefaults.title, text = ctaDefaults.text }) => (
  <FlushSplit mediaId={mediaId} minHeight="37.5vw" className="bg-brand-700 text-white" contentClassName="justify-between gap-12 py-16 lg:py-24">
    <RevealHeading className="t-h2 max-w-[560px]">{title}</RevealHeading>
    <div className="flex flex-col items-start gap-8">
      <p className="t-body-l max-w-[512px] text-white/75">{text}</p>
      <CtaActions dark />
    </div>
  </FlushSplit>
);

// Newsletter: pill field 448×48 with an inset button (reference: Home email CTA)
export const EmailCapture = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead({ email, source: 'newsletter' }, 'New Newsletter Subscriber — RanCoTech Website');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return <p className="t-body mt-8" role="status">Thanks for subscribing — we’ll be in touch.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 w-full max-w-[448px]">
      <div className="flex h-12 items-center rounded-full border border-line bg-white pr-1 pl-6 focus-within:border-ink">
        <div className="flex min-w-0 flex-1 flex-col text-left">
          <label htmlFor="newsletter-email" className="font-mono text-[10px] leading-3 tracking-[0.5px] text-muted uppercase">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full bg-transparent text-[15px] leading-5 outline-none placeholder:text-muted"
          />
        </div>
        <button type="submit" disabled={status === 'loading'} className="pill pill-solid w-[143px] flex-shrink-0 disabled:opacity-60">
          {status === 'loading' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      <p className="t-small text-dim mt-3" role={status === 'error' ? 'alert' : undefined}>
        {status === 'error' ? `Something went wrong. Please try again or email ${SITE.email}.` : 'No spam. Every email lets you unsubscribe.'}
      </p>
    </form>
  );
};

export const NewsletterBand = () => (
  <Section tone="soft">
    <div className="mx-auto flex max-w-[736px] flex-col items-center text-center">
      <Label className="mb-6">Newsletter</Label>
      <RevealHeading className="t-h2">Stay updated</RevealHeading>
      <p className="t-body text-dim mt-6 max-w-[672px]">Occasional tips on websites, apps and growing your business online.</p>
      <EmailCapture />
    </div>
  </Section>
);
