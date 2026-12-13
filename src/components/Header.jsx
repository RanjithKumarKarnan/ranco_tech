'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowRight, Info, HelpCircle, Star, Mail, MessageCircle, Send } from 'lucide-react';
import { services } from '../data/services';
import { SITE } from '../data/site';
import { Button } from './ui';
import { cx } from '../lib/cx';

// Pages whose hero is dark: the header shows white text while it sits over them
const DARK_HERO_ROUTES = [];

const serviceItem = (slug) => {
  const s = services.find((x) => x.slug === slug);
  return { label: s.name, description: s.summary, to: `/services/${s.slug}`, icon: s.icon };
};

const menus = {
  services: {
    label: 'Services',
    rail: { title: 'Services', text: 'Design, development, launch and growth from one team.', link: { label: 'All services', to: '/services' } },
    columns: [
      { heading: 'Build', items: ['web-development', 'mobile-app-development', 'ecommerce-development', 'custom-software-development'].map(serviceItem) },
      { heading: 'Design & grow', items: ['ui-ux-design', 'seo-services', 'hosting-maintenance'].map(serviceItem) },
    ],
  },
  company: {
    label: 'Company',
    rail: { title: 'Company', text: `A software company from ${SITE.city}, building for the world.`, link: { label: 'About us', to: '/about' } },
    columns: [
      {
        heading: 'Company',
        items: [
          { label: 'About us', description: 'Who we are and how we work', to: '/about', icon: Info },
          { label: 'Client reviews', description: 'What clients say', to: '/testimonials', icon: Star },
          { label: 'FAQ', description: 'Costs, timelines, technology and support', to: '/faq', icon: HelpCircle },
        ],
      },
      {
        heading: 'Get in touch',
        items: [
          { label: 'Contact', description: 'Tell us about your project and get a free quote', to: '/contact', icon: Send },
          { label: 'WhatsApp', description: SITE.phone, href: SITE.whatsappHref, icon: MessageCircle },
          { label: 'Email', description: SITE.email, href: `mailto:${SITE.email}`, icon: Mail },
        ],
      },
    ],
  },
};

const navOrder = [
  { menu: 'services' },
  { label: 'Work', to: '/projects' },
  { menu: 'company' },
  { label: 'Contact', to: '/contact' },
];

const secondaryLinks = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Service', to: '/terms' },
];

export const Logo = ({ light = false, onClick }) => (
  <Link href="/" onClick={onClick} className="font-display text-[22px] leading-5 font-bold tracking-[-0.5px] whitespace-nowrap" aria-label="RanCoTech home">
    <span className="text-accent-500">RanCo</span>
    <span className={light ? 'text-white' : 'text-brand-700'}>Tech</span>
  </Link>
);

const MenuLink = ({ item, className, children, onNavigate }) =>
  item.to ? (
    <Link href={item.to} className={className} onClick={onNavigate}>{children}</Link>
  ) : (
    <a href={item.href} className={className} {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );

// Desktop mega menu content: rail + two columns
const MegaContent = ({ menu, onNavigate }) => (
  <div className="grid grid-cols-12 gap-x-8 p-8">
    <div className="col-span-4 flex flex-col items-start gap-4 pr-8">
      <p className="t-label text-dim">{menu.rail.title}</p>
      <p className="t-body max-w-[280px]">{menu.rail.text}</p>
      <Link href={menu.rail.link.to} onClick={onNavigate} className="t-label arrow-link mt-2 hover:text-brand-700">
        {menu.rail.link.label} <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
    {menu.columns.map((col) => (
      <div key={col.heading} className="col-span-4">
        <p className="font-display border-b border-line pb-3 text-[20px] leading-6 font-bold">{col.heading}</p>
        <ul className="divide-y divide-line">
          {col.items.map((item) => (
            <li key={item.label}>
              <MenuLink item={item} onNavigate={onNavigate} className="group flex gap-3 py-3">
                {item.icon && <item.icon size={16} strokeWidth={1.6} className="mt-0.5 flex-shrink-0 text-brand-700" aria-hidden="true" />}
                <span className="min-w-0">
                  <span className="block text-[15px] leading-5 font-semibold group-hover:text-brand-700">{item.label}</span>
                  <span className="text-dim mt-0.5 block truncate text-[14px] leading-5">{item.description}</span>
                </span>
              </MenuLink>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const MobileGroup = ({ id, menu, open, onToggle, onNavigate }) => (
  <li className="border-b border-line">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`mobile-${id}`}
      className="flex h-14 w-full items-center justify-between text-[18px] font-semibold"
    >
      {menu.label}
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line">
        <ChevronDown size={16} className={cx('transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
      </span>
    </button>
    <div id={`mobile-${id}`} hidden={!open} className="-mx-[var(--gutter)] bg-surface-2 px-[var(--gutter)] py-4">
      {menu.columns.map((col) => (
        <div key={col.heading} className="py-2">
          <p className="t-label text-dim pb-2">{col.heading}</p>
          <ul className="divide-y divide-line">
            {col.items.map((item) => (
              <li key={item.label}>
                <MenuLink item={item} onNavigate={onNavigate} className="block py-3">
                  <span className="block text-[16px] leading-5 font-semibold">{item.label}</span>
                  <span className="text-dim mt-0.5 block text-[14px] leading-5">{item.description}</span>
                </MenuLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link href={menu.rail.link.to} onClick={onNavigate} className="t-label arrow-link py-3">
        {menu.rail.link.label} <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  </li>
);

const Header = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null); // 'services' | 'company' | null
  const [shownMenu, setShownMenu] = useState('services'); // keeps content during the close fade
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [panelHeight, setPanelHeight] = useState(0);
  const headerRef = useRef(null);
  const panelInnerRef = useRef(null);
  const triggerRefs = useRef({});

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  };

  // Close menus whenever the page changes
  useEffect(() => {
    closeAll();
  }, [pathname]);

  // Hide on scroll down, return on scroll up; white fill once the page has scrolled
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y <= 8);
      if (Math.abs(y - lastY) < 4) return;
      setHidden(y > lastY && y > 80);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape and outside clicks close the desktop menu
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (openMenu) triggerRefs.current[openMenu]?.focus();
      closeAll();
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openMenu, mobileOpen]);

  // Lock page scroll behind the mobile panel; close it if the window grows to desktop
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => {
      document.body.style.overflow = '';
      mq.removeEventListener('change', onChange);
    };
  }, [mobileOpen]);

  // Measure the panel so its height animates when switching menus
  useLayoutEffect(() => {
    if (panelInnerRef.current) setPanelHeight(panelInnerRef.current.offsetHeight);
  }, [shownMenu]);

  const openDesktopMenu = (key) => {
    setShownMenu(key);
    setOpenMenu(key);
  };

  const isHidden = hidden && !openMenu && !mobileOpen;
  const filled = !atTop || openMenu || mobileOpen;
  const onDark = !filled && DARK_HERO_ROUTES.includes(pathname);
  // A menu trigger is active when the page is one of its items; Contact has its own top-level link
  const isActive = (menu) =>
    (menu === 'services' && pathname.startsWith('/services')) ||
    menus[menu].columns.some((c) => c.items.some((i) => i.to && i.to !== '/contact' && pathname.startsWith(i.to)));

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setOpenMenu(null)}
      onFocus={() => setHidden(false)}
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[translate,background-color,box-shadow,color] duration-300 ease-in-out',
        isHidden && '-translate-y-full', // no translate while visible: it would make the header the containing block of the fixed mobile panel
        filled ? 'bg-white text-ink' : 'bg-transparent',
        !atTop && !openMenu && !mobileOpen && 'shadow-[0_1px_2px_-1px_rgb(0_0_0/0.1)]',
        onDark ? 'text-white' : 'text-ink',
      )}
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
        <div className="flex items-center gap-12 xl:gap-16">
          <Logo light={onDark} onClick={closeAll} />

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {navOrder.map((item) =>
              item.menu ? (
                <button
                  key={item.menu}
                  ref={(el) => (triggerRefs.current[item.menu] = el)}
                  type="button"
                  aria-expanded={openMenu === item.menu}
                  aria-controls="mega-panel"
                  onMouseEnter={() => openDesktopMenu(item.menu)}
                  onClick={() => (openMenu === item.menu ? setOpenMenu(null) : openDesktopMenu(item.menu))}
                  className={cx(
                    'flex h-11 items-center gap-1 rounded-full px-4 text-[16px] leading-6 whitespace-nowrap transition-colors duration-200',
                    openMenu === item.menu ? 'bg-surface-3 text-ink' : onDark ? 'hover:bg-white/15' : 'hover:bg-surface-3',
                    isActive(item.menu) && 'font-semibold',
                  )}
                >
                  {menus[item.menu].label}
                  <ChevronDown size={16} className={cx('transition-transform duration-200', openMenu === item.menu && 'rotate-180')} aria-hidden="true" />
                </button>
              ) : (
                <Link
                  key={item.to}
                  href={item.to}
                  aria-current={pathname === item.to ? 'page' : undefined}
                  onMouseEnter={() => setOpenMenu(null)}
                  className={cx(
                    'flex h-11 items-center rounded-full px-4 text-[16px] leading-6 whitespace-nowrap transition-colors duration-200',
                    onDark ? 'hover:bg-white/15' : 'hover:bg-surface-3',
                    (pathname === item.to || pathname.startsWith(`${item.to}/`)) && 'font-semibold',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <Button to="/contact" variant={onDark ? 'light' : 'solid-accent'}>Get a free quote</Button>
            <Button href={SITE.whatsappHref} variant={onDark ? 'ghost-light' : 'outline-accent'}>
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </Button>
          </div>
          <Button to="/contact" size="sm" variant={onDark ? 'ghost-light' : 'outline'} className="max-[359px]:hidden lg:hidden">
            Get a quote
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={cx('flex h-8 w-8 items-center justify-center rounded-full border lg:hidden', onDark ? 'border-white/60' : 'border-line')}
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <div
        id="mega-panel"
        inert={!openMenu}
        className={cx(
          'absolute inset-x-0 top-full hidden transition-[opacity,translate,visibility] duration-150 ease-standard lg:block',
          openMenu ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
        )}
      >
        <div
          className="shell overflow-hidden border border-line bg-white text-ink"
          style={{ height: panelHeight || undefined, transition: 'height 200ms var(--ease-out)' }}
        >
          <div ref={panelInnerRef}>
            <MegaContent menu={menus[shownMenu]} onNavigate={closeAll} />
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[var(--header-h)] bottom-0 overflow-y-auto border-t border-line bg-white text-ink lg:hidden">
          <div className="shell flex min-h-full flex-col pt-4">
            <div className="flex flex-wrap gap-2 pb-4">
              <Button to="/contact" size="sm" onClick={closeAll}>Get a free quote</Button>
              <Button href={SITE.whatsappHref} size="sm" variant="outline">WhatsApp</Button>
            </div>
            <ul className="border-t border-line">
              {navOrder.map((item) =>
                item.menu ? (
                  <MobileGroup
                    key={item.menu}
                    id={item.menu}
                    menu={menus[item.menu]}
                    open={mobileGroup === item.menu}
                    onToggle={() => setMobileGroup((g) => (g === item.menu ? null : item.menu))}
                    onNavigate={closeAll}
                  />
                ) : (
                  <li key={item.to} className="border-b border-line">
                    <Link href={item.to} onClick={closeAll} className="flex h-14 items-center text-[18px] font-semibold">{item.label}</Link>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-auto pt-12 pb-8">
              <ul className="border-t border-line">
                {secondaryLinks.map((link) => (
                  <li key={link.to} className="border-b border-line">
                    <Link href={link.to} onClick={closeAll} className="t-label flex h-12 items-center">{link.label}</Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button href={SITE.phoneHref} size="sm" variant="outline">{SITE.phone}</Button>
                <Button href={`mailto:${SITE.email}`} size="sm" variant="outline">Email us</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
