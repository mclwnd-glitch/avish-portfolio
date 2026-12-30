import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT, SITE_META } from '../../data/content';
import { assetUrl } from '../../utils/asset';
import { useDesignerMode } from '../../context/DesignerModeContext';
import { useCursor } from '../../context/CursorContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
];

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { enabled: dmEnabled, toggle: dmToggle } = useDesignerMode();
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        data-dm-box
        className={`fixed inset-x-0 top-0 z-[77] transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-[#292929]/90 bg-[#0B0B0B]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 md:px-10 lg:px-14">
          {/* Left: AJ. Logo */}
          <Link
            to="/"
            data-dm-label="BRAND_MARK"
            data-dm-inspect="Custom Space Grotesk monogram. Orange period acts as focal anchor across the identity."
            onMouseEnter={() => setCursor('pointer')}
            onMouseLeave={resetCursor}
            className="group relative flex items-baseline font-display text-[26px] font-bold tracking-tightest text-[#F5F5F5] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF632B]"
            aria-label="Avish Jain — Home"
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
              {SITE_META.brandMark}
            </span>
            <span className="inline-block text-[#FF632B] transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </Link>

          {/* Desktop Right Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex lg:gap-10"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-dm-label={`NAV_${item.label.toUpperCase()}`}
                  data-dm-inspect={`Primary route link to ${item.label}. Active state indicated by orange underline sweep.`}
                  onMouseEnter={() => setCursor('pointer')}
                  onMouseLeave={resetCursor}
                  className={`group relative py-1 text-[13px] font-medium tracking-wide transition-colors ${
                    active ? 'text-[#F5F5F5]' : 'text-[#999999] hover:text-[#F5F5F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#FF632B] transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}

            <a
              href={assetUrl(SITE_META.cvPath)}
              download={SITE_META.cvFileName}
              data-dm-label="NAV_CV_CTA"
              data-dm-inspect="Direct PDF download using HTML download attribute resolved via Vite BASE_URL for GitHub Pages compatibility."
              onMouseEnter={() => setCursor('pointer')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-1.5 border border-[#292929] bg-[#141414]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F5F5F5] transition-all duration-300 hover:border-[#FF632B] hover:text-[#FF632B]"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Custom Editorial Mobile Menu */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[76] flex flex-col justify-between bg-[#0B0B0B] px-6 pb-10 pt-28 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-4'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col border-t border-[#292929]">
          {NAV_LINKS.map((item, idx) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                style={{ transitionDelay: `${menuOpen ? idx * 55 : 0}ms` }}
                className={`flex items-baseline justify-between border-b border-[#292929] py-5 font-display text-4xl font-medium tracking-tight transition-all duration-300 ${
                  active ? 'text-[#FF632B]' : 'text-[#F5F5F5]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#999999]">0{idx + 1}</span>
              </Link>
            );
          })}

          <a
            href={assetUrl(SITE_META.cvPath)}
            download={SITE_META.cvFileName}
            className="flex items-center justify-between border-b border-[#292929] py-5 font-display text-3xl font-medium tracking-tight text-[#F5F5F5] transition-colors hover:text-[#FF632B]"
          >
            <span>Download CV</span>
            <ArrowUpRight className="h-6 w-6 text-[#FF632B]" />
          </a>
        </nav>

        <div className="space-y-4">
          <div className="flex items-center justify-between border border-[#292929] p-3.5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                Signature Feature
              </p>
              <p className="text-sm text-[#F5F5F5]">Designer Mode</p>
            </div>
            <button
              type="button"
              onClick={() => {
                dmToggle();
                setMenuOpen(false);
              }}
              className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest ${
                dmEnabled
                  ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
                  : 'border-[#292929] text-[#F5F5F5]'
              }`}
            >
              {dmEnabled ? 'Active' : 'Enable'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#999999]">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-[#F5F5F5]">
              {CONTACT.email}
            </a>
            <span>{SITE_META.location}</span>
          </div>
        </div>
      </div>
    </>
  );
};
