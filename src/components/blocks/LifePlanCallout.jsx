import { Link } from 'react-router-dom';

export default function LifePlanCallout({ upgradeCreditNote = null }) {
  return (
    <div
      className="rounded-sm p-10 my-12"
      style={{ border: '1.5px solid #2D6BE4' }}
    >
      <p className="font-body font-medium text-eyebrow text-blue uppercase tracking-[0.12em] mb-4">
        THE RIGHT FIRST STEP
      </p>
      <h3 className="font-heading text-navy text-h2-desktop md:text-h2-tablet mb-4">
        Not ready for a full membership? Start with the Life Plan.
      </h3>
      <p className="font-body text-body text-body leading-[1.65] mb-6">
        The Life Plan is a $5,500 one-time investment that gives you everything Paradigm&rsquo;s intake
        delivers: 100+ biomarker panel, DEXA, VO2max, DARI-Motion analysis, and your physician-authored
        Health Asset Management Plan. It is not a reduced version of a membership — it is the complete
        diagnostic and planning process. Many members start here and convert to an annual membership
        once they see what a physician-built longevity plan looks like in practice.
      </p>
      {upgradeCreditNote && (
        <p className="font-body text-steel text-[14px] leading-relaxed mb-6 italic">
          {upgradeCreditNote}
        </p>
      )}
      <Link
        to="/contact"
        className="inline-flex items-center justify-center h-12 px-6 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
      >
        Request a Consultation
      </Link>
    </div>
  );
}
