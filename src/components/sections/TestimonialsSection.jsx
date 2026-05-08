import { useState, useRef, useEffect } from 'react';
import { testimonials } from '../../data/testimonials';

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 1l1.545 3.09L12 4.636l-2.5 2.454.59 3.41L7 8.909l-3.09 1.591.59-3.41L2 4.636l3.455-.546L7 1z"
        fill="#E8A838"
      />
    </svg>
  );
}

const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 1,
    quote: '[Testimonial — source from actual Google reviews before launch. Selection criteria: at least one with specific staff mention, one with health outcome language, one comparing prior healthcare experience, one about facility/visit experience.]',
    attribution: 'First Name L. — City',
    stars: 5,
  },
  {
    id: 2,
    quote: '[Testimonial — source from actual Google reviews before launch.]',
    attribution: 'First Name L. — Descriptor',
    stars: 5,
  },
  {
    id: 3,
    quote: '[Testimonial — source from actual Google reviews before launch.]',
    attribution: 'First Name L. — Franklin, TN',
    stars: 5,
  },
];

const displayTestimonials = testimonials.length > 0 ? testimonials : PLACEHOLDER_TESTIMONIALS;

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const touchStartX = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const total = displayTestimonials.length;

  const goTo = (index) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    setCurrentIndex(clamped);
  };

  const prev = () => goTo(currentIndex - 1);
  const next = () => goTo(currentIndex + 1);

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) {
      delta > 0 ? next() : prev();
    }
    touchStartX.current = null;
  };

  // Keyboard on container
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
  };

  return (
    <section
      className="bg-navy py-24 md:py-16 sm:py-12"
      role="region"
      aria-label="Member testimonials"
    >
      <div className="max-w-layout mx-auto px-6">
        <p className="font-body font-medium text-eyebrow text-steel-light uppercase tracking-[0.12em] mb-12 text-center">
          WHAT MEMBERS SAY
        </p>

        <div
          ref={containerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden focus-visible:outline-none"
          style={{ outline: 'none' }}
        >
          {/* Track */}
          <div
            ref={trackRef}
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              transition: prefersReducedMotion ? 'none' : 'transform 250ms ease-in-out',
            }}
          >
            {displayTestimonials.map((t, i) => (
              <div
                key={t.id}
                className="w-full flex-shrink-0"
                aria-live={i === currentIndex ? 'polite' : undefined}
                aria-hidden={i !== currentIndex}
              >
                <div className="max-w-[680px] mx-auto">
                  <div className="flex gap-1 mb-4 justify-center" aria-label={`${t.stars} out of 5 stars`}>
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <StarIcon key={j} />
                    ))}
                  </div>
                  <div className="font-heading text-[64px] text-blue leading-none text-center mb-2" aria-hidden="true">
                    &ldquo;
                  </div>
                  <blockquote>
                    <p className="font-heading text-white text-[20px] leading-[1.5] text-center mb-6">
                      {t.quote}
                    </p>
                    <footer className="text-center">
                      <cite className="font-body text-steel-light text-[14px] not-italic">
                        — {t.attribution}
                      </cite>
                    </footer>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-12">
          {/* Prev arrow */}
          <button
            type="button"
            onClick={prev}
            disabled={currentIndex === 0}
            aria-label="Previous testimonial"
            className="w-12 h-12 flex items-center justify-center text-white hover:text-blue active:scale-95 disabled:opacity-30 transition-colors duration-150"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
            {displayTestimonials.map((t, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-label={`Go to testimonial ${i + 1}`}
                aria-pressed={i === currentIndex}
                onClick={() => goTo(i)}
                className="w-2 h-2 rounded-full transition-colors duration-150"
                style={{
                  backgroundColor: i === currentIndex ? '#2D6BE4' : '#3D4F63',
                }}
              />
            ))}
          </div>

          {/* Next arrow */}
          <button
            type="button"
            onClick={next}
            disabled={currentIndex === total - 1}
            aria-label="Next testimonial"
            className="w-12 h-12 flex items-center justify-center text-white hover:text-blue active:scale-95 disabled:opacity-30 transition-colors duration-150"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
