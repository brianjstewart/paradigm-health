import { Link } from 'react-router-dom';
import { membershipTiers } from '../../data/tiers';

export default function OfferOverviewSection() {
  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow mx-auto text-center mb-4">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            MEMBERSHIP OPTIONS
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-4">
            Choose the level of care that fits your goals.
          </h2>
          <p className="font-body text-body text-[18px] leading-relaxed">
            Every path starts with a comprehensive longevity assessment and your personal Health
            Asset Management Plan.
          </p>
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-10">
          {membershipTiers.map((tier) => (
            <div
              key={tier.id}
              className="border border-border-light rounded-sm p-8 hover:border-blue transition-colors duration-200 flex flex-col"
            >
              <div className="mb-4">
                <h3 className="font-heading text-navy text-[28px] mb-1">{tier.name}</h3>
                <p className="font-body font-semibold text-blue text-[18px]">
                  {tier.price}
                  <span className="font-body font-regular text-steel text-[14px] ml-1">
                    {tier.priceType}
                  </span>
                </p>
              </div>
              <p className="font-body text-body text-[15px] leading-relaxed flex-1 mb-6">
                {tier.cardDescription}
              </p>
              <Link
                to={`/plans#${tier.id}`}
                className="font-body text-blue text-[14px] hover:underline inline-flex items-center gap-1"
              >
                See full details
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          ))}
        </div>

        {/* Below cards */}
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-body text-body text-[15px]">
            Prefer to start with a single assessment?{' '}
            <Link to="/a-la-carte" className="text-blue hover:underline">
              A la carte diagnostics from $150
            </Link>
          </p>
          <span
            className="inline-flex items-center px-2.5 py-1 bg-slate border border-border-medium rounded-full font-body font-medium text-[12px] text-body"
          >
            HSA/FSA Eligible
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-[52px] px-7 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150 mt-2 sm:w-full"
          >
            Request a Consultation
          </Link>
          <Link
            to="/plans"
            className="font-body text-blue text-[14px] hover:underline"
          >
            View Full Plan Details
          </Link>
        </div>
      </div>
    </section>
  );
}
