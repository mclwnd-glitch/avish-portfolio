import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { ProjectMockupFrame } from '../components/mockups/ProjectMockupFrame';
import { Reveal } from '../components/ui/Reveal';
import { ContactCta } from '../components/ui/ContactCta';
import { useCursor } from '../context/CursorContext';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const nextProject = project ? getProjectBySlug(project.nextSlug) : undefined;
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Avish Jain`;
      setActiveSectionId(project.caseStudySections[0]?.id ?? '');
    } else {
      document.title = 'Project Not Found — Avish Jain';
    }
  }, [project]);

  // Highlight active section in sticky side nav as reader scrolls
  useEffect(() => {
    if (!project) return;
    const sections = project.caseStudySections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project]);

  if (!project) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#FF632B]">404</p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#F5F5F5] sm:text-5xl">
          Case study not found.
        </h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 border border-[#292929] px-6 py-3 font-mono text-xs uppercase tracking-widest text-[#F5F5F5] hover:border-[#FF632B] hover:text-[#FF632B]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      {/* Hero Header */}
      <section
        data-dm-section={`CASE STUDY / ${project.title.toUpperCase()}`}
        className="border-b border-[#292929] bg-[#0B0B0B] pb-16 pt-10 md:pb-24 md:pt-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          <Link
            to="/projects"
            onMouseEnter={() => setCursor('pointer')}
            onMouseLeave={resetCursor}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#999999] transition-colors hover:text-[#FF632B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Projects</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-[#FF632B]">Case Study {project.number}</span>
                <span className="text-[#555555]">/</span>
                <span className="text-[#999999]">{project.categoryLabel}</span>
              </div>
              <h1 className="mt-4 font-display text-[clamp(3rem,7.8vw,7rem)] font-medium leading-[0.94] tracking-tightest text-[#F5F5F5]">
                {project.title}
                <span className="text-[#FF632B]">.</span>
              </h1>
              <p className="mt-3 font-display text-xl text-[#999999] sm:text-2xl">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-[#CCCCCC]">{project.heroSummary}</p>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#292929] py-6 md:grid-cols-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                My Role
              </p>
              <p className="mt-1.5 text-sm text-[#F5F5F5]">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                Tools Used
              </p>
              <p className="mt-1.5 text-sm text-[#F5F5F5]">{project.tools.join(', ')}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                Duration
              </p>
              <p className="mt-1.5 text-sm text-[#F5F5F5]">{project.duration}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                Type / Year
              </p>
              <p className="mt-1.5 text-sm text-[#FF632B]">{project.year}</p>
            </div>
          </div>

          {/* Hero Mockup with Interactive Final UI / Wireframe Toggle */}
          <Reveal clip className="mt-12">
            <div className="aspect-[16/9] min-h-[300px] w-full overflow-hidden">
              <ProjectMockupFrame
                mockupId={project.mockupId}
                allowToggle
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#888888]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#FF632B]" />
              <span>{project.statusNote}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Story Layout with Sticky Section Nav */}
      <section className="bg-[#0B0B0B] py-20 md:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 md:px-10 lg:grid-cols-12 lg:px-14">
          {/* Sticky Desktop Section Index */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-6 border-l border-[#292929] pl-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999]">
                On This Page
              </p>
              <nav aria-label="Case study sections" className="flex flex-col space-y-2.5">
                {project.caseStudySections.map((sec) => {
                  const active = activeSectionId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`font-mono text-[11px] uppercase tracking-wider transition-colors ${
                        active ? 'text-[#FF632B]' : 'text-[#777777] hover:text-[#F5F5F5]'
                      }`}
                    >
                      {active ? `→ ${sec.label}` : sec.label}
                    </a>
                  );
                })}
                <a
                  href="#learnings"
                  className="font-mono text-[11px] uppercase tracking-wider text-[#777777] transition-colors hover:text-[#F5F5F5]"
                >
                  Learnings
                </a>
              </nav>
            </div>
          </aside>

          {/* Story Content */}
          <div className="space-y-24 lg:col-span-9">
            {project.caseStudySections.map((sec) => (
              <div
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 border-t border-[#292929] pt-10"
              >
                <Reveal>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                    {sec.label}
                  </p>
                  <h2 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-tight text-[#F5F5F5]">
                    {sec.heading}
                  </h2>

                  {sec.body.length > 0 && (
                    <div className="mt-6 space-y-4">
                      {sec.body.map((para, i) => (
                        <p
                          key={i}
                          className="max-w-[65ch] text-base leading-[1.8] text-[#C8C8C8]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  {sec.highlightNote && (
                    <div className="mt-7 border-l-2 border-[#FF632B] bg-[#141414] px-5 py-4 font-display text-lg text-[#F5F5F5]">
                      {sec.highlightNote}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {sec.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex gap-3 border border-[#292929] bg-[#141414] p-4 text-sm leading-relaxed text-[#CCCCCC]"
                        >
                          <span className="font-mono text-xs text-[#FF632B]">
                            0{i + 1}
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Flows Layout */}
                  {sec.layout === 'flows' && sec.flowSteps && (
                    <div className="mt-8 grid grid-cols-1 gap-px border border-[#292929] bg-[#292929] sm:grid-cols-2 lg:grid-cols-4">
                      {sec.flowSteps.map((f) => (
                        <div key={f.step} className="bg-[#141414] p-5">
                          <span className="font-mono text-xs text-[#FF632B]">{f.step}</span>
                          <h3 className="mt-3 font-display text-lg font-medium text-[#F5F5F5]">
                            {f.action}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#999999]">
                            {f.outcome}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Decisions / Research Cards */}
                  {sec.layout === 'decisions' && sec.items && (
                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {sec.items.map((item) => (
                        <div
                          key={item.title}
                          className="flex flex-col justify-between border border-[#292929] bg-[#141414] p-6"
                        >
                          <div>
                            {item.meta && (
                              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF632B]">
                                {item.meta}
                              </span>
                            )}
                            <h3 className="mt-3 font-display text-xl font-medium text-[#F5F5F5]">
                              {item.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-[#AAAAAA]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Persona Frame */}
                  {sec.layout === 'persona' && sec.persona && (
                    <div className="mt-8 border border-[#292929] bg-[#141414] p-6 sm:p-8">
                      <div className="border-b border-[#292929] pb-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF632B]">
                          Persona Frame
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-medium text-[#F5F5F5]">
                          {sec.persona.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#999999]">{sec.persona.context}</p>
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div>
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#F5F5F5]">
                            Goals
                          </p>
                          <ul className="space-y-2 text-sm text-[#CCCCCC]">
                            {sec.persona.goals.map((g, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-[#FF632B]">+</span>
                                <span>{g}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#F5F5F5]">
                            Frustrations
                          </p>
                          <ul className="space-y-2 text-sm text-[#CCCCCC]">
                            {sec.persona.frustrations.map((f, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-[#999999]">−</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Design System Tokens */}
                  {sec.layout === 'tokens' && sec.tokens && (
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-7">
                        {sec.tokens.palette.map((c) => (
                          <div key={c.name} className="border border-[#292929] bg-[#141414]">
                            <div
                              className="h-16 w-full border-b border-[#292929]"
                              style={{ backgroundColor: c.hex }}
                            />
                            <div className="p-3">
                              <p className="text-xs font-medium text-[#F5F5F5]">{c.name}</p>
                              <p className="font-mono text-[10px] text-[#999999]">{c.hex}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3 border border-[#292929] bg-[#141414] p-5 md:col-span-5">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#FF632B]">
                          Typography Rules
                        </p>
                        <div className="divide-y divide-[#292929]">
                          {sec.tokens.typography.map((t) => (
                            <div key={t.role} className="py-3">
                              <p className="text-sm text-[#F5F5F5]">{t.role}</p>
                              <p className="mt-0.5 font-mono text-[11px] text-[#999999]">
                                {t.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Side-by-side Wireframe vs Final UI comparison */}
                  {sec.layout === 'wireframe-compare' && (
                    <div className="mt-8 aspect-[16/10] w-full">
                      <ProjectMockupFrame
                        mockupId={project.mockupId}
                        allowToggle
                        className="h-full w-full"
                      />
                    </div>
                  )}
                </Reveal>
              </div>
            ))}

            {/* Learnings & Reflection */}
            <div id="learnings" className="scroll-mt-28 border-t border-[#292929] pt-10">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                  Reflection
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium tracking-tight text-[#F5F5F5]">
                  Learnings & Next Steps.
                </h2>
                <ul className="mt-6 space-y-4">
                  {project.learnings.map((l, i) => (
                    <li
                      key={i}
                      className="flex gap-4 border-b border-[#292929] pb-4 text-base leading-relaxed text-[#CCCCCC]"
                    >
                      <span className="font-mono text-xs text-[#FF632B]">0{i + 1}</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project Teaser */}
      {nextProject && (
        <section className="border-t border-[#292929] bg-[#141414]">
          <Link
            to={`/projects/${nextProject.slug}`}
            onMouseEnter={() => setCursor('project', 'Next Case Study')}
            onMouseLeave={resetCursor}
            className="group mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-16 sm:px-8 md:px-10 md:py-24 lg:grid-cols-12 lg:px-14"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
                Next Project — {nextProject.number}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.5rem,6vw,5.2rem)] font-medium leading-[0.95] tracking-tightest text-[#F5F5F5] transition-colors group-hover:text-[#FF632B]">
                {nextProject.title}
              </h2>
              <p className="mt-3 text-base text-[#999999]">{nextProject.categoryLabel}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F5F5F5] group-hover:text-[#FF632B]">
                <span>Read Case Study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </span>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ProjectMockupFrame
                  mockupId={nextProject.mockupId}
                  compact
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2 flex justify-end font-mono text-[10px] uppercase tracking-widest text-[#999999]">
                <span className="inline-flex items-center gap-1">
                  Open <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      <ContactCta />
    </>
  );
};
