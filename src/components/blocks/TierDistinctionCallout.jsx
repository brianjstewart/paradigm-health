export default function TierDistinctionCallout() {
  return (
    <div
      className="bg-white rounded-r-sm p-8 my-12"
      style={{
        border: '1px solid #D0D7E3',
        borderLeft: '3px solid #6B7A90',
      }}
    >
      <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
        LIFE COACH vs. LIFE TEAM — UNDERSTANDING THE DIFFERENCE
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-heading text-navy text-h3 mb-3">Life Coach</h3>
          <p className="font-body text-body text-body leading-[1.65]">
            Life Coach membership is designed for people who have a primary care physician they trust
            and want expert longevity optimization layered on top. Paradigm acts as a specialist —
            not your primary care home. You retain your existing primary care relationship. Paradigm
            handles everything the standard primary care system is not designed for.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-navy text-h3 mb-3">Life Team</h3>
          <p className="font-body text-body text-body leading-[1.65]">
            Life Team membership replaces your primary care relationship with Paradigm entirely.
            Your primary care, your longevity optimization, your specialist coordination, and your
            care team are all inside a single practice. For people who want one point of contact for
            all of their medical needs — and want that contact to be a physician with Vanderbilt and
            Harvard pedigrees — Life Team is the designed solution.
          </p>
        </div>
      </div>
    </div>
  );
}
