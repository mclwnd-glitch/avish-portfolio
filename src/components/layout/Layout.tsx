import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CustomCursor } from '../ui/CustomCursor';
import { DesignerModeOverlay } from '../designer-mode/DesignerModeOverlay';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useDesignerMode } from '../../context/DesignerModeContext';
import { useCursor } from '../../context/CursorContext';

gsap.registerPlugin(ScrollTrigger);

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress();
  const { resetCursor } = useCursor();
  const { setHoveredSpec } = useDesignerMode();

  // Initialize smooth scrolling via Lenis synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduced]);

  // Clear transient hover states and reset scroll on route change
  useEffect(() => {
    resetCursor();
    setHoveredSpec(null);
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimeout(() => ScrollTrigger.refresh(), 120);
  }, [pathname, hash, reduced, resetCursor, setHoveredSpec]);

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F5F5F5]">
      {/* Thin persistent top reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[55] h-[2px] w-full pointer-events-none"
      >
        <div
          className="h-full origin-left bg-[#FF632B]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Subtle editorial grain */}
      <div aria-hidden="true" className="grain-overlay" />

      <Navbar />

      <main className="relative z-10 min-h-screen pt-[76px]">{children}</main>

      <Footer />

      <CustomCursor />
      <DesignerModeOverlay />
    </div>
  );
};
