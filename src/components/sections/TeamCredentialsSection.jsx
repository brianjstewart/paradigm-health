import { Link } from 'react-router-dom';
import { physicians, supportingTeam } from '../../data/physicians';

function PhysicianBlock({ physician, index }) {
  const isRight = index % 2 !== 0;

  return (
    <div
      className={`flex gap-12 md:gap-8 sm:flex-col mb-16 md:mb-12 ${
        isRight ? 'md:flex-row-reverse' : 'md:flex-row'
      } flex-col`}
    >
      {/* Photo */}
      <div
        className="md:w-[48%] sm:w-full bg-slate flex-shrink-0"
        data-photo-slot={physician.homepagePhotoSlot}
        style={{ aspectRatio: '4/5' }}
      />

      {/* Text */}
      <div className="flex flex-col justify-center md:w-[52%]">
        <h3 className="font-heading text-navy text-h3 mb-2">{physician.name}</h3>
        <p className="font-body text-credential text-steel leading-[1.5] tracking-[0.02em] mb-4">
          {physician.credentialLine}
        </p>
        {physician.homepageBioExcerpt ? (
          <p className="font-body text-body text-body leading-[1.65] mb-4">
            {physician.homepageBioExcerpt}
          </p>
        ) : (
          <p className="font-body text-steel text-[14px] italic mb-4">
            [Bio excerpt — content production task]
          </p>
        )}
        <Link
          to="/team"
          className="font-body font-medium text-label text-blue hover:underline inline-flex items-center gap-1"
        >
          Full bio and publications
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default function TeamCredentialsSection() {
  return (
    <section className="bg-white py-24 md:py-16 sm:py-12">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-narrow mb-12">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            THE PHYSICIANS
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile">
            Not advisors. Not coaches. Physicians.
          </h2>
        </div>

        {physicians.map((physician, i) => (
          <PhysicianBlock key={physician.id} physician={physician} index={i} />
        ))}

        {/* Supporting team strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-border-light">
          {supportingTeam.map((member) => (
            <div key={member.id}>
              <h4 className="font-body font-semibold text-[16px] text-navy mb-1">{member.name}</h4>
              <p className="font-body text-credential text-steel mb-2">{member.title}</p>
              {member.bio ? (
                <p className="font-body text-body text-[14px] leading-relaxed">{member.bio}</p>
              ) : (
                <p className="font-body text-steel text-[13px] italic">[Bio — confirm with Brian]</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
