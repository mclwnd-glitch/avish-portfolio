import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ABOUT_PREVIEW, HERO_CONTENT, SITE_META } from '../data/content';
import { FEATURED_PROJECTS } from '../data/projects';
import { assetUrl } from '../utils/asset';
import { HeroVisual } from '../components/mockups/HeroVisual';
import { ProjectMockupFrame } from '../components/mockups/ProjectMockupFrame';
import { Reveal } from '../components/ui/Reveal';
import { Magnetic } from '../components/ui/Magnetic';
import { ContactCta } from '../components/ui/ContactCta';
import { DesignerNote } from '../components/designer-mode/DesignerNote';
import { useCursor } from '../context/CursorContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeTag, setActiveTag] = useState<string>(ABOUT_PREVIEW.tags[0].label);
  const { setCursor, resetCursor } = useCursor();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.title = 'Avish Jain — UI/UX Designer Portfolio';
  }, []);

  // Staggered masked hero entrance animation
  useEffect(() => {
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power4.out',
          delay: 0.12,
        }
      );
      gsap.fromTo(
        '.hero-fade',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.35,
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  const currentTagNote =
    ABOUT_PREVIEW.tags.find((t) => t.label === activeTag)?.note ?? ABOUT_PREVIEW.tags[0].note;

  return (
    <>
      {/* SECTION 01 — HERO */}
      <section
        ref={heroRef}
        data-dm-section="01 / HERO"
        className="relative flex min-h-[calc(100svh-76px)] flex-col justify-between overflow-x-clip border-b border-[#292929] bg-[#0B0B0B]"
      >
        {/* Minimal background grid hairlines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-12 px-5 sm:px-8 md:px-10 lg:px-14">
            <div className="col-span-6 border-r border-[#292929]/35 lg:col-span-7" />
            <div className="hidden border-r border-[#292929]/25 lg:col-span-5 lg:block" />
          </div>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 py-10 sm:px-8 md:px-10 md:py-14 lg:grid-cols-12 lg:gap-8 lg:px-14">
          {/* Left Typography Column */}
          <div className="lg:col-span-7">
            <div className="hero-fade mb-6 flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#999999]">
                {HERO_CONTENT.eyebrow}
              </p>
              <span className="hidden h-[1px] w-8 bg-[#292929] sm:block" />
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                {HERO_CONTENT.locationLabel}
              </span>
            </div>

            <h1
              data-dm-box
              data-dm-label="HERO_DISPLAY_H1"
              data-dm-inspect="Space Grotesk tight-tracked display type paired with Instrument Serif italic accent on 'experiences' to create editorial warmth."
              className="font-display text-[clamp(3.3rem,8.4vw,8.1rem)] font-medium leading-[0.94] tracking-tightest text-[#F5F5F5]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">{HERO_CONTENT.headlineLines[0]}</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">{HERO_CONTENT.headlineLines[1]}</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block font-editorial-italic text-[1.08em] text-[#FF632B]">
                  {HERO_CONTENT.headlineLines[2]}
                </span>
              </span>
            </h1>

            <div className="mt-3">
              <DesignerNote arrow="up">
                Editorial contrast: Grotesk + Italic Serif at −0.045em tracking
              </DesignerNote>
            </div>

            <p className="hero-fade mt-8 max-w-[490px] text-base leading-relaxed text-[#999999] sm:text-lg">
              {HERO_CONTENT.supportingText}
            </p>

            {/* Primary Actions */}
            <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.22}>
                <Link
                  to="/projects"
                  data-dm-label="HERO_PRIMARY_CTA"
                  data-dm-inspect="Primary action filled in #FF632B for instant visual entry. Padding: 14px 28px. Sharp 0px editorial corners."
                  className="group inline-flex items-center gap-2.5 bg-[#FF632B] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B0B0B] transition-colors duration-300 hover:bg-[#F5F5F5]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.22}>
                <a
                  href={assetUrl(SITE_META.cvPath)}
                  download={SITE_META.cvFileName}
                  data-dm-label="HERO_SECONDARY_CTA"
                  data-dm-inspect="Secondary hairline button triggers direct download of Avish-Jain-CV.pdf without leaving the page."
                  className="group inline-flex items-center gap-2.5 border border-[#292929] bg-[#141414]/60 px-7 py-3.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#F5F5F5] transition-colors duration-300 hover:border-[#FF632B] hover:text-[#FF632B]"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Floating Layered Mockup Visual */}
          <div className="hero-fade lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Bottom Metadata Rail & Animated Scroll Indicator */}
        <div className="relative z-10 border-t border-[#292929]/70">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#999999] sm:px-8 md:px-10 lg:px-14 lg:pr-52">
            <span className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF632B]" />
              <span>{SITE_META.coordinates}</span>
            </span>

            <a
              href="#about-preview"
              className="flex items-center gap-2.5 text-[#F5F5F5] transition-colors hover:text-[#FF632B]"
            >
              <span>Scroll</span>
              <span className="relative h-6 w-[1px] overflow-hidden bg-[#292929]">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-3 bg-[#FF632B]" />
              </span>
            </a>

            <span className="hidden md:inline">{SITE_META.availability}</span>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT ME PREVIEW */}
      <section
        id="about-preview"
        data-dm-section="02 / ABOUT PREVIEW"
        className="border-b border-[#292929] bg-[#141414] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Asymmetric B&W Portrait */}
            <Reveal clip className="lg:col-span-5">
              <div
                data-dm-box
                data-dm-label="PORTRAIT_FRAME"
                data-dm-inspect="Real photograph of Avish Jain framed in monochrome editorial treatment with subtle hover color reveal."
                className="group relative overflow-hidden border border-[#292929] bg-[#0B0B0B]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={assetUrl(SITE_META.portraitPath)}
                    alt="Portrait of Avish Jain"
                    className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 ease-editorial group-hover:scale-[1.03] group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#292929] bg-[#0B0B0B] px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                  <span>Avish Jain · SID Nagpur</span>
                  <span className="text-[#FF632B]">B.Des UI/UX</span>
                </div>
              </div>
              <div className="mt-2">
                <DesignerNote arrow="up">Hover photo for color reveal</DesignerNote>
              </div>
            </Reveal>

            {/* Editorial Copy + Interactive Skill Labels */}
            <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6 lg:pt-8">
              <Reveal>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                  02 — Introduction
                </p>
                <h2 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
                  {ABOUT_PREVIEW.heading}
                </h2>
                <p className="mt-7 max-w-[60ch] text-base leading-[1.75] text-[#C8C8C8] sm:text-lg">
                  {ABOUT_PREVIEW.body}
                </p>
              </Reveal>

              {/* Interactive Interests & Skills Labels */}
              <Reveal delay={0.12} className="mt-10 border-t border-[#292929] pt-8">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#999999]">
                  Focus & Interests — Select to inspect
                </p>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_PREVIEW.tags.map((tag) => {
                    const active = activeTag === tag.label;
                    return (
                      <button
                        key={tag.label}
                        type="button"
                        onClick={() => setActiveTag(tag.label)}
                        onMouseEnter={() => {
                          setActiveTag(tag.label);
                          setCursor('pointer');
                        }}
                        onMouseLeave={resetCursor}
                        className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-all duration-300 ${
                          active
                            ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
                            : 'border-[#292929] bg-[#0B0B0B] text-[#CCCCCC] hover:border-[#FF632B]/70 hover:text-[#F5F5F5]'
                        }`}
                      >
                        {tag.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 min-h-[24px] font-sans text-sm text-[#999999]">
                  <span className="mr-2 font-mono text-[#FF632B]">→</span>
                  {currentTagNote}
                </p>
              </Reveal>

              <Reveal delay={0.18} className="mt-10">
                <Link
                  to="/about"
                  data-dm-label="MORE_ABOUT_LINK"
                  data-dm-inspect="Animated underline editorial link routing to the full About & Contact page."
                  onMouseEnter={() => setCursor('pointer')}
                  onMouseLeave={resetCursor}
                  className="group link-editorial font-display text-xl text-[#F5F5F5] transition-colors hover:text-[#FF632B]"
                >
                  <span>{ABOUT_PREVIEW.cta}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — SELECTED WORK */}
      <section
        data-dm-section="03 / SELECTED WORK"
        className="bg-[#0B0B0B] py-24 md:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Reveal className="mb-16 flex flex-col justify-between gap-6 border-b border-[#292929] pb-10 md:mb-24 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                03 — Curated Case Studies
              </p>
              <h2 className="font-display text-[clamp(2.8rem,6.4vw,5.8rem)] font-medium leading-[0.95] tracking-tightest text-[#F5F5F5]">
                Selected Work<span className="text-[#FF632B]">.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
              Three focused problems exploring mobile discovery, campus utility, and calm real-time
              product design. Toggle Designer Mode anytime to inspect wireframes.
            </p>
          </Reveal>

          {/* Alternating Large Editorial Layouts */}
          <div className="space-y-24 md:space-y-36">
            {FEATURED_PROJECTS.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.slug}
                  data-dm-box
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Large Image / Mockup Showcase */}
                  <Reveal
                    clip
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      onMouseEnter={() => setCursor('project', 'View Project')}
                      onMouseLeave={resetCursor}
                      className="group block overflow-hidden"
                      aria-label={`View ${project.title} case study`}
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden transition-transform duration-700 ease-editorial group-hover:scale-[1.015]">
                        <ProjectMockupFrame
                          mockupId={project.mockupId}
                          allowToggle
                          className="h-full w-full"
                        />
                      </div>
                    </Link>
                  </Reveal>

                  {/* Editorial Numbering & Project Copy */}
                  <Reveal
                    delay={0.1}
                    className={`flex flex-col lg:col-span-5 ${
                      reversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-4xl font-light text-[#FF632B] sm:text-5xl">
                        {project.number}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#292929]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#999999]">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#999999]">
                      {project.categoryLabel}
                    </p>

                    <h3 className="mt-3 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.02] tracking-tightest text-[#F5F5F5]">
                      {project.title}
                    </h3>

                    <p className="mt-5 max-w-md text-base leading-relaxed text-[#BBBBBB]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-[#292929] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#999999]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-9">
                      <Magnetic strength={0.2}>
                        <Link
                          to={`/projects/${project.slug}`}
                          data-dm-label={`PROJECT_CTA_${project.number}`}
                          data-dm-inspect={`Opens dedicated /projects/${project.slug} case study route.`}
                          className="group inline-flex items-center gap-3 border border-[#292929] bg-[#141414] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F5F5F5] transition-all duration-300 hover:border-[#FF632B] hover:bg-[#FF632B] hover:text-[#0B0B0B]"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </Magnetic>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>

          {/* See More Projects Button */}
          <Reveal className="mt-24 flex justify-center border-t border-[#292929] pt-16 md:mt-32">
            <Magnetic strength={0.24}>
              <Link
                to="/projects"
                data-dm-label="SEE_MORE_PROJECTS"
                data-dm-inspect="Navigates to the complete 7-project archive with interactive category filters and Grid/List view toggle."
                className="group inline-flex items-center gap-4 border border-[#F5F5F5] px-10 py-5 font-display text-xl font-medium tracking-tight text-[#F5F5F5] transition-all duration-300 hover:border-[#FF632B] hover:bg-[#FF632B] hover:text-[#0B0B0B] sm:text-2xl"
              >
                <span>See More Projects</span>
                <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04 — CONTACT CTA */}
      <ContactCta />
    </>
  );
};
