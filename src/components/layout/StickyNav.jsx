import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { primaryNavLinks, practice } from '../../data/navigation';

export default function StickyNav() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isScrolled = useScrollPosition(10);
  const drawerRef = useRef(null);
  const hamburgerRef = useRef(null);

  useFocusTrap(drawerRef, drawerOpen);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  // Prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    hamburgerRef.current?.focus();
  };

  return (
    <>
      <nav
        className={[
          'fixed top-0 left-0 right-0 z-50 bg-navy',
          isScrolled ? 'border-b border-white/10' : '',
        ].join(' ')}
        aria-label="Main navigation"
      >
        <div className="max-w-layout mx-auto px-6 flex items-center justify-between h-[68px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            aria-label="Paradigm Health — home"
          >
            <span className="font-heading text-white text-[22px] leading-none tracking-tight">
              Paradigm Health
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {primaryNavLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  [
                    'font-body font-medium text-nav-link text-white transition-colors duration-150',
                    isActive ? 'text-blue' : 'hover:text-blue',
                  ].join(' ')
                }
                aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop right: phone + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={practice.phoneTel}
              className="font-body text-nav-link text-steel-light hover:text-white transition-colors duration-150"
            >
              {practice.phone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-11 px-5 bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150 flex-shrink-0"
            >
              Request a Consultation
            </Link>
          </div>

          {/* Mobile: CTA + hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-10 px-4 bg-blue hover:bg-blue-hover text-white font-body font-medium text-[14px] rounded-sm transition-colors duration-150"
            >
              Consult
            </Link>
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="flex flex-col justify-center gap-[5px] w-10 h-10 p-2"
            >
              <span className="block w-full h-[1.5px] bg-white rounded-full" />
              <span className="block w-full h-[1.5px] bg-white rounded-full" />
              <span className="block w-full h-[1.5px] bg-white rounded-full" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy lg:hidden"
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          ref={drawerRef}
        >
          <div className="flex flex-col h-full">
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 h-[68px] flex-shrink-0">
              <Link
                to="/"
                onClick={closeDrawer}
                className="font-heading text-white text-[22px] leading-none"
                aria-label="Paradigm Health — home"
              >
                Paradigm Health
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center text-white"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-6 py-8 flex flex-col gap-2" aria-label="Mobile navigation">
              {primaryNavLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    [
                      'font-body font-medium text-[18px] text-white py-4 block min-h-[56px] flex items-center border-b border-white/10',
                      isActive ? 'text-blue' : '',
                    ].join(' ')
                  }
                  aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                onClick={closeDrawer}
                className={({ isActive }) =>
                  [
                    'font-body font-medium text-[18px] text-white py-4 block min-h-[56px] flex items-center border-b border-white/10',
                    isActive ? 'text-blue' : '',
                  ].join(' ')
                }
              >
                Request a Consultation
              </NavLink>
            </nav>

            {/* Phone at bottom */}
            <div className="px-6 py-8 border-t border-white/10">
              <a
                href={practice.phoneTel}
                className="font-body text-steel-muted text-nav-link"
              >
                {practice.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
