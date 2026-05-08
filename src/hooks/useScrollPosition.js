import { useState, useEffect } from 'react';

/**
 * rAF-throttled scroll listener.
 * Returns true when window.scrollY >= threshold (default 10px).
 */
export function useScrollPosition(threshold = 10) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY >= threshold);
        rafId = null;
      });
    };

    // Set initial state
    setIsScrolled(window.scrollY >= threshold);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return isScrolled;
}
