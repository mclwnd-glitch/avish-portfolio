import React, { useEffect, useState } from 'react';
import { SITE_META } from '../../data/content';

interface PageLoaderProps {
  onComplete: () => void;
}

/**
 * Minimal AJ. page loader linked to real document + font loading.
 * No artificial long waits — clears smoothly once ready.
 */
export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(18);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let active = true;

    const finish = () => {
      if (!active) return;
      setProgress(100);
      setTimeout(() => {
        if (!active) return;
        setExiting(true);
        setTimeout(() => {
          if (active) onComplete();
        }, 520);
      }, 120);
    };

    const tick = setTimeout(() => {
      if (active) setProgress((p) => Math.max(p, 52));
    }, 80);

    const fontsPromise =
      'fonts' in document ? document.fonts.ready.catch(() => undefined) : Promise.resolve();
    const loadPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((res) => window.addEventListener('load', () => res(), { once: true }));

    // Race against a tight ceiling so slow external fonts never block the user
    const ceiling = new Promise<void>((res) => setTimeout(res, 1100));

    Promise.race([
      Promise.all([fontsPromise, loadPromise]).then(() => {
        if (active) setProgress(88);
      }),
      ceiling,
    ]).then(finish);

    return () => {
      active = false;
      clearTimeout(tick);
    };
  }, [onComplete]);

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0B] transition-transform duration-[550ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="font-display text-6xl font-bold tracking-tightest text-[#F5F5F5] sm:text-7xl">
          {SITE_META.brandMark}
          <span className="text-[#FF632B]">.</span>
        </div>

        <div className="w-44">
          <div className="h-[1px] w-full overflow-hidden bg-[#292929]">
            <div
              className="h-full bg-[#FF632B] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#999999]">
            <span>LOADING</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
