import { Link } from 'react-router-dom';

export default function PhysicianFullBio({ physician }) {
  const isRight = physician.photoSide === 'right';

  return (
    <section className="bg-white py-16 md:py-12 sm:py-8 border-b border-border-light">
      <div className="max-w-layout mx-auto px-6">
        <div
          className={`flex gap-16 md:gap-12 sm:flex-col ${
            isRight ? 'md:flex-row-reverse' : 'md:flex-row'
          } flex-col`}
        >
          {/* Photo */}
          <div
            className="md:w-[40%] sm:w-full bg-slate flex-shrink-0"
            data-photo-slot={physician.teamPhotoSlot}
            style={{ aspectRatio: '3/4' }}
          />

          {/* Content */}
          <div className="flex-1">
            <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet mb-4">
              {physician.name}
            </h2>

            {/* Credential list */}
            <ul className="mb-6 space-y-1" role="list">
              {physician.credentialList.map((cred) => (
                <li
                  key={cred}
                  className="font-body text-credential text-steel leading-[1.8] tracking-[0.02em]"
                >
                  {cred}
                </li>
              ))}
            </ul>

            {/* Narrative */}
            {physician.teamPageNarrative ? (
              <div className="font-body text-body text-body leading-[1.65] mb-6 space-y-4">
                {physician.teamPageNarrative.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="font-body text-steel text-[14px] italic mb-6">
                [Career narrative — content production task]
              </p>
            )}

            {/* Direct quote */}
            {physician.directQuote ? (
              <blockquote
                className="mb-6 pl-5 font-heading text-navy text-[20px] italic leading-[1.5]"
                style={{ borderLeft: '3px solid #2D6BE4' }}
              >
                &ldquo;{physician.directQuote}&rdquo;
              </blockquote>
            ) : (
              <div
                className="mb-6 pl-5 py-2"
                style={{ borderLeft: '3px solid #2D6BE4' }}
              >
                <p className="font-body text-steel text-[14px] italic">
                  [Direct quote from physician — content production task]
                </p>
              </div>
            )}

            {/* Publication link */}
            {physician.publicationProfileHref && (
              <a
                href={physician.publicationProfileHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body font-medium text-blue text-label hover:underline inline-flex items-center gap-1"
              >
                View publication profile
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M9 2h4v4M13 2L7 8M5 4H3a1 1 0 00-1 1v7a1 1 0 001 1h7a1 1 0 001-1v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
