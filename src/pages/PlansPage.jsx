import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import ComparisonTable from '../components/sections/ComparisonTable';
import HAMCalloutBlock from '../components/blocks/HAMCalloutBlock';
import TierDistinctionCallout from '../components/blocks/TierDistinctionCallout';
import FeaturedTestimonial from '../components/blocks/FeaturedTestimonial';
import LifePlanCallout from '../components/blocks/LifePlanCallout';
import FinalCTABlock from '../components/sections/FinalCTABlock';
import { Link } from 'react-router-dom';

export default function PlansPage() {
  return (
    <>
      <Helmet>
        <title>Membership Plans and Pricing — Paradigm Health</title>
        <meta
          name="description"
          content="Compare Paradigm Health's membership tiers from $5,500 to $25,000 per year. All memberships include a physician-designed Health Asset Management Plan."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/plans" />
      </Helmet>

      <PageHero
        headline="Choose Your Path With Paradigm Health."
        subheading="Every membership begins with the same comprehensive intake assessment. Your HAM Plan is included in every tier. The difference is the depth of the ongoing relationship."
      />

      {/* HAM Callout standalone */}
      <section className="bg-white py-8 sm:py-6">
        <div className="max-w-layout mx-auto px-6">
          <HAMCalloutBlock
            eyebrow="THE FOUNDATION OF EVERY MEMBERSHIP"
            headline="Every membership includes a Health Asset Management Plan."
            body="The HAM Plan is the proprietary clinical framework that distinguishes Paradigm Health from every other longevity practice in the region. Authored by Dr. Edwards or Dr. McEvoy after your comprehensive intake assessment, it documents your baseline biology, identifies your specific risk vectors, and prescribes a personalized longevity protocol. The HAM Plan is updated annually — each revision more precise than the last as your history accumulates. It is not a wellness plan. It is a clinical document."
          />
        </div>
      </section>

      <ComparisonTable />

      <section className="bg-white">
        <div className="max-w-layout mx-auto px-6">
          <TierDistinctionCallout />
        </div>
      </section>

      {/* Featured testimonial */}
      <section className="bg-white py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-narrow mx-auto">
            <FeaturedTestimonial
              quote={null}
              attribution={null}
            />
          </div>
        </div>
      </section>

      {/* Pricing framing block */}
      <section className="bg-white py-16 sm:py-12">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-narrow mx-auto space-y-6">
            <p className="font-body text-body text-body leading-[1.65]">
              Paradigm Health is a direct-pay practice. We do not bill insurance. This means your
              physician&rsquo;s clinical decisions are made based on what is right for your health — not
              what an insurer will reimburse. Membership fees are all-inclusive for services within
              your tier.
            </p>
            <p className="font-body text-body text-body leading-[1.65]">
              For context: the national average for direct-pay concierge medicine in 2024 is
              approximately $10,000&ndash;25,000 per year for primary care alone, without the diagnostic
              depth Paradigm provides. Life Plan and Life Coach memberships provide a level of
              diagnostic rigor that most concierge practices do not offer at any price.
            </p>
            <div>
              <span className="inline-flex items-center px-3 py-1.5 bg-slate border border-border-medium rounded-full font-body font-medium text-[12px] text-body">
                HSA / FSA Eligible
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Life Plan callout */}
      <section className="bg-white">
        <div className="max-w-layout mx-auto px-6">
          <LifePlanCallout />
        </div>
      </section>

      {/* A la carte path callout */}
      <section className="bg-white py-8 sm:py-6">
        <div className="max-w-layout mx-auto px-6">
          <p className="font-body text-body text-[15px] text-center max-w-narrow mx-auto">
            Not ready for a full assessment? Our a la carte diagnostic services let you start with a
            single test. DEXA, VO2max, and DARI-Motion are each available at $150 without a
            membership.{' '}
            <Link to="/a-la-carte" className="text-blue hover:underline">
              Start with a single diagnostic →
            </Link>
          </p>
        </div>
      </section>

      <FinalCTABlock
        headline="Request a consultation to get started."
        subheading="Our care coordinator will schedule a 15-minute call to confirm Paradigm is the right fit and answer any questions about membership."
      />
    </>
  );
}
