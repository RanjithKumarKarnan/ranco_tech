'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const HEADER_OFFSET = 96; // fixed 80px header + 16px breathing room

// offsetTop ignores CSS transforms, so entrance animations (e.g. y: 40) don't skew the target
const getPageTop = (el) => {
  let top = 0;
  for (let node = el; node; node = node.offsetParent) top += node.offsetTop;
  return top;
};

const scrollForLocation = () => {
  const { hash } = window.location;
  const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (target) {
    window.scrollTo({ top: getPageTop(target) - HEADER_OFFSET, behavior: 'smooth' });
  } else {
    window.scrollTo(0, 0);
  }
};

const ScrollToTop = () => {
  const pathname = usePathname();

  // Effects run after the new route is in the DOM, so the #section target can be looked up directly
  useEffect(scrollForLocation, [pathname]);

  useEffect(() => {
    // Back and forward start at the top too, rather than at the old scroll position
    window.history.scrollRestoration = 'manual';

    // A link to the page already open leaves the pathname unchanged, so handle it here
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="/"]');
      if (link && !link.target && link.pathname === window.location.pathname) setTimeout(scrollForLocation, 0);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
};

export default ScrollToTop;
