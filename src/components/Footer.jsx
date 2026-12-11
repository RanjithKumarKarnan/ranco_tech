import { Link } from 'react-router-dom';
import { Linkedin, Instagram } from 'lucide-react';
import { SiFiverr } from 'react-icons/si';
import { services } from '../data/services';
import { SITE } from '../data/site';
import { Container } from './ui';
import { Logo } from './Header';

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Client reviews', to: '/testimonials' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms' },
];

const socials = [
  { label: 'RanCoTech on LinkedIn', href: SITE.socials.linkedin, icon: Linkedin },
  { label: 'RanCoTech on Instagram', href: SITE.socials.instagram, icon: Instagram },
  { label: 'Hire RanCoTech on Fiverr', href: SITE.socials.fiverr, icon: SiFiverr },
];

const linkClass = 'text-[15px] leading-[22px] text-white/60 transition-colors duration-150 hover:text-white';

const FooterGroup = ({ title, children, className }) => (
  <nav aria-label={title} className={className}>
    <h2 className="text-[16px] leading-6 font-semibold text-white">{title}</h2>
    <ul className="mt-4 space-y-2">{children}</ul>
  </nav>
);

// Black footer; link groups start on columns 4, 7 and 10 (reference section 19)
const Footer = () => (
  <footer className="bg-solid text-white">
    <Container className="pt-16 pb-24">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-3">
          <Logo light />
        </div>

        <FooterGroup title="Services" className="lg:col-span-3 lg:col-start-4">
          {services.map((service) => (
            <li key={service.slug}>
              <Link to={`/services/${service.slug}`} className={linkClass}>{service.name}</Link>
            </li>
          ))}
        </FooterGroup>

        <FooterGroup title="Company" className="lg:col-span-3 lg:col-start-7">
          {companyLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={linkClass}>{link.label}</Link>
            </li>
          ))}
        </FooterGroup>

        <div className="col-span-2 lg:col-span-3 lg:col-start-10">
          <h2 className="text-[16px] leading-6 font-semibold">Contact</h2>
          <ul className="mt-4 space-y-2">
            <li><a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a></li>
            <li><a href={SITE.phoneHref} className={linkClass}>{SITE.phone}</a></li>
            <li className="text-[15px] leading-[22px] text-white/60">{SITE.city}, {SITE.region}, {SITE.country}</li>
            <li className="text-[15px] leading-[22px] text-white/60">{SITE.hours}</li>
          </ul>

          <h2 className="mt-10 text-[16px] leading-6 font-semibold">Follow us</h2>
          <ul className="mt-4 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-150 hover:border-white hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-24 flex flex-col gap-4 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small text-white/60">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="t-small text-white/60 hover:text-white">{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </footer>
);

export default Footer;
