import { useEffect, useRef } from 'react';

/**
 * Intersection Observer scroll reveal.
 * Applies reveal animation to elements with data-reveal attribute.
 * Respects prefers-reduced-motion.
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Get all revealable children
    const elements = container.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    if (prefersReducedMotion) {
      // Show immediately
      elements.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const {
      staggerDelay = 150,
      duration = 300,
      translateY = 12,
      threshold = 0.1,
    } = options;

    // Set initial state
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = `translateY(${translateY}px)`;
      el.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;
      el.style.transitionDelay = `${i * staggerDelay}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'none';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -32px 0px', ...options }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
