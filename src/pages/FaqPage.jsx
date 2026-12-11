import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero, Section } from '../components/ui';
import { CtaBand, FaqList } from '../components/sections';
import { faqs } from '../data/content';
import { services } from '../data/services';

const FaqPage = () => (
  <>
    <PageHero
      tone="brand-pale"
      breadcrumbs={[{ label: 'FAQ' }]}
      title="Frequently asked questions"
      lead="Costs, timelines, technology, SEO and support — answers to the questions clients ask us most."
    />

    <Section>
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-8">
        <FaqList items={faqs} className="lg:col-span-8" />
        {/* Sticky side box, 324 wide at 1440 (reference: article contents box) */}
        <aside className="lg:sticky lg:top-24 lg:col-span-3 lg:col-start-10 lg:self-start">
          <div className="bg-surface-3 p-8">
            <h2 className="t-h4">Questions about a specific service?</h2>
            <p className="t-body text-dim mt-3">Each service page answers the questions specific to it.</p>
            <ul className="mt-6 border-t border-line">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link to={`/services/${s.slug}`} className="group flex items-center justify-between gap-3 py-3 text-[15px] font-semibold hover:text-brand-700">
                    {s.name}
                    <span className="arrow-link"><ArrowRight size={14} aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>

    <CtaBand title="Still have questions?" text="Message us on WhatsApp or send the contact form — we reply during business hours, Monday to Saturday." />
  </>
);

export default FaqPage;
