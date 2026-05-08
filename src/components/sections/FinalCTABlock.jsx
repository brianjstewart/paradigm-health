import { Link } from 'react-router-dom';
import { practice } from '../../data/navigation';

export default function FinalCTABlock({
  headline,
  subheading,
  primaryCtaLabel = 'Request a Consultation',
  primaryCtaHref = '/contact',
  secondaryLink = null,
  secondaryLinkLabel = null,
  phone = true,
}) {
  return (
    <section className="bg-navy py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6 flex flex-col items-center text-center">
        <div className="max-w-[640px]">
          <h2 className="font-heading text-white text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-6">
            {headline}
          </h2>
          {subheading && (
            <p className="font-body text-steel-light text-[18px] leading-relaxed mb-8">
              {subheading}
            </p>
          )}
          <Link
            to={primaryCtaHref}
            className="inline-flex items-center justify-center h-14 px-8 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150 min-w-[260px] sm:min-w-0 sm:w-full"
          >
            {primaryCtaLabel}
          </Link>
          {phone && (
            <p className="mt-4">
              <a
                href={practice.phoneTel}
                className="font-body text-steel-light text-[15px] hover:text-white transition-colors duration-150"
              >
                Or call: {practice.phone}
              </a>
            </p>
          )}
          {secondaryLink && (
            <p className="mt-3">
              <Link
                to={secondaryLink}
                className="font-body text-steel-light text-[14px] hover:underline"
              >
                {secondaryLinkLabel}
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
