const panels = [
  {
    imageSlot: 'diagnostic-biomarker',
    title: '100+ Biomarker Analysis',
    body: 'Standard labs check a fraction of what is measurable. Our intake panel covers metabolic function, hormonal status, inflammatory markers, cardiovascular risk factors, organ health, vitamin and mineral levels, and early indicators for conditions that standard panels miss entirely. The result is a complete biological picture, not a narrow cross-section.',
  },
  {
    imageSlot: 'diagnostic-dexa',
    title: 'DEXA Body Composition Scan',
    body: 'BMI is a ratio of height and weight. It cannot distinguish muscle from fat, and it cannot tell you where fat is stored. DEXA scanning provides a precise measurement of lean mass, fat mass, and bone mineral density by body segment — the data that predicts metabolic health and long-term mobility far more accurately than BMI. A single DEXA scan establishes the baseline we manage.',
  },
  {
    imageSlot: 'diagnostic-vo2max',
    title: 'VO2max Cardiovascular Testing',
    body: 'VO2max — your body\'s maximum oxygen utilization rate — is the single strongest predictor of cardiovascular mortality across all populations studied. A low VO2max increases all-cause mortality risk more than smoking. Most physicians have never ordered a VO2max test for a healthy patient. We consider it a non-negotiable part of understanding where you stand and what we\'re protecting.',
  },
  {
    imageSlot: 'diagnostic-dari',
    title: 'DARI-Motion Analysis',
    body: 'DARI-Motion captures a full biomechanical profile using 3D motion analysis — joint load patterns, compensation behaviors, movement quality, and injury risk indicators. Griffin Moore DPT, former rehabilitation director for professional athletes across five major sports, leads our DARI assessments. For members with active physical practice, this is the map of what your body is doing under load.',
  },
];

export default function DiagnosticMethodologyGrid() {
  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow mb-12">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            DIAGNOSTIC PRECISION
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile">
            The Diagnostic Methods We Use
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          {panels.map((panel) => (
            <div key={panel.title}>
              {/* Image placeholder */}
              <div
                className="w-full bg-slate mb-6"
                data-photo-slot={panel.imageSlot}
                style={{ aspectRatio: '16/9' }}
              />
              <h3 className="font-heading text-navy text-h3 mb-3">{panel.title}</h3>
              <p className="font-body text-body text-body leading-[1.65]">{panel.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
