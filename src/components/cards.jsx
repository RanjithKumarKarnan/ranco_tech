import { ArrowUpRight, Star } from 'lucide-react';
import { Label, MediaFrame } from './ui';
import { cx } from '../lib/cx';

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
export const Stars = ({ rating, size = 14 }) => {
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

export const ReviewCard = ({ review, className, quoteClassName }) => (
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
