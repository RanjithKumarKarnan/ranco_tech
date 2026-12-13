'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import ScrollToTop from './ScrollToTop';

// Fade blocks in and raise heading words as they scroll into view (see .reveal / .reveal-words in index.css)
const useReveal = () => {
  const pathname = usePathname();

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

const PageEffects = () => {
  useReveal();
  return <ScrollToTop />;
};

export default PageEffects;
