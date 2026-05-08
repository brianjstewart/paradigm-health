import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import ConsultationForm from '../components/forms/ConsultationForm';
import FeaturedTestimonial from '../components/blocks/FeaturedTestimonial';
import { practice } from '../data/navigation';

export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Request a Consultation — Paradigm Health Franklin Tennessee</title>
        <meta
          name="description"
          content="Submit a consultation request to Paradigm Health. Our team will contact you within one business day to schedule your pre-consultation call."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/contact" />
      </Helmet>

      <PageHero
        headline="You've Decided to Take Your Health Seriously. We Built a Practice Around Exactly That."
        subheading="Fill out the form below. Our care coordinator will contact you within one business day to schedule your 15-minute pre-consultation call."
      />

      {/* Two-column layout */}
      <section className="bg-white py-16 md:py-12 sm:py-8">
        <div className="max-w-layout mx-auto px-6">
          <div className="flex gap-16 md:gap-12 lg:flex-row flex-col">
            {/* Left: form */}
            <div className="flex-1 max-w-form">
              <ConsultationForm />
            </div>

            {/* Right: sidebar (desktop only) */}
            <aside className="lg:w-[360px] lg:flex-shrink-0 hidden lg:flex flex-col gap-8">
              <FeaturedTestimonial quote={null} attribution={null} />
              <div className="space-y-2">
                <p className="font-body text-credential text-steel leading-[1.5] tracking-[0.02em]">
                  Dr. David Edwards, MD/PhD — Dr. Matt McEvoy, MD | Vanderbilt University Medical
                  Center | Harvard Medical School
                </p>
              </div>
              <div className="space-y-2">
                <p>
                  <a
                    href={practice.phoneTel}
                    className="font-body font-medium text-nav-link text-body hover:text-blue transition-colors duration-150"
                  >
                    {practice.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${practice.email}`}
                    className="font-body text-blue text-nav-link hover:underline"
                  >
                    {practice.email}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
