export default function PageHero({ headline, subheading, className = '' }) {
  return (
    <section className={`bg-white py-16 md:py-12 sm:py-8 ${className}`}>
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow">
          <h1 className="font-heading text-navy text-[48px] md:text-h1-tablet sm:text-h1-mobile leading-[1.15] tracking-[-0.02em] mb-6">
            {headline}
          </h1>
          {subheading && (
            <p className="font-body text-body text-[18px] leading-relaxed">
              {subheading}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
