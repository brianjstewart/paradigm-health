import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { membershipTiers } from '../../data/tiers';

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8l4 4 6-8" stroke="#2D6BE4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 8h8" stroke="#9BA8BC" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const featureRows = [
  { key: 'intakeAssessment', label: 'Comprehensive intake assessment' },
  { key: 'hamPlan', label: 'Health Asset Management Plan' },
  { key: 'annualHamReview', label: 'Annual HAM Plan review' },
  { key: 'primaryCare', label: 'Primary care included' },
  { key: 'physicianVisitsPerYear', label: 'Physician visits per year' },
  { key: 'directPhysicianAccess', label: 'Direct physician access' },
  { key: 'careCoordinator', label: 'Care coordinator included' },
  { key: 'physicalTherapyIntegration', label: 'Physical therapy integration' },
  { key: 'homeVisits', label: 'Home visits' },
  { key: 'alaCarteDiscount', label: 'A la carte discount' },
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <td className="py-4 px-4 text-center" aria-label="included">
        <span className="flex justify-center"><CheckIcon /></span>
      </td>
    );
  }
  if (value === false) {
    return (
      <td className="py-4 px-4 text-center" aria-label="not included">
        <span className="flex justify-center"><DashIcon /></span>
      </td>
    );
  }
  if (value === '' || value === null || value === undefined) {
    return (
      <td className="py-4 px-4 text-center">
        <span className="font-body text-steel text-[13px] italic">[confirm]</span>
      </td>
    );
  }
  return (
    <td className="py-4 px-4 text-center">
      <span className="font-body text-body text-[14px]">{value}</span>
    </td>
  );
}

export default function ComparisonTable() {
  const { hash } = useLocation();
  const [highlightedTier, setHighlightedTier] = useState(null);
  const tableRef = useRef(null);

  useEffect(() => {
    if (!hash) return;
    const tierId = hash.slice(1);
    const tierExists = membershipTiers.some((t) => t.id === tierId);
    if (!tierExists) return;

    // Scroll to tier header
    const el = document.getElementById(tierId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Column highlight
    setHighlightedTier(tierId);
    const timeout = setTimeout(() => setHighlightedTier(null), 600);
    return () => clearTimeout(timeout);
  }, [hash]);

  return (
    <section className="bg-white py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="overflow-x-auto relative">
          {/* Right edge fade for mobile */}
          <div
            className="md:hidden absolute right-0 top-0 bottom-0 w-12 pointer-events-none z-10"
            style={{ background: 'linear-gradient(to right, transparent, white)' }}
            aria-hidden="true"
          />
          <table className="w-full min-w-[640px]" ref={tableRef}>
            <caption className="sr-only">Paradigm Health membership tier comparison</caption>
            <thead className="bg-slate" style={{ position: 'sticky', top: '68px' }}>
              <tr>
                <th className="py-4 px-4 text-left w-[30%]" scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                {membershipTiers.map((tier) => (
                  <th
                    key={tier.id}
                    id={tier.id}
                    scope="col"
                    className="py-4 px-4 text-center transition-colors duration-300"
                    style={{
                      backgroundColor: highlightedTier === tier.id
                        ? 'rgba(45,107,228,0.08)'
                        : undefined,
                    }}
                  >
                    <div className="font-heading text-navy text-[18px] mb-1">{tier.name}</div>
                    <div className="font-body font-semibold text-blue text-[15px]">{tier.price}</div>
                    <div className="font-body text-steel text-[13px]">{tier.priceType}</div>
                    {tier.isRecommended && (
                      <span className="inline-block mt-1 px-2 py-0.5 bg-blue text-white font-body font-medium text-[11px] rounded-full">
                        Recommended
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureRows.map((row, rowIndex) => (
                <tr
                  key={row.key}
                  className="border-t border-border-light hover:bg-[rgba(45,107,228,0.04)] transition-colors duration-150"
                >
                  <th
                    scope="row"
                    className="py-4 px-4 text-left font-body font-regular text-[15px] text-body"
                  >
                    {row.label}
                  </th>
                  {membershipTiers.map((tier) => (
                    <CellValue
                      key={tier.id}
                      value={tier.features[row.key]}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
