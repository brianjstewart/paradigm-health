import { Link } from 'react-router-dom';

export default function UpgradePathBridge() {
  return (
    <section className="bg-slate py-16 md:py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow mx-auto text-center">
          <h2 className="font-heading text-navy text-[32px] md:text-h2-tablet mb-6">
            What happens after your assessment?
          </h2>
          <p className="font-body text-body text-body leading-[1.65] mb-8">
            A standalone diagnostic gives you a single data point. A Paradigm membership turns that
            data point into a managed program — with a physician-authored Health Asset Management
            Plan, annual reassessment, and an ongoing relationship with Dr. Edwards or Dr. McEvoy.
            Many of our current members started exactly here.
          </p>
          <Link
            to="/plans"
            className="inline-flex items-center justify-center h-12 px-6 bg-white border border-blue text-blue font-body font-medium text-button rounded-sm hover:bg-blue hover:text-white transition-colors duration-150"
          >
            See membership options
          </Link>
        </div>
      </div>
    </section>
  );
}
