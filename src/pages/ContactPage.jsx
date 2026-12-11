import { Mail, MapPin, Clock, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs, Container, RevealHeading, Section } from '../components/ui';
import ContactForm from '../components/ContactForm';
import { SITE } from '../data/site';

const methods = [
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: SITE.whatsappHref },
  { icon: Phone, label: 'Call', value: SITE.phone, href: SITE.phoneHref },
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: 'Location', value: `${SITE.city}, ${SITE.region}, ${SITE.country}` },
  { icon: Clock, label: 'Hours', value: SITE.hours },
];

const nextSteps = [
  'We review your request and reply during business hours, Monday to Saturday.',
  'A free call to understand your goals, requirements and timeline.',
  'You receive a clear proposal with scope, timeline and quote.',
];

// Grey field, text left, white form panel at column 7 (reference: Contact sales)
const ContactPage = () => (
  <>
    <section className="bg-surface-3 pt-32 pb-16 lg:pt-40 lg:pb-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <RevealHeading as="h1" className="t-h2-lg mt-6">Let’s talk about your project</RevealHeading>
          <p className="t-lead mt-6 max-w-[512px]">
            Tell us what you’re planning and we’ll come back with ideas, a timeline and a free, no-obligation quote.
          </p>

          <h2 className="t-label mt-12">What happens next</h2>
          <ol className="mt-4 border-t border-line">
            {nextSteps.map((step, i) => (
              <li key={step} className="t-body flex gap-4 border-b border-line py-4">
                <span className="t-label pt-0.5 text-brand-700">0{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          <h2 className="t-label mt-12">Reach us directly</h2>
          <ul className="mt-4 border-t border-line">
            {methods.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <Icon size={18} strokeWidth={1.6} className="flex-shrink-0 text-brand-700" aria-hidden="true" />
                  <span className="t-label w-20 flex-shrink-0 text-dim">{label}</span>
                  <span className="min-w-0 flex-1 text-[15px] font-semibold break-words">{value}</span>
                  {href && <ArrowUpRight size={16} className="flex-shrink-0 opacity-40 transition-opacity group-hover:opacity-100" aria-hidden="true" />}
                </>
              );
              return (
                <li key={label} className="border-b border-line">
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 py-4 hover:text-brand-700"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </Container>
    </section>

    <Section pad="compact">
      <div className="media" style={{ '--ar': '1297 / 400', '--ar-m': '4 / 3' }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125327.07199798088!2d78.61800!3d10.79000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf50ff752d797%3A0xaa7a8194e84a4cef!2sTiruchirappalli%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Map showing RanCoTech's location in Trichy, Tamil Nadu"
          className="absolute inset-0 block h-full w-full border-0 grayscale"
        />
      </div>
    </Section>
  </>
);

export default ContactPage;
