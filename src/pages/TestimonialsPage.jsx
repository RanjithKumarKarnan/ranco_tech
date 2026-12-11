import { ArrowUpRight } from 'lucide-react';
import { Button, PageHero } from '../components/ui';
import { CtaBand, StatsSection, TestimonialsSection } from '../components/sections';
import { SITE } from '../data/site';

const TestimonialsPage = () => (
  <>
    <PageHero
      tone="brand-pale"
      breadcrumbs={[{ label: 'Reviews' }]}
      title="What our clients say"
      lead="Read client feedback on our public Fiverr profile, visit the websites we’ve built, and check our track record before you hire us."
      actions={
        <Button href={SITE.socials.fiverr}>
          Reviews on Fiverr <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      }
    />

    <TestimonialsSection limit={Infinity} title="Check our work for yourself" linkToAll={false} />

    <StatsSection />

    <CtaBand title="Become our next success story" />
  </>
);

export default TestimonialsPage;
