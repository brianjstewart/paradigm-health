import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import FinalCTABlock from '../components/sections/FinalCTABlock';
import { Link } from 'react-router-dom';

export default function PhysicalTherapyPage() {
  return (
    <>
      <Helmet>
        <title>Physical Therapy — Griffin Moore, DPT — Paradigm Health</title>
        <meta
          name="description"
          content="Physical therapy and movement analysis at Paradigm Health with Griffin Moore, DPT — former rehabilitation director for MLB, NFL, NBA, UFC, and NCAA athletes."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/physical-therapy" />
      </Helmet>

      <PageHero
        headline="Physical Therapy at Paradigm Health."
        subheading="Led by Griffin Moore, DPT — former rehabilitation director for professional athletes across five major sports leagues."
      />

      {/* Service description */}
      <section className="bg-white py-16 md:py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-reading mx-auto space-y-6">
            <p className="font-body text-body text-body leading-[1.65]">
              [Full description of physical therapy services — content production task. Cover: who PT
              services are designed for, DARI-Motion integration, how PT fits within the overall
              Paradigm care model, Griffin Moore&rsquo;s background with professional athletes.]
            </p>
            <p className="font-body text-body text-body leading-[1.65]">
              [Second paragraph — content production task]
            </p>
            <p className="font-body text-body text-body leading-[1.65]">
              [Third paragraph — content production task]
            </p>

            <div className="pt-4">
              <Link
                to="/contact?service=physical-therapy"
                className="inline-flex items-center justify-center h-12 px-6 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
              >
                Book a PT Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCTABlock
        headline="Ready to start with physical therapy at Paradigm?"
        subheading="Our care coordinator will connect you with Griffin Moore, DPT to discuss your goals."
        primaryCtaHref="/contact?service=physical-therapy"
        primaryCtaLabel="Book a PT Consultation"
      />
    </>
  );
}
