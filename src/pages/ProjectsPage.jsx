import { useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { Breadcrumbs, Button, Container, Gate, Label, MediaFrame, RevealHeading, Section, SplitHeading, TagList } from '../components/ui';
import { cx } from '../lib/cx';
import { CtaBand, LogoStrip, StatsSection } from '../components/sections';
import { getProjects, projects } from '../data/content';

const featured = getProjects(['school-of-hepatology', 'bharath-first-school', 'pech-weg']);
const SLIDE_MS = 7000;

// Full-bleed dark hero with three selector cards; the active card's progress bar advances the carousel.
// Autoplay pauses on hover and with the pause control, and is off under prefers-reduced-motion (see .progress-run).
const ProjectsHero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const current = featured[active];
  const running = !paused && !hovered;

  return (
    <section
      className="relative overflow-hidden bg-brand-950 text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {featured.map((p, i) => (
          <img
            key={p.id}
            src={p.image}
            alt=""
            width="1280"
            height="800"
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={cx('absolute inset-0 h-full w-full scale-110 object-cover object-top blur-xl transition-opacity duration-700', i === active ? 'opacity-100' : 'opacity-0')}
          />
        ))}
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <Container className="relative flex min-h-[640px] flex-col justify-end pt-32 pb-8 lg:min-h-[min(864px,63vw)] lg:pt-48">
        <div className="max-w-[768px]">
          <Breadcrumbs items={[{ label: 'Projects' }]} />
          <RevealHeading as="h1" className="t-h1 mt-6">Websites and platforms we’ve built</RevealHeading>
          <p className="t-lead mt-6 max-w-[512px]">
            A selection of recent projects for healthcare institutions, schools, research organisations, local businesses and startups.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <a href={current.url} target="_blank" rel="noopener noreferrer" className="t-label arrow-link hover:text-accent-500">
            Visit {current.title} <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play project carousel' : 'Pause project carousel'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-solid text-white transition-colors hover:bg-white hover:text-solid motion-reduce:hidden"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-3">
          {featured.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Show ${p.title}`}
                className={cx(
                  'relative flex w-full items-center gap-4 overflow-hidden p-4 text-left backdrop-blur-md transition-colors duration-200',
                  i === active ? 'bg-white/20' : 'bg-white/10 hover:bg-white/15',
                )}
              >
                <img src={p.image} alt="" width="96" height="60" loading="lazy" decoding="async" className="h-[60px] w-24 flex-shrink-0 object-cover object-top" />
                <span className="min-w-0">
                  <span className="t-label block text-white/60">{p.category}</span>
                  <span className="mt-1 block truncate text-[16px] leading-5 font-semibold">{p.title}</span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20" aria-hidden="true">
                  {i === active && (
                    <span
                      key={active}
                      className={cx('progress-run block h-full bg-accent-500', !running && 'progress-paused')}
                      style={{ '--progress-duration': `${SLIDE_MS}ms` }}
                      onAnimationEnd={() => setActive((a) => (a + 1) % featured.length)}
                    />
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

const VisitLink = ({ project }) => (
  <a href={project.url} target="_blank" rel="noopener noreferrer" className="t-label arrow-link hover:text-brand-700">
    Visit site <ArrowUpRight size={14} aria-hidden="true" />
    <span className="sr-only">{project.title} (opens in a new tab)</span>
  </a>
);

const slotId = (project) => `PROJECT-${project.id.toUpperCase()}`;

// Story tile: image, mono category, title, services (reference: Customers mosaic)
const StoryTile = ({ project, wide = false, className }) => (
  <article className={cx('reveal group flex flex-col', className)}>
    <MediaFrame id={slotId(project)} zoom style={{ '--ar': wide ? '641 / 314' : '1 / 1' }} />
    <div className="flex flex-grow flex-col items-start pt-5">
      <Label className="text-dim">{project.category}</Label>
      <h3 className="t-h4 mt-3">{project.title}</h3>
      <p className="t-body text-dim mt-3 flex-grow">{project.description}</p>
      <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-3">
        <TagList items={project.services} />
        <VisitLink project={project} />
      </div>
    </div>
  </article>
);

// 649×649 image beside a tinted text panel, alternating sides
const StoryFeature = ({ project, reverse }) => (
  <article className="reveal grid grid-cols-1 gap-4 md:grid-cols-2">
    <div className={cx(reverse && 'md:order-2')}>
      <MediaFrame id={slotId(project)} style={{ '--ar': '1 / 1' }} />
    </div>
    <div className="flex flex-col items-start justify-between gap-10 bg-brand-50 p-8 lg:p-12">
      <div>
        <Label className="text-brand-700">{project.category}</Label>
        <h3 className="t-h3 mt-6">{project.title}</h3>
        <p className="t-body-l text-dim mt-6 max-w-[512px]">{project.description}</p>
      </div>
      <div className="flex flex-col items-start gap-6">
        <TagList items={project.services} />
        <Button href={project.url} variant="solid">
          Visit site <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">{project.title} (opens in a new tab)</span>
        </Button>
      </div>
    </div>
  </article>
);

const ProjectsPage = () => {
  const [a, b, c, ...rest] = projects;

  return (
    <>
      <Gate content="projects">
        <ProjectsHero />

        <Section>
          <SplitHeading label="All projects" title="Every one is live" text="Click through and see for yourself." />
          <div className="mt-16 grid grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {a && <StoryTile project={a} />}
            {b && <StoryTile project={b} />}
            {c && <StoryTile project={c} wide className="sm:col-span-2" />}
          </div>
          <div className="mt-16 grid gap-16 lg:mt-24">
            {rest.map((project, i) => (
              <StoryFeature key={project.id} project={project} reverse={i % 2 === 1} />
            ))}
          </div>
        </Section>
      </Gate>

      <LogoStrip className="section" />
      <StatsSection tone="soft" />

      <CtaBand title="Want results like these?" />
    </>
  );
};

export default ProjectsPage;
