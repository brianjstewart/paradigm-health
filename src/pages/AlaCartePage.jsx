import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import DiagnosticServiceCards from '../components/sections/DiagnosticServiceCards';
import UpgradePathBridge from '../components/sections/UpgradePathBridge';
import AlaCarteBookingForm from '../components/forms/AlaCarteBookingForm';
import { practice } from '../data/navigation';

// Calendar embed URL — set to null until Brian confirms
const CALENDAR_URL = null;

export default function AlaCartePage() {
  return (
    <>
      <Helmet>
        <title>Diagnostic Assessments — DEXA, VO2max, DARI-Motion — Paradigm Health</title>
        <meta
          name="description"
          content="Book a single diagnostic assessment at Paradigm Health for $150. DEXA scan, VO2max cardiovascular testing, and DARI-Motion biomechanical analysis. No membership required."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/a-la-carte" />
      </Helmet>

      <PageHero
        headline="Experience Paradigm's Diagnostic Methodology. No Membership Required."
        subheading="DEXA body composition scanning, VO2max cardiovascular testing, and DARI-Motion biomechanical analysis are each available as standalone assessments at $150. No membership required. No ongoing commitment."
      />

      <DiagnosticServiceCards />

      {/* Member discount callout */}
      <section className="bg-white py-8">
        <div className="max-w-layout mx-auto px-6">
          <p className="font-body text-body text-[15px] text-center max-w-narrow mx-auto">
            Paradigm Health members receive a 10&ndash;20% discount on a la carte assessments. If you are
            considering membership, a la carte pricing includes that discount from day one of your
            membership.
          </p>
        </div>
      </section>

      <UpgradePathBridge />

      {/* Booking section */}
      <section id="booking" className="bg-white py-16 md:py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          <div className="max-w-form mx-auto">
            <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-8">
              Book Your Assessment
            </h2>
            <AlaCarteBookingForm />
            <p className="mt-8 font-body text-steel text-[14px] text-center">
              Prefer to call?{' '}
              <a href={practice.phoneTel} className="text-blue hover:underline">
                {practice.phone}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
