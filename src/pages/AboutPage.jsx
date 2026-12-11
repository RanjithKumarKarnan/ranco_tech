import { ArrowRight } from 'lucide-react';
import { Breadcrumbs, Button, Label, MediaFrame, RevealHeading, Section, SplitHeading, TagList } from '../components/ui';
import { BenefitCard, CardGrid, CtaBand, FlushSplit, ProcessSection, StatsSection } from '../components/sections';
import { SITE } from '../data/site';

const story = [
  `RanCoTech — short for Ranco Technology — started in ${SITE.foundingYear} in ${SITE.city}, Tamil Nadu, with a simple idea: businesses everywhere deserve world-class digital products, built by people who genuinely care about the result.`,
  'We began by building websites for international clients on Fiverr. That work confirmed what we believed from the start: clear communication and dependable delivery matter as much as good code.',
  'Today our team of developers and designers delivers websites, e-commerce stores, mobile apps and custom software for clients across India, Europe, North America and Asia — with the same personal attention on every project.',
];

const purpose = [
  {
    label: 'Our mission',
    text: 'To empower businesses worldwide by bridging the gap between bold ideas and powerful technology — delivering solutions that create real, measurable impact.',
  },
  {
    label: 'Our vision',
    text: 'To become the most trusted global technology partner for growing businesses — known for quality, speed, and the ability to turn ambitious ideas into reality.',
  },
];

const values = [
  { title: 'Honest communication', text: 'Clear scopes, realistic timelines and straight answers — including when something isn’t a good fit.' },
  { title: 'Craft and quality', text: 'Clean code, thoughtful design and testing on real devices before anything goes live.' },
  { title: 'Speed without shortcuts', text: 'Fast turnaround and quick replies, without cutting corners on the details that matter.' },
  { title: 'Long-term partnership', text: 'Many clients come back for their second and third project. We’re here after launch, too.' },
];

const stack = [
  { group: 'Web', items: ['React', 'Next.js', 'Node.js', 'Laravel', 'Django', 'WordPress', 'Tailwind CSS'] },
  { group: 'Mobile', items: ['Flutter', 'Dart', 'React Native'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Google Cloud', 'Docker', 'Nginx'] },
];

// Label on the left, text from column 5 (reference: About label/text rows)
const LabelRow = ({ label, children }) => (
  <div className="grid grid-cols-1 gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-x-8 lg:py-16">
    <Label className="lg:col-span-3">{label}</Label>
    <div className="lg:col-span-7 lg:col-start-5">{children}</div>
  </div>
);

const AboutPage = () => (
  <>
    {/* 50/50 hero: text left, square portrait flush right */}
    <FlushSplit mediaId="ABOUT-HERO" minHeight="50vw" className="bg-accent-100" contentClassName="justify-center pt-32 pb-16 lg:pt-48 lg:pb-24">
      <Breadcrumbs items={[{ label: 'About' }]} />
      <RevealHeading as="h1" className="t-h1 mt-6 text-accent-700">A software company from Trichy, building for the world</RevealHeading>
      <p className="t-lead mt-8 max-w-[512px]">
        {`Since ${SITE.foundingYear}, we’ve helped startups, schools, healthcare institutions and growing businesses in India and abroad launch websites, apps and software that work.`}
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button to="/contact" variant="solid-accent">Work with us <ArrowRight size={16} aria-hidden="true" /></Button>
        <Button to="/projects" variant="outline-accent">See our work</Button>
      </div>
    </FlushSplit>

    <Section>
      <LabelRow label="Our story">
        <RevealHeading className="t-h2">Clear communication and dependable delivery matter as much as good code</RevealHeading>
        <div className="t-prose text-dim mt-8 max-w-[641px] space-y-5">
          {story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </LabelRow>
      {purpose.map((item) => (
        <LabelRow key={item.label} label={item.label}>
          <p className="t-sub max-w-[641px]">{item.text}</p>
        </LabelRow>
      ))}
    </Section>

    <Section tone="soft">
      <SplitHeading label="What we value" title="How we work with every client" />
      <CardGrid className="mt-16 lg:mt-24">
        {values.map((v) => (
          <BenefitCard key={v.title} title={v.title} text={v.text} />
        ))}
      </CardGrid>
    </Section>

    <Section>
      <SplitHeading label="Technology" title="Modern, proven technology" text="We pick the right tools for each project — never the other way round." />
      <div className="mt-16 lg:mt-24">
        {stack.map(({ group, items }) => (
          <div key={group} className="reveal grid grid-cols-1 gap-4 border-t border-line py-6 last:border-b md:grid-cols-12 md:gap-x-8">
            <h3 className="t-h4 md:col-span-4">{group}</h3>
            <TagList items={items} className="md:col-span-8 md:col-start-5" />
          </div>
        ))}
      </div>
    </Section>

    <Section pad="none" className="pb-16 lg:pb-24">
      <div className="reveal lg:ml-auto lg:w-3/4">
        <MediaFrame id="ABOUT-MEDIA" />
      </div>
    </Section>

    <StatsSection tone="soft" />

    <ProcessSection label="Our process" title="How a project comes together" />

    <CtaBand title="Let’s build something great together" />
  </>
);

export default AboutPage;
