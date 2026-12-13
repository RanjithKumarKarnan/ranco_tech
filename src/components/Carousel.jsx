'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { ProjectCard, ReviewCard } from './cards';
import { cx } from '../lib/cx';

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
