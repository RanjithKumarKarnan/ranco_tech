import { ArrowRight, Check } from 'lucide-react';
import { Button, Container, Gate, MediaFrame, RevealHeading, Section, SplitHeading } from '../components/ui';
import {
  AlternatingRow,
  BenefitCard,
  CardGrid,
  FaqSection,
  LogoStrip,
  NewsletterBand,
  ProcessSection,
  ProjectCard,
  SplitCta,
  StandardsSection,
  StatsSection,
  TestimonialsSection,
} from '../components/sections';
import { services, getService } from '../data/services';
import { faqs, getProjects } from '../data/content';
import { getMedia } from '../data/media';

const reasons = [
  { title: 'Talk to the people building it.', text: 'No account-manager relay. You speak directly with the designers and developers on your project, by WhatsApp, email or video call.' },
  { title: 'Clear scope, on-time delivery.', text: 'A written scope and timeline before we start, progress updates throughout, and launches that land when promised.' },
  { title: 'Built for speed and search.', text: 'Every site ships with fast load times, mobile-first layouts and the technical SEO foundations Google rewards.' },
  { title: 'Support after launch.', text: 'Maintenance, updates and new features when you need them — we stay with you as your business grows.' },
];

// Neutral blocks with the geometry of the reference's floating interface panel; replaced by real UI later
const DemoPanel = () => (
  <div className="absolute top-[8%] right-[3%] bottom-[8%] hidden w-[32%] flex-col justify-center gap-3 bg-white/60 p-5 backdrop-blur-md md:flex" aria-hidden="true">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="demo-row flex items-center gap-3 bg-white p-3" style={{ '--i': i }}>
        <span className="h-8 w-8 flex-shrink-0 bg-placeholder" />
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-2 w-3/4 bg-placeholder" />
          <span className="h-2 w-1/2 bg-placeholder" />
        </span>
        <span className="h-6 w-14 rounded-full border border-line" />
      </div>
    ))}
    <div className="demo-row mx-auto h-4 border-l border-dashed border-ink/30" style={{ '--i': 4 }} />
    <div className="demo-row flex items-center gap-3 bg-white p-3" style={{ '--i': 5 }}>
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
        <Check size={16} strokeWidth={2.5} />
      </span>
      <span className="h-2 flex-1 bg-placeholder" />
      <span className="h-6 w-16 rounded-full bg-solid" />
    </div>
  </div>
);

const HomePage = () => {
  const web = getService('web-development');
  const app = getService('mobile-app-development');

  return (
    <>
      {/* 1. Split hero */}
      <section className="bg-white pt-32 pb-16">
        <Container>
          <SplitHeading
            label="Web, mobile & software development"
            as="h1"
            size="h1"
            title="Websites, apps and software that grow your business"
            text="RanCoTech is a web and mobile app development company in Trichy, India. We design and build fast, search-friendly digital products for startups and growing businesses."
            action={
              <div className="flex flex-wrap gap-2">
                <Button to="/contact">Get a free quote <ArrowRight size={16} aria-hidden="true" /></Button>
                <Button to="/projects" variant="outline">See our work</Button>
              </div>
            }
          />
        </Container>
      </section>

      {/* 2. Hero media */}
      <div className="mx-auto max-w-[1632px] pb-16 lg:pb-24">
        <MediaFrame id="HOME-HERO">
          {/* Coded fallback panel only while no hero artwork is registered (the artwork already has its own panel) */}
          {!getMedia('HOME-HERO')?.src && <DemoPanel />}
        </MediaFrame>
      </div>

      {/* 3. Logo strip: client logos */}
      <LogoStrip />

      {/* 4. Intro */}
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="t-label mb-6">Why RanCoTech</p>
            <RevealHeading className="t-h2-lg max-w-[768px]">A development partner that treats your project like its own</RevealHeading>
          </div>
          <div className="space-y-5 lg:col-span-4 lg:col-start-9">
            {reasons.map((r) => (
              <p key={r.title} className="t-body reveal text-dim">
                <strong className="font-semibold text-ink">{r.title}</strong> {r.text}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Overview media */}
      <Container className="pb-16 lg:pb-24">
        <MediaFrame id="HOME-OVERVIEW" />
      </Container>

      {/* 6–7. Alternating rows */}
      <AlternatingRow
        mediaId="HOME-ROW-WEB"
        label={web.name}
        title={web.h1}
        text={web.summary}
        action={<Button to={`/services/${web.slug}`} variant="outline">Explore web development <ArrowRight size={16} aria-hidden="true" /></Button>}
      />
      <AlternatingRow
        reverse
        mediaId="HOME-ROW-APP"
        label={app.name}
        title={app.h1}
        text={app.summary}
        action={<Button to={`/services/${app.slug}`} variant="outline">Explore app development <ArrowRight size={16} aria-hidden="true" /></Button>}
      />

      {/* 8. Process columns, then track record */}
      <ProcessSection />
      <StatsSection />

      {/* 9. Diagram, full bleed */}
      <MediaFrame id="HOME-DIAGRAM" />

      {/* 10. Service cards */}
      <Section>
        <SplitHeading
          label="What we do"
          size="h2"
          title="Everything you need to grow online"
          text="From your first website to custom software, one experienced team handles design, development, launch and growth."
        />
        <CardGrid className="mt-16 lg:mt-24">
          {services.map((s) => (
            <BenefitCard key={s.slug} title={s.name} text={s.summary} icon={s.icon} to={`/services/${s.slug}`} />
          ))}
          <BenefitCard dark title="Not sure what you need?" text="Book a free 30-minute call and we’ll recommend the right solution for your goals and budget.">
            <Button to="/contact" variant="light" className="mt-8 self-start">Book a free call</Button>
          </BenefitCard>
        </CardGrid>
      </Section>

      {/* 11. Selected work + client reviews */}
      <Gate content="projects">
        <Section>
          <SplitHeading
            label="Selected work"
            title="Projects we’re proud of"
            text="Websites for healthcare institutions, schools, local businesses and startups."
            action={<Button to="/projects" variant="outline">View all projects <ArrowRight size={16} aria-hidden="true" /></Button>}
          />
          <div className="mt-16 grid grid-cols-1 gap-x-2 gap-y-12 md:grid-cols-3 lg:mt-24">
            {getProjects(['school-of-hepatology', 'bharath-first-school', 'pech-weg']).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Section>
      </Gate>
      <TestimonialsSection />

      {/* 12. Standards (engineering practices; certification badges only once approved) */}
      <StandardsSection />

      <FaqSection
        items={faqs.slice(1, 6)}
        text="Everything you need to know before starting a project. Can’t find your answer? Just ask."
        action={<Button to="/faq" variant="outline">See all questions <ArrowRight size={16} aria-hidden="true" /></Button>}
      />

      {/* 13. Closing CTA and newsletter */}
      <SplitCta mediaId="HOME-CTA" />
      <NewsletterBand />
    </>
  );
};

export default HomePage;
