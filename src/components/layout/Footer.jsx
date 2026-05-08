import { Link } from 'react-router-dom';
import { practice, footerNavLinks, footerLegalLinks } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="bg-navy" aria-label="Site footer">
      {/* Main footer columns */}
      <div className="max-w-layout mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Practice info */}
          <div>
            <Link to="/" className="inline-block mb-4" aria-label="Paradigm Health — home">
              <span className="font-heading text-white text-[20px] leading-none">Paradigm Health</span>
            </Link>
            <p className="font-body text-steel-light text-[14px] leading-relaxed mb-6">
              Membership-based longevity medicine in Franklin, Tennessee.
            </p>
            <address className="not-italic font-body text-[14px] text-steel-light leading-relaxed space-y-2">
              <p>{practice.address}</p>
              <p>
                <a
                  href={practice.phoneTel}
                  className="hover:text-white transition-colors duration-150"
                >
                  {practice.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${practice.email}`}
                  className="hover:text-white transition-colors duration-150"
                >
                  {practice.email}
                </a>
              </p>
            </address>
          </div>

          {/* Column 2: Site navigation */}
          <nav aria-label="Footer navigation">
            <p className="font-body font-semibold text-white text-[13px] uppercase tracking-[0.1em] mb-4">
              Navigation
            </p>
            <ul className="space-y-3" role="list">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-steel-light text-[14px] hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Legal links */}
          <nav aria-label="Legal navigation">
            <p className="font-body font-semibold text-white text-[13px] uppercase tracking-[0.1em] mb-4">
              Legal
            </p>
            <ul className="space-y-3" role="list">
              {footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-steel-light text-[14px] hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-layout mx-auto px-6 py-6 flex flex-col gap-2">
          <p className="font-body text-steel text-small">
            &copy; 2026 Paradigm Health, PLLC. All rights reserved.
          </p>
          <p className="font-body text-steel text-small">
            This site does not provide medical advice. Content is for informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
