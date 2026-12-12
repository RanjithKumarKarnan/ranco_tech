import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { getMedia } from '../data/media';
import { isApproved } from '../data/approvals';
import { cx } from '../lib/cx';

export const Container = ({ as: Tag = 'div', className, children, ...rest }) => (
  <Tag className={cx('shell', className)} {...rest}>{children}</Tag>
);

// Flat section tones (reference section 5). Colour changes are hard edges.
const tones = {
  white: 'bg-white text-ink',
  soft: 'bg-surface-2 text-ink',
  grey: 'bg-surface-3 text-ink',
  warm: 'bg-surface-warm text-ink',
  dark: 'bg-surface-dark text-white',
  black: 'bg-solid text-white',
  brand: 'bg-brand-700 text-white',
  'brand-tint': 'bg-brand-100 text-ink',
  'brand-pale': 'bg-brand-50 text-ink',
  'accent-tint': 'bg-accent-100 text-ink',
  'brand-dark': 'bg-brand-900 text-white',
};

export const Section = ({ tone = 'white', pad = 'default', id, className, containerClassName, children, ...rest }) => (
  <section
    id={id}
    className={cx(tones[tone], pad === 'default' && 'section', pad === 'compact' && 'section-compact', className)}
    {...rest}
  >
    <Container className={containerClassName}>{children}</Container>
  </section>
);

export const Label = ({ as: Tag = 'p', className, children }) => (
  <Tag className={cx('t-label', className)}>{children}</Tag>
);

// Breadcrumb trail, set as a mono label above page titles
export const Breadcrumbs = ({ items, className }) => (
  <nav aria-label="Breadcrumb" className={cx('t-label', className)}>
    <ol className="flex flex-wrap items-center gap-2">
      <li><Link to="/" className="opacity-60 hover:opacity-100">Home</Link></li>
      {items.map((item, i) => (
        <li key={item.label} className="flex items-center gap-2">
          <span aria-hidden="true" className="opacity-40">/</span>
          {i === items.length - 1 || !item.to ? (
            <span aria-current="page">{item.label}</span>
          ) : (
            <Link to={item.to} className="opacity-60 hover:opacity-100">{item.label}</Link>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

// Heading whose words rise into place when it scrolls into view (see .reveal-words in index.css)
export const RevealHeading = ({ as: Tag = 'h2', className, children, ...rest }) => {
  if (typeof children !== 'string') return <Tag className={className} {...rest}>{children}</Tag>;
  const words = children.split(' ');
  return (
    <Tag className={cx('reveal-words', className)} {...rest}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="w"><span style={{ '--i': i }}>{word}</span></span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
};

const headingSizes = { display: 't-display', h1: 't-h1', 'h2-lg': 't-h2-lg', h2: 't-h2', h3: 't-h3' };

// Split heading: title on columns 1–8, supporting text and action from column 9 (reference section 4, rule 2)
export const SplitHeading = ({
  label,
  title,
  as = 'h2',
  size = 'h2-lg',
  text,
  action,
  className,
  titleClassName,
  asideClassName,
  labelClassName,
}) => (
  <div className={cx('grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8', className)}>
    {label && (typeof label === 'string' ? <Label className={cx('lg:col-span-12', labelClassName)}>{label}</Label> : <div className="lg:col-span-12">{label}</div>)}
    <RevealHeading as={as} className={cx(headingSizes[size], 'max-w-[768px] lg:col-span-8', titleClassName)}>
      {title}
    </RevealHeading>
    {(text || action) && (
      <div className={cx('flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9 lg:pt-3', asideClassName)}>
        {text && (typeof text === 'string' ? <p className="t-lead max-w-[411px]">{text}</p> : text)}
        {action}
      </div>
    )}
  </div>
);

const pillVariants = {
  solid: 'pill-solid',
  outline: 'pill-outline',
  'solid-accent': 'pill-solid pill-accent-hover',
  'outline-accent': 'pill-outline pill-accent-hover',
  light: 'pill-light',
  'ghost-light': 'pill-ghost-light',
};

// Pill button: router <Link> for internal paths, <a> for external/tel/mailto, <button> otherwise
export const Button = ({ to, href, variant = 'solid', size, className, children, ...rest }) => {
  const classes = cx('pill', size === 'sm' && 'pill-sm', pillVariants[variant], className);
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  if (href) {
    const external = href.startsWith('http');
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return <button type="button" className={classes} {...rest}>{children}</button>;
};

// Media slot from the registry (src/data/media.js): a real image when supplied, otherwise a sized placeholder
export const MediaFrame = ({ id, src: srcOverride, alt: altOverride, dark = false, rounded, zoom = false, className, style, children }) => {
  const m = getMedia(id) || { id, ratio: '16 / 9', w: 1600, h: 900 };
  const src = srcOverride ?? m.src;
  const alt = altOverride ?? m.alt;
  const radius = rounded ?? m.radius;
  return (
    <div
      className={cx('media', zoom && 'media-zoom', dark && '!bg-placeholder-dark', className)}
      style={{
        '--ar': m.ratio,
        ...(m.mobile ? { '--ar-m': `${m.mobile.w} / ${m.mobile.h}` } : {}),
        ...(radius ? { borderRadius: radius } : {}),
        ...style,
      }}
    >
      {src ? (
        <picture className="contents">
          {/* Separate art direction below 768px (matches the --ar-m switch in .media) */}
          {m.mobileSrc && !srcOverride && <source media="(max-width: 767px)" srcSet={m.mobileSrc} width={m.mobile.w} height={m.mobile.h} />}
          <img
            src={src}
            alt={alt}
            width={m.w}
            height={m.h}
            loading={m.priority ? 'eager' : 'lazy'}
            decoding="async"
            {...(m.priority ? { fetchPriority: 'high' } : {})}
            style={{ width: '100%', height: '100%', objectFit: m.fit, objectPosition: m.position || 'center' }}
          />
        </picture>
      ) : (
        <div className={cx('absolute inset-0 flex items-center justify-center p-4 text-center', dark ? 'text-white/50' : 'text-ink/45')} aria-hidden="true">
          <span className="t-label">
            {m.id}
            <span className="mt-1 block opacity-70">{m.w}×{m.h}</span>
          </span>
        </div>
      )}
      {children}
    </div>
  );
};

export const CheckList = ({ items, className, dark = false }) => (
  <ul className={cx('grid gap-4', className)}>
    {items.map((item) => (
      <li key={item} className="t-body flex items-start gap-3">
        <Check size={16} strokeWidth={2.5} className={cx('mt-0.5 flex-shrink-0', dark ? 'text-brand-300' : 'text-brand-700')} aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const TagList = ({ items, className, dark = false }) => (
  <ul className={cx('flex flex-wrap gap-2', className)}>
    {items.map((item) => (
      <li
        key={item}
        className={cx(
          't-label rounded-full px-3 py-1.5',
          dark ? 'bg-white/10 text-white' : 'bg-brand-50 text-brand-700',
        )}
      >
        {item}
      </li>
    ))}
  </ul>
);

// Wraps evidence-dependent content (src/data/approvals.js): approved content renders, otherwise the fallback.
// Development and production render the same thing.
export const Gate = ({ content, children, fallback = null }) => (isApproved(content) ? children : fallback);

const heroTones = {
  white: 'bg-white text-ink',
  'brand-tint': 'bg-brand-100 text-ink',
  'brand-pale': 'bg-brand-50 text-ink',
  'accent-tint': 'bg-accent-100 text-ink',
  grey: 'bg-surface-3 text-ink',
};

// Split page header (reference section 7): label, headline on columns 1–8, lead and actions from column 9.
// `children` render below inside the same colour field (e.g. hero media flush with its bottom edge).
export const PageHero = ({ tone = 'white', breadcrumbs, label, title, lead, actions, size = 'h1', children, className }) => (
  <section className={cx(heroTones[tone], 'pt-32 lg:pt-40', children ? 'pb-0' : 'pb-16', tone !== 'white' && 'lg:pt-48', className)}>
    <Container>
      <SplitHeading
        label={breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : label}
        as="h1"
        size={size}
        title={title}
        text={lead}
        action={actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      />
    </Container>
    {children && <div className="mt-16 lg:mt-24">{children}</div>}
  </section>
);
