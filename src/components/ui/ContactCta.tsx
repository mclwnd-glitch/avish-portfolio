import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT } from '../../data/content';
import { Magnetic } from './Magnetic';
import { Reveal } from './Reveal';
import { useCursor } from '../../context/CursorContext';

export const ContactCta: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section
      data-dm-section="CTA / CONTACT HANDOFF"
      className="relative border-t border-[#292929] bg-[#141414] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Reveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                04 — Start a conversation
              </p>
              <h2 className="font-display text-[clamp(2.8rem,7.2vw,6.8rem)] font-medium leading-[0.95] tracking-tightest text-[#F5F5F5]">
                Have something
                <br />
                in <span className="font-editorial-italic text-[#FF632B]">mind?</span>
              </h2>
              <p className="mt-6 font-display text-2xl text-[#999999] md:text-4xl">
                Let's talk about it.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${CONTACT.email}`}
                data-dm-label="CTA_EMAIL_LINK"
                data-dm-inspect="Interactive mailto link with hairline underline that sweeps orange on hover."
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className="link-editorial font-display text-xl text-[#F5F5F5] transition-colors hover:text-[#FF632B] sm:text-2xl md:text-3xl"
              >
                {CONTACT.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className="inline-flex items-center gap-1.5 border border-[#292929] bg-[#0B0B0B] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#999999] transition-colors hover:border-[#FF632B] hover:text-[#F5F5F5]"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF632B]" />
                    <span className="text-[#FF632B]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </Reveal>
          </div>

          <div className="flex lg:col-span-3 lg:justify-end">
            <Magnetic strength={0.35}>
              <Link
                to="/about#contact"
                data-dm-label="CIRCULAR_CONTACT_BTN"
                data-dm-inspect="Magnetic circular arrow CTA (148px desktop). Rotates diagonal icon on hover and navigates directly to /about#contact."
                className="group relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#FF632B] bg-[#FF632B] text-[#0B0B0B] transition-all duration-500 hover:bg-[#0B0B0B] hover:text-[#FF632B] md:h-40 md:w-40"
                aria-label="Go to Contact section"
              >
                <ArrowUpRight className="h-9 w-9 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12 md:h-11 md:w-11" />
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                  Say Hello
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
};
