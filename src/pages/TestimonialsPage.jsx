import { ArrowUpRight } from 'lucide-react';
import { Button, PageHero } from '../components/ui';
import { CtaBand, StatsSection, TestimonialsSection } from '../components/sections';
import { SITE } from '../data/site';
import { REVIEW_SUMMARY } from '../data/reviews';

const TestimonialsPage = () => (
  <>
    <PageHero
      tone="brand-pale"
      breadcrumbs={[{ label: 'Reviews' }]}
      title="What our clients say"
      lead={`Rated ${REVIEW_SUMMARY.rating} out of 5 across ${REVIEW_SUMMARY.count} reviews on Fiverr. Read every one of them below.`}
      actions={
        <Button href={SITE.socials.fiverr}>
          Reviews on Fiverr <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      }
    />

    <TestimonialsSection all title={`All ${REVIEW_SUMMARY.count} client reviews`} />

    <StatsSection />

    <CtaBand title="Become our next success story" />
  </>
);

export default TestimonialsPage;
