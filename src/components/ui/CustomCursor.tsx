import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useCursor } from '../../context/CursorContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const { variant, label } = useCursor();
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      setActive(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => {
      setActive(mq.matches);
      if (mq.matches) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reduced]);

  useEffect(() => {
    if (!active || !dotRef.current || !ringRef.current) return;

    const xDot = gsap.quickTo(dotRef.current, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dotRef.current, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ringRef.current, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ringRef.current, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [active]);

  if (!active) return null;

  const isExpanded = variant === 'project' || variant === 'drag';
  const isPointer = variant === 'pointer';

  return (
    <>
      {/* Inner crisp dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF632B] transition-opacity duration-200 ${
          isExpanded || variant === 'text' ? 'h-0 w-0 opacity-0' : 'h-2 w-2 opacity-100'
        }`}
      />
      {/* Outer ring / pill label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[89] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ${
          isExpanded
            ? 'h-24 w-24 border border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
            : isPointer
            ? 'h-11 w-11 border border-[#FF632B]/70 bg-[#FF632B]/10'
            : variant === 'text'
            ? 'h-0 w-0 opacity-0'
            : 'h-8 w-8 border border-[#F5F5F5]/35 bg-transparent'
        }`}
      >
        {isExpanded && (
          <span className="px-2 text-center font-mono text-[10px] font-medium uppercase leading-tight tracking-wider text-[#0B0B0B]">
            {label || (variant === 'drag' ? 'Drag' : 'View Project')}
          </span>
        )}
      </div>
    </>
  );
};
