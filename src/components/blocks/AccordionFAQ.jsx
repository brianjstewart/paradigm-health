import { useState, useRef, useEffect } from 'react';

function AccordionItem({ item, isOpen, onToggle }) {
  const panelRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (!panelRef.current) return;
    const resizeObserver = new ResizeObserver(() => {
      if (panelRef.current) {
        setContentHeight(panelRef.current.scrollHeight);
      }
    });
    resizeObserver.observe(panelRef.current);
    setContentHeight(panelRef.current.scrollHeight);
    return () => resizeObserver.disconnect();
  }, []);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="border-b border-border-light">
      <h3>
        <button
          type="button"
          id={`faq-trigger-${item.id}`}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${item.id}`}
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-4 py-6 text-left font-body font-medium text-[17px] text-navy hover:text-blue transition-colors duration-150"
        >
          <span>{item.question}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          >
            <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>
      <div
        id={`faq-panel-${item.id}`}
        role="region"
        aria-labelledby={`faq-trigger-${item.id}`}
        style={{
          maxHeight: isOpen ? `${contentHeight}px` : '0',
          opacity: isOpen ? 1 : 0,
          transition: prefersReducedMotion
            ? 'none'
            : 'max-height 200ms ease-out, opacity 200ms ease-out',
          overflow: 'hidden',
        }}
      >
        <div ref={panelRef} className="pb-6">
          <p className="font-body text-body text-body leading-[1.65]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AccordionFAQ({ items, eyebrow, headline, allowMultipleOpen = true }) {
  const [openItems, setOpenItems] = useState(new Set());

  const handleToggle = (id) => {
    setOpenItems((prev) => {
      const next = new Set(allowMultipleOpen ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section className="bg-white py-16 md:py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-reading mx-auto">
          {eyebrow && (
            <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-4">
              {eyebrow}
            </p>
          )}
          {headline && (
            <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-12">
              {headline}
            </h2>
          )}
          <div>
            {items.map((item) => (
              <AccordionItem
                key={item.id}
                item={item}
                isOpen={openItems.has(item.id)}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
