import { supportingTeam } from '../../data/physicians';

export default function SupportingTeamGrid() {
  return (
    <section className="bg-white py-16 md:py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="mb-12">
          <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-6">
            THE EXTENDED TEAM
          </p>
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile">
            Beyond the physicians.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {supportingTeam.map((member) => (
            <div key={member.id}>
              {/* No photo at launch — text only */}
              <h3 className="font-body font-semibold text-[18px] text-navy mb-1">{member.name}</h3>
              <p className="font-body text-credential text-steel mb-3">{member.title}</p>
              {member.bio ? (
                <p className="font-body text-body text-body leading-[1.65]">{member.bio}</p>
              ) : (
                <p className="font-body text-steel text-[14px] italic">[Bio — confirm with Brian]</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
