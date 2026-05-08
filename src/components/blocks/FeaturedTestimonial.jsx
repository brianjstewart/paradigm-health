function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <title>Star</title>
      <path
        d="M7 1l1.545 3.09L12 4.636l-2.5 2.454.59 3.41L7 8.909l-3.09 1.591.59-3.41L2 4.636l3.455-.546L7 1z"
        fill="#E8A838"
      />
    </svg>
  );
}

export default function FeaturedTestimonial({ quote, attribution, stars = 5 }) {
  if (!quote) {
    return (
      <div className="bg-navy rounded-sm p-8">
        <p className="font-body text-steel-light text-[14px] italic">
          [Testimonial — content production task. Source from Google reviews before launch.]
        </p>
      </div>
    );
  }

  return (
    <div className="bg-navy rounded-sm p-8">
      <div className="flex gap-1 mb-4" aria-label={`${stars} out of 5 stars`}>
        {Array.from({ length: stars }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      <div className="font-heading text-[64px] text-blue leading-none mb-2" aria-hidden="true">
        &ldquo;
      </div>
      <blockquote>
        <p className="font-heading text-white text-[20px] leading-[1.5] mb-4">
          {quote}
        </p>
        {attribution && (
          <footer>
            <cite className="font-body text-steel-light text-[14px] not-italic">
              — {attribution}
            </cite>
          </footer>
        )}
      </blockquote>
    </div>
  );
}
