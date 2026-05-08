import { trustBarItems } from '../../data/trustBar';

function StarRating({ count = 5 }) {
  return (
    <span className="flex gap-[3px]" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <title>5 out of 5 stars</title>
          <path
            d="M7 1l1.545 3.09L12 4.636l-2.5 2.454.59 3.41L7 8.909l-3.09 1.591.59-3.41L2 4.636l3.455-.546L7 1z"
            fill="#E8A838"
          />
        </svg>
      ))}
    </span>
  );
}

function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.29a3.67 3.67 0 01-1.59 2.4v2h2.58c1.51-1.39 2.4-3.44 2.4-5.86z" fill="#4285F4"/>
      <path d="M8 16c2.16 0 3.97-.72 5.29-1.94l-2.58-2a4.78 4.78 0 01-7.13-2.52H1.04v2.06A8 8 0 008 16z" fill="#34A853"/>
      <path d="M3.58 9.54A4.8 4.8 0 013.58 6.46V4.4H1.04a8 8 0 000 7.2l2.54-2.06z" fill="#FBBC05"/>
      <path d="M8 3.18c1.22 0 2.3.42 3.16 1.24l2.37-2.37A7.98 7.98 0 008 0 8 8 0 001.04 4.4l2.54 2.06A4.77 4.77 0 018 3.18z" fill="#EA4335"/>
    </svg>
  );
}

export default function TrustBar() {
  return (
    <div className="bg-white border-t border-border-light">
      {/* Desktop: single row */}
      <div className="hidden md:flex max-w-layout mx-auto px-6 h-[72px] items-center justify-between gap-8">
        {trustBarItems.map((item, i) => {
          if (item.type === 'google-reviews') {
            const content = (
              <div className="flex items-center gap-2 flex-shrink-0">
                <GoogleG />
                <StarRating count={item.starCount} />
                <span className="font-body font-medium text-label text-body">{item.label}</span>
              </div>
            );
            return item.href ? (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity duration-150"
              >
                {content}
              </a>
            ) : (
              <div key={i}>{content}</div>
            );
          }
          return (
            <div key={i} className="flex-shrink-0">
              <span className="font-body font-medium text-label text-body">{item.label}</span>
            </div>
          );
        })}
      </div>

      {/* Mobile: horizontal scroll, 2 items visible at a time */}
      <div className="md:hidden relative overflow-hidden">
        <div
          className="flex items-center gap-8 overflow-x-auto px-6 h-[60px]"
          style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
        >
          {trustBarItems.map((item, i) => {
            if (item.type === 'google-reviews') {
              return (
                <div
                  key={i}
                  className="flex items-center gap-2 flex-shrink-0"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <GoogleG />
                  <StarRating count={item.starCount} />
                  <span className="font-body font-medium text-[13px] text-body whitespace-nowrap">{item.label}</span>
                </div>
              );
            }
            return (
              <div
                key={i}
                className="flex-shrink-0"
                style={{ scrollSnapAlign: 'start' }}
              >
                <span className="font-body font-medium text-[13px] text-body whitespace-nowrap">{item.label}</span>
              </div>
            );
          })}
        </div>
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-12 pointer-events-none"
          style={{ background: 'linear-gradient(to right, transparent, white)' }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
