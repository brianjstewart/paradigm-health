import HAMCalloutBlock from '../blocks/HAMCalloutBlock';

const steps = [
  {
    number: 1,
    title: 'Consultation Call',
    body: 'Reach out through the request form on /contact or call us at 615-469-0703. Our care coordinator will schedule a 15-minute call to understand your goals, answer initial questions, and confirm that Paradigm is the right fit for what you\'re looking for. This is not a sales call. It is the first clinical conversation.',
  },
  {
    number: 2,
    title: 'Comprehensive Intake Assessment',
    body: 'Your first visit is three to four hours at our Franklin office. It includes a 100+ biomarker blood panel, DEXA body composition scan, VO2max cardiovascular testing, and DARI-Motion biomechanical analysis. Dr. Edwards or Dr. McEvoy conducts a full physician intake covering your health history, family history, and longevity goals. No other practice in Williamson County conducts this level of intake at this depth.',
  },
  {
    number: 3,
    title: 'Your Health Asset Management Plan',
    body: 'Within two weeks of your assessment, Dr. Edwards or Dr. McEvoy delivers your Health Asset Management Plan. This is not a follow-up letter summarizing your labs. It is a structured clinical document that maps your current biological status against your chronological age, identifies your specific risk vectors, and prescribes a personalized protocol for longevity optimization.',
    isHAMStep: true,
  },
  {
    number: 4,
    title: 'Membership Enrollment',
    body: 'After your assessment and HAM Plan delivery, you choose the membership tier that fits your goals and how deeply you want Paradigm involved in your ongoing care. Life Coach ($8,250/year) if you have a primary care relationship and want expert longevity optimization alongside it. Life Team ($11,000/year) if you want Paradigm as your complete medical home. Life Navigator ($25,000/year) for white-glove access with home visits and maximum physician availability.',
  },
  {
    number: 5,
    title: 'Ongoing Physician Partnership',
    body: 'Your membership includes regular physician visits on the cadence determined by your HAM Plan and tier. Direct physician access — not a portal queue, not a nurse practitioner standing in for your doctor. Dr. Edwards and Dr. McEvoy are the physicians you work with. Between visits, your clinical care team handles communication, specialist coordination, and care logistics so your physicians can focus on medicine.',
  },
  {
    number: 6,
    title: 'Annual Reassessment',
    body: 'Every year, we repeat the diagnostic protocol that produced your original HAM Plan. Your biomarkers, body composition, cardiovascular fitness, and movement quality are re-measured. Your HAM Plan is revised. Your protocol is updated. This is the compounding return on the investment you made in year one — each year the picture is more complete and the interventions are more precise.',
  },
];

export default function ProcessStepsExpanded() {
  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div
          className="relative pl-8 md:pl-6"
          style={{ borderLeft: '2px solid #E8EAF0' }}
        >
          <div className="flex flex-col gap-16 md:gap-12">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                {/* Circle marker */}
                <div
                  className="absolute -left-12 md:-left-10 w-12 h-12 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center"
                  style={{ border: '2px solid #2D6BE4' }}
                  aria-hidden="true"
                >
                  <span className="font-heading text-[20px] md:text-[18px] text-blue leading-none">
                    {step.number}
                  </span>
                </div>

                <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-4 ml-4">
                  {step.title}
                </h2>
                <p className="font-body text-body text-body leading-[1.65] max-w-[620px] ml-4">
                  {step.body}
                </p>
                {step.isHAMStep && (
                  <div className="ml-4">
                    <HAMCalloutBlock
                      eyebrow="PROPRIETARY FRAMEWORK"
                      headline="What Is a Health Asset Management Plan?"
                      body="The HAM Plan is the clinical framework that distinguishes Paradigm Health from every other longevity practice in the region. It treats your health as a compounding asset — one that requires active management, annual reassessment, and expert guidance to grow. Your HAM Plan documents your baseline biology, identifies the specific interventions that will move your markers in the right direction, and creates an annual measurement schedule so we know when the plan is working and when it needs to be revised. Every Paradigm membership includes a physician-authored HAM Plan. This is the document your care is built around."
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
