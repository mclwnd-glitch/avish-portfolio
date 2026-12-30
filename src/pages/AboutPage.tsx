import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail, MapPin, Plus, Minus } from 'lucide-react';
import { ABOUT_PAGE, CONTACT, SITE_META } from '../data/content';
import { assetUrl } from '../utils/asset';
import { Reveal } from '../components/ui/Reveal';
import { Magnetic } from '../components/ui/Magnetic';
import { BeyondDesignStack } from '../components/ui/BeyondDesignStack';
import { DesignerNote } from '../components/designer-mode/DesignerNote';
import { useCursor } from '../context/CursorContext';

export const AboutPage: React.FC = () => {
  const [openRow, setOpenRow] = useState<string>('01');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    document.title = 'About & Contact — Avish Jain | UI/UX Designer';
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <>
      {/* SECTION 01 — INTRODUCTION */}
      <section
        data-dm-section="01 / ABOUT INTRO"
        className="border-b border-[#292929] bg-[#0B0B0B] pb-20 pt-12 md:pb-28 md:pt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                  01 — About Avish Jain
                </p>
                <h1 className="font-display text-[clamp(3.1rem,7.8vw,7rem)] font-medium leading-[0.94] tracking-tightest text-[#F5F5F5]">
                  Hey, I'm <span className="font-editorial-italic text-[#FF632B]">Avish.</span>
                </h1>

                <div className="mt-10 space-y-6">
                  {ABOUT_PAGE.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="max-w-[58ch] text-base leading-[1.8] text-[#C8C8C8] sm:text-lg"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Quick Metadata Row from CV */}
                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#292929] pt-8 sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                      Based In
                    </p>
                    <p className="mt-1.5 text-sm text-[#F5F5F5]">{SITE_META.location}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                      Languages
                    </p>
                    <p className="mt-1.5 text-sm text-[#F5F5F5]">
                      {SITE_META.languages.join(' · ')}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                      Availability
                    </p>
                    <p className="mt-1.5 text-sm text-[#FF632B]">{SITE_META.availability}</p>
                  </div>
                </div>

                <div className="mt-10">
                  <Magnetic strength={0.2}>
                    <a
                      href={assetUrl(SITE_META.cvPath)}
                      download={SITE_META.cvFileName}
                      data-dm-label="ABOUT_CV_DOWNLOAD"
                      data-dm-inspect="Direct download of Avish Jain's actual uploaded PDF resume."
                      className="group inline-flex items-center gap-2.5 bg-[#FF632B] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B0B0B] transition-colors hover:bg-[#F5F5F5]"
                    >
                      <span>Download CV</span>
                      <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                    </a>
                  </Magnetic>
                </div>
              </Reveal>
            </div>

            {/* Large B&W Portrait with Interactive Color Reveal on Hover */}
            <Reveal clip delay={0.1} className="lg:col-span-5">
              <div
                data-dm-box
                data-dm-label="COLOR_REVEAL_PORTRAIT"
                data-dm-inspect="CSS grayscale filter transitions smoothly to full color on hover or keyboard focus."
                tabIndex={0}
                onMouseEnter={() => setCursor('pointer')}
                onMouseLeave={resetCursor}
                className="group relative overflow-hidden border border-[#292929] bg-[#141414] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF632B]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={assetUrl(SITE_META.portraitPath)}
                    alt="Avish Jain portrait"
                    className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 ease-editorial group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292929] bg-[#0B0B0B] px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                  <span>Hover to reveal color</span>
                  <span className="text-[#FF632B]">● REAL PHOTO</span>
                </div>
              </div>
              <div className="mt-2">
                <DesignerNote arrow="up">Real photo — no stock portraits used</DesignerNote>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 02 — WHAT I DO */}
      <section
        data-dm-section="02 / CAPABILITIES"
        className="border-b border-[#292929] bg-[#141414] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                02 — Capabilities
              </p>
              <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
                What I Do<span className="text-[#FF632B]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#999999]">
              Select any row to expand how I approach that part of the design process.
            </p>
          </Reveal>

          <div className="divide-y divide-[#292929] border-y border-[#292929]">
            {ABOUT_PAGE.whatIDo.map((item) => {
              const isOpen = openRow === item.number;
              return (
                <div key={item.number} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenRow(isOpen ? '' : item.number)}
                    aria-expanded={isOpen}
                    onMouseEnter={() => setCursor('pointer')}
                    onMouseLeave={resetCursor}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-10">
                      <span
                        className={`font-mono text-sm transition-colors ${
                          isOpen ? 'text-[#FF632B]' : 'text-[#777777]'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-2xl font-medium tracking-tight transition-colors sm:text-3xl md:text-4xl ${
                          isOpen
                            ? 'text-[#FF632B]'
                            : 'text-[#F5F5F5] group-hover:text-[#FF632B]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-colors group-hover:border-[#FF632B] group-hover:text-[#FF632B]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {/* Smooth CSS grid accordion transition */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-11 sm:pl-16 md:grid-cols-12">
                        <p className="max-w-2xl text-base leading-relaxed text-[#C8C8C8] md:col-span-7">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap items-start gap-2 md:col-span-5 md:justify-end">
                          {item.deliverables.map((d) => (
                            <span
                              key={d}
                              className="border border-[#292929] bg-[#0B0B0B] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#999999]"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — TOOLS I USE */}
      <section
        data-dm-section="03 / TOOLS"
        className="border-b border-[#292929] bg-[#0B0B0B] py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                03 — Toolkit
              </p>
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
                Tools I Use<span className="text-[#FF632B]">.</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#999999]">
              No arbitrary percentage bars. Just the stack.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-px border border-[#292929] bg-[#292929] sm:grid-cols-3 lg:grid-cols-7">
            {ABOUT_PAGE.tools.map((tool) => (
              <div
                key={tool.name}
                data-dm-box
                className="group flex min-h-[168px] flex-col justify-between bg-[#0B0B0B] p-5 transition-colors duration-300 hover:bg-[#141414]"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#292929] font-mono text-sm font-medium text-[#F5F5F5] transition-colors duration-300 group-hover:border-[#FF632B] group-hover:text-[#FF632B]">
                  {tool.code}
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[15px] font-medium leading-snug text-[#F5F5F5] xl:text-base">
                    {tool.name}
                  </h3>
                  <p className="mt-1 font-mono text-[9.5px] uppercase leading-snug tracking-wider text-[#888888]">
                    {tool.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — EDUCATION & EXPERIENCE */}
      <section
        data-dm-section="04 / TIMELINE"
        className="border-b border-[#292929] bg-[#141414] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal className="mb-16">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
              04 — Path So Far
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
              Education & Experience<span className="text-[#FF632B]">.</span>
            </h2>
          </Reveal>

          <div className="relative border-l border-[#292929] pl-8 sm:pl-12">
            <div className="space-y-12">
              {ABOUT_PAGE.timeline.map((entry, idx) => (
                <Reveal key={idx} delay={idx * 0.05} className="relative">
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-[53px] ${
                      idx === 0
                        ? 'border-[#FF632B] bg-[#FF632B]'
                        : 'border-[#555555] bg-[#141414]'
                    }`}
                  />

                  <div className="grid grid-cols-1 gap-4 border-b border-[#292929]/80 pb-10 md:grid-cols-12">
                    <div className="md:col-span-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#FF632B]">
                        {entry.type}
                      </span>
                      <p className="mt-1 font-mono text-xs text-[#999999]">{entry.period}</p>
                    </div>

                    <div className="md:col-span-8">
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F5F5F5]">
                        {entry.role}
                      </h3>
                      <p className="mt-1 text-sm text-[#999999]">{entry.organization}</p>
                      <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-[#CCCCCC]">
                        {entry.details.map((line, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF632B]" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — BEYOND DESIGN */}
      <section
        data-dm-section="05 / BEYOND DESIGN"
        className="border-b border-[#292929] bg-[#0B0B0B] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal className="mb-14 max-w-2xl">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
              05 — Personality
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
              {ABOUT_PAGE.beyondDesign.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#999999]">
              {ABOUT_PAGE.beyondDesign.subtitle}
            </p>
          </Reveal>

          <BeyondDesignStack />
        </div>
      </section>

      {/* SECTION 06 — CONTACT */}
      <section
        id="contact"
        data-dm-section="06 / CONTACT"
        className="bg-[#141414] py-24 md:py-36 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
              06 — Get in Touch
            </p>
            <h2 className="max-w-4xl font-display text-[clamp(2.8rem,6.8vw,6.2rem)] font-medium leading-[0.95] tracking-tightest text-[#F5F5F5]">
              Let's make something{' '}
              <span className="font-editorial-italic text-[#FF632B]">interesting.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#292929] pt-12 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#999999]">
                  <Mail className="h-3.5 w-3.5 text-[#FF632B]" />
                  <span>Email</span>
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    onMouseEnter={() => setCursor('pointer')}
                    onMouseLeave={resetCursor}
                    className="link-editorial font-display text-2xl text-[#F5F5F5] hover:text-[#FF632B] sm:text-4xl break-all"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    onMouseEnter={() => setCursor('pointer')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-1.5 border border-[#292929] bg-[#0B0B0B] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF632B]" />
                        <span className="text-[#FF632B]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 border-t border-[#292929] pt-8 sm:grid-cols-2">
                <div>
                  <p className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#999999]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF632B]" />
                    <span>Location</span>
                  </p>
                  <p className="font-display text-xl text-[#F5F5F5]">{CONTACT.location}</p>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-[#999999]">
                    <span>Availability</span>
                  </p>
                  <p className="font-display text-xl text-[#FF632B]">{SITE_META.availability}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Magnetic strength={0.2}>
                  <a
                    href={`mailto:${CONTACT.email}?subject=Hello%20Avish%20%E2%80%94%20Design%20Inquiry`}
                    className="group inline-flex items-center gap-2.5 bg-[#FF632B] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B0B0B] transition-colors hover:bg-[#F5F5F5]"
                  >
                    <span>Send an Email</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <a
                    href={assetUrl(SITE_META.cvPath)}
                    download={SITE_META.cvFileName}
                    className="group inline-flex items-center gap-2.5 border border-[#292929] bg-[#0B0B0B] px-7 py-3.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B]"
                  >
                    <span>Download CV</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Social Links List */}
            <div className="lg:col-span-5">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-widest text-[#999999]">
                Social Profiles
              </p>
              <div className="divide-y divide-[#292929] border-y border-[#292929]">
                {Object.values(CONTACT.socials).map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setCursor('pointer')}
                    onMouseLeave={resetCursor}
                    className="group flex items-center justify-between py-5 transition-colors hover:text-[#FF632B]"
                  >
                    <div>
                      <p className="font-display text-2xl font-medium text-[#F5F5F5] transition-colors group-hover:text-[#FF632B]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#999999]">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#999999] transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF632B]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
