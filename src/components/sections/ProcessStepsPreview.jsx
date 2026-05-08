import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const steps = [
  {
    number: '1',
    title: 'Consultation Call',
    description: 'A 15-minute call with our care coordinator to understand your goals and confirm Paradigm is the right fit.',
  },
  {
    number: '2',
    title: 'Comprehensive Assessment',
    description: 'Your first visit: 100+ biomarkers, DEXA, VO2max, DARI-Motion, and a full physician intake. The most thorough health picture you\'ve ever received.',
  },
  {
    number: '3',
    title: 'Your Health Asset Management Plan',
    description: 'Dr. Edwards or Dr. McEvoy delivers your personalized HAM Plan — a document that maps your current health position and your personalized longevity protocol.',
  },
  {
    number: '4',
    title: 'Begin Your Membership',
    description: 'Choose the membership tier that fits your goals. Your HAM Plan informs your ongoing care cadence and physician relationship.',
  },
  {
    number: '5',
    title: 'Ongoing Physician Partnership',
    description: 'Regular visits, direct physician access, and annual HAM Plan review. Not a portal. Not a telehealth queue. Your physicians.',
  },
  {
    number: '6',
    title: 'Annual Reassessment',
    description: 'Every year, your biomarkers, diagnostics, and protocol are revisited. Your plan evolves with your biology.',
  },
];

export default function ProcessStepsPreview() {
  const containerRef = useScrollReveal({ staggerDelay: 80, duration: 250, translateY: 8 });

  return (
    <section className="bg-slate py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="text-center mb-16 md:mb-12">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            HOW IT WORKS
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile">
            Six steps from first contact to ongoing care.
          </h2>
        </div>

        {/* Desktop: horizontal row with connecting line */}
        <div
          ref={containerRef}
          className="relative hidden lg:grid grid-cols-6 gap-6"
        >
          {/* Connecting dashed line */}
          <div
            className="absolute left-0 right-0 pointer-events-none"
            style={{
              top: '24px',
              height: '1px',
              background: 'repeating-linear-gradient(to right, #D0D7E3 0, #D0D7E3 6px, transparent 6px, transparent 12px)',
              zIndex: 0,
            }}
            aria-hidden="true"
          />
          {steps.map((step) => (
            <div key={step.number} data-reveal className="relative z-10">
              <p
                className="font-heading text-[48px] text-border-light leading-none mb-4"
                aria-hidden="true"
              >
                {step.number}
              </p>
              <h3 className="font-body font-semibold text-[16px] text-navy mb-2">{step.title}</h3>
              <p className="font-body text-body text-[14px] leading-[1.55]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Tablet: 3x2 grid */}
        <div className="hidden md:grid lg:hidden grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number}>
              <p className="font-heading text-[48px] text-border-light leading-none mb-3" aria-hidden="true">
                {step.number}
              </p>
              <h3 className="font-body font-semibold text-[16px] text-navy mb-2">{step.title}</h3>
              <p className="font-body text-body text-[14px] leading-[1.55]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile: single column */}
        <div className="md:hidden flex flex-col gap-6">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-4">
              <p className="font-heading text-[40px] text-border-light leading-none flex-shrink-0 w-12" aria-hidden="true">
                {step.number}
              </p>
              <div>
                <h3 className="font-body font-semibold text-[16px] text-navy mb-1">{step.title}</h3>
                <p className="font-body text-body text-[14px] leading-[1.55]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/how-it-works"
            className="font-body font-medium text-blue text-label hover:underline"
          >
            See the full process
          </Link>
        </div>
      </div>
    </section>
  );
}
