import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useDesignerMode } from '../../context/DesignerModeContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { MoodifyMockup } from './MoodifyMockup';
import { MessConnectMockup } from './MessConnectMockup';
import { QueueLessMockup } from './QueueLessMockup';

/**
 * Interactive floating layered mockups for the Hero right column.
 * Responds smoothly to mouse movement with realistic 3D perspective & depth layers.
 */
export const HeroVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const { enabled: wireframe } = useDesignerMode();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = containerRef.current;
    if (!el || !backRef.current || !midRef.current || !frontRef.current) return;

    const rxBack = gsap.quickTo(backRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
    const ryBack = gsap.quickTo(backRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
    const rxMid = gsap.quickTo(midRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
    const ryMid = gsap.quickTo(midRef.current, 'y', { duration: 0.65, ease: 'power3.out' });
    const rxFront = gsap.quickTo(frontRef.current, 'x', { duration: 0.45, ease: 'power3.out' });
    const ryFront = gsap.quickTo(frontRef.current, 'y', { duration: 0.45, ease: 'power3.out' });

    const rotY = gsap.quickTo(el, 'rotateY', { duration: 0.75, ease: 'power3.out' });
    const rotX = gsap.quickTo(el, 'rotateX', { duration: 0.75, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      rotY(nx * 10);
      rotX(-ny * 8);

      rxBack(nx * -18);
      ryBack(ny * -14);
      rxMid(nx * 24);
      ryMid(ny * 18);
      rxFront(nx * 40);
      ryFront(ny * 28);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  return (
    <div className="relative flex h-[400px] w-full items-center justify-center [perspective:1300px] sm:h-[480px] lg:h-[560px]">
      {/* Minimal crosshair alignment markers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#292929]/55"
      >
        <span className="absolute -left-1 -top-1 h-2 w-2 border-l border-t border-[#FF632B]" />
        <span className="absolute -right-1 -top-1 h-2 w-2 border-r border-t border-[#FF632B]" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border-b border-l border-[#FF632B]" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b border-r border-[#FF632B]" />
      </div>

      {/* Depth Stage */}
      <div
        ref={containerRef}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Layer 1 (Back): MessConnect Dashboard */}
        <div
          ref={backRef}
          className={`absolute right-[4%] top-[8%] w-[80%] overflow-hidden border bg-[#0F0F0F] shadow-[0_30px_90px_rgba(0,0,0,0.85)] [transform:translateZ(-40px)] ${
            wireframe ? 'border-[#FF632B]/55 opacity-100' : 'border-[#292929] opacity-95'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#292929] bg-[#141414] px-3 py-1.5 font-mono text-[8px] uppercase tracking-widest text-[#999999]">
            <span>02 · MessConnect</span>
            <span className="text-[#FF632B]">WEB APP</span>
          </div>
          <div className="h-[225px] sm:h-[268px] overflow-hidden">
            <MessConnectMockup wireframe={wireframe} />
          </div>
        </div>

        {/* Layer 2 (Mid): Moodify Mobile Pair */}
        <Link
          to="/projects/moodify"
          aria-label="Open Moodify case study"
          className="block"
        >
          <div
            ref={midRef}
            className="float-a absolute left-[3%] bottom-[9%] z-20 w-[62%] max-w-[330px] overflow-hidden border border-[#333333] bg-[#0B0B0B] shadow-[0_40px_100px_rgba(0,0,0,0.92)] transition-colors hover:border-[#FF632B]/70 [transform:translateZ(35px)]"
          >
            <div className="flex items-center justify-between border-b border-[#292929] bg-[#141414] px-3 py-1.5 font-mono text-[8px] uppercase tracking-widest text-[#999999]">
              <span>01 · Moodify</span>
              <span className="text-[#FF632B]">MOBILE UI</span>
            </div>
            <div className="h-[220px] sm:h-[275px]">
              <MoodifyMockup wireframe={wireframe} compact />
            </div>
          </div>
        </Link>

        {/* Layer 3 (Front): QueueLess Token Card */}
        <Link
          to="/projects/queueless"
          aria-label="Open QueueLess case study"
          className="block"
        >
          <div
            ref={frontRef}
            className="float-b absolute bottom-[12%] right-[1%] z-30 hidden w-[46%] max-w-[235px] overflow-hidden border border-[#3A3A3A] bg-[#0B0B0B] shadow-[0_35px_90px_rgba(0,0,0,0.95)] transition-colors hover:border-[#FF632B] sm:block [transform:translateZ(75px)]"
          >
            <div className="flex items-center justify-between border-b border-[#292929] bg-[#141414] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-widest text-[#999999]">
              <span>03 · QueueLess</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF632B]" />
            </div>
            <div className="h-[235px]">
              <QueueLessMockup wireframe={wireframe} compact />
            </div>
          </div>
        </Link>
      </div>

      {/* Tiny coordinate readout */}
      <div className="pointer-events-none absolute bottom-1 right-6 font-mono text-[9px] uppercase tracking-[0.14em] text-[#999999]">
        LAYERED PREVIEW · {wireframe ? 'WIREFRAME' : 'INTERACTIVE'}
      </div>
    </div>
  );
};
