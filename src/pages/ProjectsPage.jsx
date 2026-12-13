import { ArrowUpRight } from 'lucide-react';
import { Button, Container, Gate, Label, MediaFrame, PageHero, TagList } from '../components/ui';
import { cx } from '../lib/cx';
import { CtaBand, LogoStrip, StatsSection } from '../components/sections';
import { projects } from '../data/content';

// One project per row, in the order of src/data/content.js, with the artwork alternating sides
const ProjectRow = ({ project, index }) => (
  <article className="reveal grid grid-cols-1 items-center gap-8 border-t border-line py-12 md:grid-cols-12 lg:py-20">
    <div className={cx('md:col-span-7', index % 2 === 1 && 'md:order-2 md:col-start-6')}>
      <MediaFrame id={`PROJECT-${project.id.toUpperCase()}`} zoom style={{ '--ar': '4 / 3' }} />
    </div>
    <div className={cx('flex flex-col items-start md:col-span-4', index % 2 === 1 ? 'md:order-1 md:col-start-1 md:row-start-1' : 'md:col-start-9')}>
      <p className="t-numeral text-brand-700">{String(index + 1).padStart(2, '0')}</p>
      <Label className="text-dim mt-6">{project.category}</Label>
      <h2 className="t-h3 mt-3">{project.title}</h2>
      <p className="t-body-l text-dim mt-4">{project.description}</p>
      <TagList items={project.services} className="mt-6" />
      <Button href={project.url} variant="outline" className="mt-6">
        Visit website <ArrowUpRight size={16} aria-hidden="true" />
        <span className="sr-only">{project.title} (opens in a new tab)</span>
      </Button>
    </div>
  </article>
);

const ProjectsPage = () => (
  <>
    <PageHero
      tone="brand-pale"
      breadcrumbs={[{ label: 'Projects' }]}
      title="Websites we’ve built"
      lead="Every one is live. Open any project and see it for yourself."
    />

    <Gate content="projects">
      <Container className="py-8 lg:py-12">
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </Container>
    </Gate>

    <LogoStrip className="section" />
    <StatsSection tone="soft" />
    <CtaBand title="Want results like these?" />
  </>
);

export default ProjectsPage;
