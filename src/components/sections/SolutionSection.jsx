import { useScrollReveal } from '../../hooks/useScrollReveal';
import DocumentPageIcon from '../icons/DocumentPageIcon';
import CrosshairTargetIcon from '../icons/CrosshairTargetIcon';
import TeamCirclesIcon from '../icons/TeamCirclesIcon';

const columns = [
  {
    Icon: DocumentPageIcon,
    title: 'Your Health Asset Management Plan',
    body: 'Every Paradigm member receives a physician-designed Health Asset Management Plan. Not a summary of today\'s visit. A document that maps your biological age against your chronological age, identifies your specific risk vectors, and prescribes a protocol for optimization — reviewed and updated every year.',
  },
  {
    Icon: CrosshairTargetIcon,
    title: 'Diagnostic Precision',
    body: 'We measure what standard labs miss. DEXA body composition scans, VO2max cardiovascular testing, DARI-Motion biomechanical analysis, and 100+ biomarker panels give us the data to see where you are with precision that a twelve-minute visit cannot produce. This is medicine built on evidence, not intuition.',
  },
  {
    Icon: TeamCirclesIcon,
    title: 'A Team, Not a Transaction',
    body: 'Dr. Edwards and Dr. McEvoy designed their care model around direct physician relationships — not a nurse practitioner visit with a physician review at the end. Your membership includes access to both physicians, integrated physical therapy with Griffin Moore DPT (former rehabilitation director for MLB, NFL, NBA, UFC, and NCAA athletes), and a clinical care team that handles the coordination work so your physicians can focus on medicine.',
  },
];

export default function SolutionSection() {
  const containerRef = useScrollReveal({ staggerDelay: 150, duration: 300, translateY: 12 });

  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow mx-auto text-center mb-16 md:mb-12">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            THE PARADIGM APPROACH
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile">
            Medicine that starts with the full picture.
          </h2>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {columns.map(({ Icon, title, body }) => (
            <div key={title} data-reveal>
              <Icon className="mb-6" />
              <h3 className="font-body font-semibold text-[18px] text-navy mb-4">{title}</h3>
              <p className="font-body text-body text-body leading-[1.65]">{body}</p>
            </div>
          ))}
        </div>

        <p className="font-body text-steel text-[15px] text-center mt-12 md:mt-8">
          The practice accepts a limited number of members so that the care standard is never
          compromised by volume.
        </p>
      </div>
    </section>
  );
}
