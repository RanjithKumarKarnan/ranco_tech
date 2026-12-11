import { useParams } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Breadcrumbs, Button, CheckList, Container, Gate, Label, MediaFrame, RevealHeading, Section, SplitHeading, TagList } from '../components/ui';
import { BenefitCard, CardGrid, FaqSection, LinkRows, ProcessSection, ProjectCard, SplitCta } from '../components/sections';
import { getService, services } from '../data/services';
import { getProjects } from '../data/content';
import { SITE } from '../data/site';
import NotFoundPage from './NotFoundPage';

// Service template (reference: Product / Use case pages)
const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundPage />;

  const key = service.slug.toUpperCase();
  const projects = getProjects(service.projects);
  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero: text left, 1:1 media right (633×633 at 1440) */}
      <section className="bg-brand-100 pt-32 pb-16 lg:pt-48 lg:pb-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="flex flex-col items-start lg:col-span-6 lg:pr-8">
            <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: service.name }]} />
            <RevealHeading as="h1" className="t-h1 mt-6">{service.h1}</RevealHeading>
            <p className="t-lead mt-8 max-w-[512px]">{service.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <Button to="/contact" variant="solid-accent">Get a free quote <ArrowRight size={16} aria-hidden="true" /></Button>
              <Button href={SITE.whatsappHref} variant="outline-accent"><MessageCircle size={16} aria-hidden="true" /> WhatsApp us</Button>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <MediaFrame id={`SERVICE-${key}-HERO`} />
          </div>
        </Container>
      </section>

      {/* Offerings */}
      <Section>
        <SplitHeading label="What we offer" title={`Our ${service.name.toLowerCase()} services`} text={service.summary} />
        <CardGrid columns={3} className="mt-16 lg:mt-24">
          {service.offerings.map((item) => (
            <BenefitCard key={item.title} title={item.title} text={item.text} icon={service.icon} />
          ))}
        </CardGrid>
      </Section>

      {/* What's included: dark band with feature media */}
      <Section tone="dark">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-7">
            <Label className="text-brand-300">What’s included</Label>
            <RevealHeading className="t-h2-lg mt-6">{`Every ${service.name.toLowerCase()} project comes with`}</RevealHeading>
          </div>
          <CheckList dark items={service.includes} className="lg:col-span-4 lg:col-start-9 lg:pt-3" />
        </div>
        <div className="reveal mt-16 lg:mt-24 lg:ml-auto lg:w-3/4">
          <MediaFrame id={`SERVICE-${key}-FEATURE`} dark />
        </div>
      </Section>

      {/* Timelines and technology */}
      <Section>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <Label>Timelines</Label>
            <RevealHeading className="t-h2 mt-6">Typical timelines</RevealHeading>
            <dl className="mt-10 border-t border-line">
              {service.timeline.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                  <dt className="t-body">{row.label}</dt>
                  <dd className="t-label whitespace-nowrap text-brand-700">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Label>Technology</Label>
            <RevealHeading className="t-h2 mt-6">Tools & technologies</RevealHeading>
            <TagList items={service.tech} className="mt-10" />
          </div>
        </div>
      </Section>

      <ProcessSection tone="warm" label="Our process" title="From first call to launch" text="A clear, collaborative process with no surprises." />

      {projects.length > 0 && (
        <Gate content="projects">
          <Section>
            <SplitHeading label="Related work" title="Recent projects" />
            <div className="mt-16 grid grid-cols-1 gap-x-2 gap-y-12 md:grid-cols-3 lg:mt-24">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Section>
        </Gate>
      )}

      <FaqSection
        tone={projects.length > 0 ? 'soft' : 'white'}
        items={service.faqs}
        title={`${service.name} questions`}
        text="Have a question we haven’t answered? Message us — we reply during business hours, Monday to Saturday."
      />

      <Section pad="compact">
        <Label className="mb-8">Explore other services</Label>
        <LinkRows items={otherServices.map((s) => ({ label: s.name, to: `/services/${s.slug}`, icon: s.icon }))} />
      </Section>

      <SplitCta mediaId={`SERVICE-${key}-CTA`} title={`Let’s talk about your ${service.name.toLowerCase()} project`} />
    </>
  );
};

export default ServiceDetailPage;
