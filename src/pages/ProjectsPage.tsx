import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import gsap from 'gsap';
import { PROJECTS, PROJECT_FILTERS, ProjectCategory, ProjectData } from '../data/projects';
import { ProjectMockupFrame } from '../components/mockups/ProjectMockupFrame';
import { Reveal } from '../components/ui/Reveal';
import { ContactCta } from '../components/ui/ContactCta';
import { useCursor } from '../context/CursorContext';

export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All Projects');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredProject, setHoveredProject] = useState<ProjectData | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    document.title = "Projects — Avish Jain | UI/UX Designer";
  }, []);

  const filtered =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filters.includes(activeFilter));

  // Animate transitions when switching filters or grid/list mode
  useEffect(() => {
    if (!listWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-item',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.035,
          ease: 'power3.out',
        }
      );
    }, listWrapRef);
    return () => ctx.revert();
  }, [activeFilter, viewMode]);

  // Cursor-following floating preview in List View
  useEffect(() => {
    if (viewMode !== 'list' || !previewRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(previewRef.current, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(previewRef.current, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 28);
      yTo(Math.max(92, Math.min(e.clientY - 125, window.innerHeight - 280)));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [viewMode]);

  return (
    <>
      <section
        data-dm-section="PROJECTS ARCHIVE"
        className="min-h-[75vh] bg-[#0B0B0B] pb-24 pt-12 md:pb-32 md:pt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
          {/* Header */}
          <Reveal className="max-w-4xl">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
              Archive — {String(PROJECTS.length).padStart(2, '0')} Selected Works
            </p>
            <h1 className="font-display text-[clamp(2.9rem,7.2vw,6.6rem)] font-medium leading-[0.95] tracking-tightest text-[#F5F5F5]">
              Things I've
              <br />
              <span className="font-editorial-italic text-[#FF632B]">Worked On.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#999999] sm:text-lg">
              A collection of ideas, experiments and problems I've worked through.
            </p>
          </Reveal>

          {/* Filter & View Mode Toolbar */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-y border-[#292929] py-5 lg:flex-row lg:items-center">
            {/* Filters */}
            <div
              role="tablist"
              aria-label="Project category filters"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_FILTERS.map((filter) => {
                const active = activeFilter === filter;
                const count =
                  filter === 'All Projects'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.filters.includes(filter)).length;

                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    data-dm-label={`FILTER_${filter.toUpperCase().replace(/[^A-Z]/g, '_')}`}
                    data-dm-inspect="Interactive client-side filter updating project collection with staggered GSAP transition."
                    onMouseEnter={() => setCursor('pointer')}
                    onMouseLeave={resetCursor}
                    className={`inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-all duration-300 ${
                      active
                        ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B] font-medium'
                        : 'border-[#292929] bg-[#141414] text-[#CCCCCC] hover:border-[#FF632B]/70 hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{filter}</span>
                    <span className={active ? 'text-[#0B0B0B]/70' : 'text-[#777777]'}>
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Grid vs List Switch */}
            <div className="flex w-fit shrink-0 border border-[#292929] bg-[#141414] p-1">
              <button
                type="button"
                onClick={() => {
                  setViewMode('grid');
                  setHoveredProject(null);
                }}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#F5F5F5] text-[#0B0B0B]'
                    : 'text-[#999999] hover:text-[#F5F5F5]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#F5F5F5] text-[#0B0B0B]'
                    : 'text-[#999999] hover:text-[#F5F5F5]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>List</span>
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div ref={listWrapRef} className="mt-14">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
                {filtered.map((project, i) => (
                  <article
                    key={project.slug}
                    data-dm-box
                    className={`project-item group ${i % 2 === 1 ? 'md:mt-14' : ''}`}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      onMouseEnter={() => setCursor('project', 'View Project')}
                      onMouseLeave={resetCursor}
                      className="block"
                    >
                      <div className="aspect-[16/11] w-full overflow-hidden transition-transform duration-700 ease-editorial group-hover:scale-[1.015]">
                        <ProjectMockupFrame
                          mockupId={project.mockupId}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#292929] pb-5">
                        <div>
                          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[#999999]">
                            <span className="text-[#FF632B]">{project.number}</span>
                            <span>{project.categoryLabel}</span>
                          </div>
                          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#FF632B]">
                            {project.title}
                          </h2>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#999999]">
                            {project.shortDescription}
                          </p>
                        </div>

                        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-all duration-300 group-hover:border-[#FF632B] group-hover:bg-[#FF632B] group-hover:text-[#0B0B0B]">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              /* Editorial List View with Cursor-Following Floating Preview */
              <div className="divide-y divide-[#292929] border-y border-[#292929]">
                {filtered.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setCursor('project', 'Open');
                    }}
                    onMouseLeave={() => {
                      setHoveredProject(null);
                      resetCursor();
                    }}
                    className="project-item group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-[#141414]/60 sm:px-4 md:grid-cols-12 md:py-9"
                  >
                    <span className="font-mono text-sm text-[#FF632B] md:col-span-1">
                      {project.number}
                    </span>

                    <div className="md:col-span-5">
                      <h2 className="font-display text-3xl font-medium tracking-tight text-[#F5F5F5] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FF632B] md:text-4xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#999999] md:hidden">
                        {project.shortDescription}
                      </p>
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#999999] md:col-span-4">
                      {project.categoryLabel}
                    </span>

                    <div className="flex items-center justify-between md:col-span-2 md:justify-end md:gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#777777]">
                        {project.year}
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-[#999999] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF632B]" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Floating Cursor-Following Preview (Desktop List View Only) */}
        {viewMode === 'list' && (
          <div
            ref={previewRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-50 hidden w-[360px] overflow-hidden border border-[#FF632B]/70 bg-[#0B0B0B] shadow-[0_30px_90px_rgba(0,0,0,0.92)] transition-opacity duration-200 lg:block ${
              hoveredProject ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {hoveredProject && (
              <>
                <div className="h-[225px] w-full">
                  <ProjectMockupFrame mockupId={hoveredProject.mockupId} compact className="h-full w-full border-0" />
                </div>
                <div className="flex items-center justify-between border-t border-[#292929] bg-[#141414] px-3 py-2 font-mono text-[10px] uppercase tracking-widest">
                  <span className="text-[#F5F5F5]">{hoveredProject.title}</span>
                  <span className="text-[#FF632B]">Open Case Study ↗</span>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      <ContactCta />
    </>
  );
};
