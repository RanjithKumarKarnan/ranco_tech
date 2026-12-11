import { Breadcrumbs, Container, RevealHeading } from './ui';

const anchor = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Legal template: title block, sticky contents on the left, text column from column 5 (reference: Job / Legal)
const LegalPage = ({ title, updated, intro, sections }) => (
  <>
    <section className="bg-white pt-32 pb-16 lg:pt-40 lg:pb-24">
      <Container className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
        <Breadcrumbs items={[{ label: title }]} className="lg:col-span-12" />
        <RevealHeading as="h1" className="t-h1 lg:col-span-8">{title}</RevealHeading>
        <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:pt-3">
          <p className="t-lead max-w-[411px]">{intro}</p>
          <p className="t-label text-dim">Last updated: {updated}</p>
        </div>
      </Container>
    </section>

    <section className="border-t border-line bg-white pt-12 pb-24 lg:pt-16">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
        <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block lg:self-start">
          <p className="t-label text-dim">On this page</p>
          <ul className="mt-4 border-t border-line">
            {sections.map(({ heading }) => (
              <li key={heading} className="border-b border-line">
                <a href={`#${anchor(heading)}`} className="block py-2.5 text-[14px] leading-5 hover:text-brand-700">{heading}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12 lg:col-span-7 lg:col-start-5">
          {sections.map(({ heading, body }) => (
            <div key={heading} id={anchor(heading)} className="scroll-mt-24">
              <h2 className="t-h4">{heading}</h2>
              {Array.isArray(body) ? (
                <ul className="t-prose text-dim mt-4 list-disc space-y-2 pl-5 marker:text-brand-700">
                  {body.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              ) : (
                <p className="t-prose text-dim mt-4">{body}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  </>
);

export default LegalPage;
