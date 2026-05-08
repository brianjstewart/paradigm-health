import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/sections/HeroSection';
import TrustBar from '../components/sections/TrustBar';
import ProblemSection from '../components/sections/ProblemSection';
import SolutionSection from '../components/sections/SolutionSection';
import TeamCredentialsSection from '../components/sections/TeamCredentialsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import OfferOverviewSection from '../components/sections/OfferOverviewSection';
import ProcessStepsPreview from '../components/sections/ProcessStepsPreview';
import FinalCTABlock from '../components/sections/FinalCTABlock';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Longevity Medicine Franklin and Nashville, Tennessee — Paradigm Health</title>
        <meta
          name="description"
          content="Paradigm Health is a membership-based longevity medicine practice in Franklin, TN. Founded by board-certified physicians with Vanderbilt and Harvard pedigrees."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/" />
      </Helmet>

      <HeroSection />
      <TrustBar />
      <ProblemSection />
      <SolutionSection />
      <TeamCredentialsSection />
      <TestimonialsSection />
      <OfferOverviewSection />
      <ProcessStepsPreview />
      <FinalCTABlock
        headline="The number of physicians who built what Dr. Edwards and Dr. McEvoy built — and then left to practice it — is very small. The number of members they can take is too."
        subheading="Our care coordinator responds to consultation requests within one business day."
        secondaryLink="/a-la-carte"
        secondaryLinkLabel="Prefer to start with a single assessment? A la carte diagnostics from $150"
      />
    </>
  );
}
