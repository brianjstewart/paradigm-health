import { Link } from 'react-router-dom';

export default function HeroSection() {
  const handleImageError = (e) => {
    e.currentTarget.parentElement.setAttribute('data-image-load-error', 'true');
  };

  return (
    <section className="bg-white min-h-[calc(100vh-68px)] md:min-h-0 flex flex-col md:flex-row">
      {/* Left column — text */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-6 pt-12 md:pt-12 pb-12 md:pb-12 md:max-w-[55%] lg:pl-[max(32px,calc((100vw-1200px)/2+32px))]">
        <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
          LONGEVITY MEDICINE
        </p>
        <h1 className="font-heading text-navy text-h1-desktop md:text-h1-tablet sm:text-h1-mobile leading-[1.15] tracking-[-0.02em] mb-6 max-w-[560px]">
          Medicine Designed Around How Long You Live, Not Just Whether You&rsquo;re Sick.
        </h1>
        <p className="font-body text-body text-[18px] leading-[1.6] mb-6 max-w-[480px] sm:max-w-none">
          Paradigm Health is a physician-led longevity practice built on two decades of research
          from Vanderbilt University Medical Center and Harvard Medical School. Our members don&rsquo;t
          manage symptoms. They manage decades.
        </p>
        {/* Credential lines — two beat read */}
        <div className="mb-6">
          <p className="font-body text-credential text-steel leading-[1.5] tracking-[0.02em]">
            Dr. David Edwards, MD/PhD — Dr. Matt McEvoy, MD
          </p>
          <p className="font-body text-credential text-steel leading-[1.5] tracking-[0.02em]">
            Combined 130+ peer-reviewed publications
          </p>
        </div>
        <p className="font-body text-credential text-steel leading-[1.5] italic mb-6">
          Accepting a limited number of new members.
        </p>
        <div className="flex flex-col sm:items-start gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center h-[52px] px-7 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button tracking-[0.02em] rounded-sm transition-colors duration-150 sm:w-full sm:justify-center"
          >
            Request a Consultation
          </Link>
          <Link
            to="/a-la-carte"
            className="font-body text-blue text-[14px] hover:underline sm:text-center"
          >
            Start with a single diagnostic assessment — from $150
          </Link>
        </div>
      </div>

      {/* Right column — image */}
      <div
        className="md:flex-none md:w-[45%] sm:w-full"
        data-photo-slot="hero-physician"
      >
        <div
          className="h-full w-full bg-slate"
          style={{ aspectRatio: '4/5' }}
        >
          <img
            src="/placeholder-hero.jpg"
            alt="Paradigm Health physician consultation office — Franklin, Tennessee"
            className="w-full h-full object-cover object-top"
            loading="eager"
            fetchPriority="high"
            onError={handleImageError}
            style={{ display: 'block' }}
          />
        </div>
      </div>
    </section>
  );
}
