import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import ScrollToTop from './ScrollToTop';
import usePageMeta from '../seo/usePageMeta';

// Fade blocks in and raise heading words as they scroll into view (see .reveal / .reveal-words in index.css)
const useReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal:not(.is-visible), .reveal-words:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
};

const Layout = () => {
  usePageMeta();
  useReveal();

  return (
    <>
      <ScrollToTop />
      <a href="#main" className="pill pill-solid sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:h-10 focus:px-[18px]">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
};

export default Layout;
