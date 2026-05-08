import { Helmet } from 'react-helmet-async';
import PageHero from '../components/sections/PageHero';
import PhysicianFullBio from '../components/sections/PhysicianFullBio';
import SupportingTeamGrid from '../components/sections/SupportingTeamGrid';
import HowCareIsDelivered from '../components/sections/HowCareIsDelivered';
import FinalCTABlock from '../components/sections/FinalCTABlock';
import { physicians } from '../data/physicians';

export default function TeamPage() {
  return (
    <>
      <Helmet>
        <title>Our Team — Dr. David Edwards, Dr. Matt McEvoy — Paradigm Health</title>
        <meta
          name="description"
          content="Meet the founding physicians of Paradigm Health — Dr. David Edwards (MD/PhD, Vanderbilt, Harvard) and Dr. Matt McEvoy (MD, 130+ publications)."
        />
        <link rel="canonical" href="https://www.paradigmhealth.org/team" />
      </Helmet>

      <PageHero
        headline="The Physicians Who Built Paradigm Health."
        subheading="Dr. David Edwards and Dr. Matt McEvoy did not start a wellness practice. They built a medicine that takes longevity as seriously as the research evidence requires."
      />

      {physicians.map((physician) => (
        <PhysicianFullBio key={physician.id} physician={physician} />
      ))}

      <SupportingTeamGrid />
      <HowCareIsDelivered />

      <FinalCTABlock
        headline="Questions about our team or approach?"
        subheading="Our care coordinator can answer specific questions about how Paradigm's physicians work and whether the practice is the right fit."
      />
    </>
  );
}
