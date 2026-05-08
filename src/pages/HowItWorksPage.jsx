import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import ProcessStepsExpanded from '../components/sections/ProcessStepsExpanded';
import DiagnosticMethodologyGrid from '../components/sections/DiagnosticMethodologyGrid';
import AccordionFAQ from '../components/blocks/AccordionFAQ';
import FinalCTABlock from '../components/sections/FinalCTABlock';

const faqItems = [
  {
    id: 'emergency',
    question: 'Does Paradigm Health handle emergency care?',
    answer: 'Paradigm Health is not an emergency room and should not be your first contact in a medical emergency. In any emergency, call 911 or go to your nearest emergency facility. What Paradigm does provide is what standard emergency and urgent care cannot: continuity. Your HAM Plan, your biomarker history, and your physician relationship mean that when you do interact with the emergency system, Paradigm can provide context, coordinate with specialists, and ensure your care is informed by your full history.',
  },
  {
    id: 'primary-care',
    question: 'Can I still keep my current primary care physician?',
    answer: 'Yes, and for Life Coach members, this is the expectation. Paradigm does not replace your primary care relationship unless you want it to — Life Team and Life Navigator members use Paradigm as their primary medical home, but Life Coach members work with Paradigm as a longevity specialist alongside their existing primary care relationship. We coordinate with your other physicians and provide records and consultation notes on request.',
  },
  {
    id: 'specialists',
    question: 'Do you work with specialists?',
    answer: 'Yes. Paradigm physicians coordinate specialist referrals and, where appropriate, review specialist recommendations in the context of your HAM Plan. We do not operate as a gatekeeper — if you need a specialist, we help you access the right one and ensure they have the clinical context to understand your full picture.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Helmet>
        <title>How Paradigm Health Works — Longevity Medicine Process</title>
        <meta
          name="description"
          content="What to expect when you work with Paradigm Health — from your initial longevity assessment to your personalized Health Asset Management Plan."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/how-it-works" />
      </Helmet>

      <PageHero
        headline="What to Expect When You Work With Paradigm Health."
        subheading="Every path through Paradigm is direct, unhurried, and designed by the physicians themselves. Here is what the process looks like from first contact to ongoing care."
      />
      <ProcessStepsExpanded />
      <DiagnosticMethodologyGrid />

      {/* Who Paradigm Is Right For */}
      <section className="bg-white py-16 md:py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-narrow mx-auto">
            <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-8">
              Is Paradigm the right practice for you?
            </h2>
            <div className="space-y-6">
              <p className="font-body text-body text-body leading-[1.65]">
                Paradigm Health is not the right fit for everyone, and we prefer to be direct about
                that. The practice was designed for people who are not waiting for something to go
                wrong — people who approach their health with the same seriousness they bring to their
                financial or professional decisions.
              </p>
              <p className="font-body text-body text-body leading-[1.65]">
                Our members are typically in their 40s, 50s, and 60s. Many are executives, business
                owners, and professionals who have excellent access to standard care and find it
                insufficient. Some have read Peter Attia&rsquo;s work on longevity and want a physician who
                practices what the research recommends. Some have a family history that makes the
                standard &ldquo;wait and see&rdquo; posture feel unacceptable. Some simply want to know, with
                clinical precision, where they stand.
              </p>
              <p className="font-body text-body text-body leading-[1.65]">
                If you want a physician who will spend the time to understand your full picture — and
                who has the credentials and the diagnostic tools to do it at depth — Paradigm was
                built for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AccordionFAQ
        items={faqItems}
        eyebrow="COMMON QUESTIONS"
        headline="What we get asked before the first call."
        allowMultipleOpen={true}
      />

      <FinalCTABlock
        headline="Ready to get a complete picture of your health?"
        subheading="Consultation requests are reviewed within one business day. The first call is fifteen minutes."
        secondaryLink="/a-la-carte"
        secondaryLinkLabel="Or start with a single diagnostic from $150 →"
      />
    </>
  );
}
