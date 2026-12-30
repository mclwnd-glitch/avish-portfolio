import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { CONTACT, SITE_META } from '../../data/content';
import { assetUrl } from '../../utils/asset';
import { useCursor } from '../../context/CursorContext';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const { setCursor, resetCursor } = useCursor();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-dm-section="FOOTER / COLOPHON"
      className="border-t border-[#292929] bg-[#0B0B0B] text-[#F5F5F5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:px-10 md:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          {/* Left: AJ. Logo & Personal Line */}
          <div className="md:col-span-5">
            <Link
              to="/"
              onMouseEnter={() => setCursor('pointer')}
              onMouseLeave={resetCursor}
              className="inline-flex items-baseline font-display text-5xl font-bold tracking-tightest text-[#F5F5F5]"
            >
              {SITE_META.brandMark}
              <span className="text-[#FF632B]">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#999999]">
              {SITE_META.footerLine}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#999999]">
              {SITE_META.location} · {SITE_META.coordinates}
            </p>
          </div>

          {/* Middle: Direct Contact & CV */}
          <div className="md:col-span-4">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#999999]">
              Contact
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  onMouseEnter={() => setCursor('pointer')}
                  onMouseLeave={resetCursor}
                  className="link-underline text-[#F5F5F5] hover:text-[#FF632B]"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={assetUrl(SITE_META.cvPath)}
                  download={SITE_META.cvFileName}
                  onMouseEnter={() => setCursor('pointer')}
                  onMouseLeave={resetCursor}
                  className="group link-underline text-[#F5F5F5] hover:text-[#FF632B]"
                >
                  <span>Download CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li className="pt-1 font-mono text-[11px] text-[#999999]">
                {SITE_META.availability}
              </li>
            </ul>
          </div>

          {/* Right: Socials + Back to top */}
          <div className="flex flex-col justify-between gap-8 md:col-span-3 md:items-end">
            <div className="w-full md:text-right">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#999999]">
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-sm">
                {Object.values(CONTACT.socials).map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setCursor('pointer')}
                      onMouseLeave={resetCursor}
                      className="group inline-flex items-center gap-1.5 text-[#F5F5F5] transition-colors hover:text-[#FF632B]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#999999] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF632B]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              data-dm-label="BACK_TO_TOP"
              data-dm-inspect="Smooth scroll reset trigger with 1px hairline border and orange hover state."
              onMouseEnter={() => setCursor('pointer')}
              onMouseLeave={resetCursor}
              className="group inline-flex w-fit items-center gap-2 border border-[#292929] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-16 flex flex-col gap-3 border-t border-[#292929] pt-6 font-mono text-[11px] text-[#999999] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {SITE_META.copyrightName}. All rights reserved.
          </span>
          <span className="flex items-center gap-4">
            <Link to="/projects" className="hover:text-[#F5F5F5]">
              Projects
            </Link>
            <Link to="/about" className="hover:text-[#F5F5F5]">
              About
            </Link>
            <span className="text-[#FF632B]">Press D · Designer Mode</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
