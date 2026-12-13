import { ArrowRight } from 'lucide-react';
import { Button, Container, Label, MediaFrame, PageHero, RevealHeading, Section, SplitHeading, TagList } from '../components/ui';
import { CtaBand, ProcessSection } from '../components/sections';
import { services } from '../data/services';

const ServicesPage = () => (
  <>
    <PageHero
      tone="brand-tint"
      breadcrumbs={[{ label: 'Services' }]}
      title="Web, app and software development services"
      lead="One team for everything your business needs online — strategy, design, development, launch and growth."
      actions={<Button to="/contact" variant="solid-accent">Get a free quote <ArrowRight size={16} aria-hidden="true" /></Button>}
    >
      <Container>
        <MediaFrame id="SERVICES-HERO" />
      </Container>
    </PageHero>

    {/* Service rows on a warm grey field, media right (reference: Product rows) */}
    <Section tone="warm">
      <SplitHeading label="All services" title="Pick a service" text="See what’s included, typical timelines and answers to common questions." />
      <ol className="mt-16 lg:mt-24">
        {services.map((service, i) => (
          <li key={service.slug} className="grid grid-cols-1 items-center gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-x-8 lg:py-16">
            <div className="flex flex-col items-start md:col-span-5">
              <Label className="text-brand-700">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</Label>
              <RevealHeading className="t-h2 mt-6">{service.name}</RevealHeading>
              <p className="t-body-l text-dim mt-6 max-w-[512px]">{service.summary}</p>
              <TagList items={service.offerings.slice(0, 4).map((o) => o.title)} className="mt-6" />
              <Button to={`/services/${service.slug}`} variant="outline" className="mt-8">
                Explore<span className="sr-only"> {service.name}</span> <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div className="reveal md:col-span-6 md:col-start-7">
              <MediaFrame id={`SERVICES-ROW-${service.slug.toUpperCase()}`} />
            </div>
          </li>
        ))}
      </ol>
    </Section>

    <ProcessSection title="The same proven process for every project" />

    <CtaBand
      title="Not sure which service you need?"
      text="Book a free 30-minute discovery call. We’ll understand your goals and recommend the right approach — no obligation."
    />
  </>
);

export default ServicesPage;
