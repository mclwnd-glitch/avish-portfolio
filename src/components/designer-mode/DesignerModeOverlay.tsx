import React, { useEffect, useState } from 'react';
import { Sliders, X, Layers, Grid3X3 } from 'lucide-react';
import { useDesignerMode } from '../../context/DesignerModeContext';
import { DESIGNER_MODE_TOKENS } from '../../data/content';

export const DesignerModeOverlay: React.FC = () => {
  const { enabled, toggle, hoveredSpec, showTokensDrawer, setShowTokensDrawer } =
    useDesignerMode();
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const breakpoint =
    viewport.w >= 1536
      ? '2XL'
      : viewport.w >= 1280
      ? 'XL'
      : viewport.w >= 1024
      ? 'LG'
      : viewport.w >= 768
      ? 'MD'
      : 'SM';

  const colCount = viewport.w >= 1024 ? 12 : viewport.w >= 768 ? 8 : 4;

  // Keep live inspector tooltip inside viewport bounds
  const tooltipStyle: React.CSSProperties = hoveredSpec
    ? {
        left: Math.min(hoveredSpec.x + 18, viewport.w - 286),
        top: Math.min(Math.max(hoveredSpec.y + 18, 12), viewport.h - 210),
      }
    : {};

  return (
    <>
      {/* 12-column responsive layout grid & subtle baseline rhythm */}
      {enabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none dm-baseline-grid transition-opacity duration-300"
        >
          <div className="mx-auto h-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-14">
            <div className="grid h-full grid-cols-4 gap-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`relative h-full border-x border-[#FF632B]/[0.14] bg-[#FF632B]/[0.025] ${
                    i >= 8 ? 'hidden lg:block' : i >= 4 ? 'hidden md:block' : ''
                  }`}
                >
                  <span className="absolute top-[86px] left-1/2 -translate-x-1/2 font-mono text-[9px] text-[#FF632B]/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Outer viewport measurement rail removed from left edge — docked cleanly beside Designer Mode toggle */}
        </div>
      )}

      {/* Live element hover spec tooltip */}
      {enabled && hoveredSpec && (
        <div
          aria-hidden="true"
          style={tooltipStyle}
          className="fixed z-[75] hidden w-[268px] border border-[#FF632B]/70 bg-[#0B0B0B]/96 p-3 font-mono text-[10px] text-[#F5F5F5] shadow-2xl pointer-events-none md:block"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[#292929] pb-1.5">
            <span className="uppercase tracking-widest text-[#FF632B]">{hoveredSpec.label}</span>
            <span className="text-[#999999]">
              {hoveredSpec.width}×{hoveredSpec.height}
            </span>
          </div>
          <div className="space-y-1 text-[10px] leading-relaxed">
            <div className="flex justify-between gap-2">
              <span className="text-[#999999]">PAD</span>
              <span>{hoveredSpec.padding}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#999999]">TYPE</span>
              <span className="truncate">{hoveredSpec.fontFamily}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#999999]">SIZE</span>
              <span>{hoveredSpec.fontSize}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#999999]">RADIUS</span>
              <span>{hoveredSpec.borderRadius}</span>
            </div>
            <div className="mt-2 border-t border-[#292929] pt-1.5 font-sans text-[11px] leading-snug text-[#D4D4D4]">
              {hoveredSpec.purpose}
            </div>
          </div>
        </div>
      )}

      {/* Tokens & System Spec Drawer */}
      {enabled && showTokensDrawer && (
        <div className="fixed bottom-20 right-4 z-[72] w-[calc(100vw-2rem)] max-w-[340px] border border-[#FF632B]/50 bg-[#0F0F0F]/98 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-[#292929] pb-2">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#FF632B]">
              <Layers className="h-3.5 w-3.5" />
              <span>Design Tokens — Live Spec</span>
            </div>
            <button
              type="button"
              onClick={() => setShowTokensDrawer(false)}
              className="text-[#999999] hover:text-[#F5F5F5]"
              aria-label="Close tokens panel"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mb-3">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-widest text-[#999999]">
              Color Palette
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {DESIGNER_MODE_TOKENS.colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2 border border-[#292929] p-1.5">
                  <span
                    className="h-4 w-4 shrink-0 border border-white/15"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0 leading-tight">
                    <div className="truncate font-mono text-[9px] text-[#F5F5F5]">{c.hex}</div>
                    <div className="truncate text-[9px] text-[#999999]">{c.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 font-mono text-[9px] uppercase tracking-widest text-[#999999]">
              Type Scale
            </p>
            <div className="space-y-1 border-t border-[#292929] pt-1.5">
              {DESIGNER_MODE_TOKENS.typeScale.map((t) => (
                <div
                  key={t.role}
                  className="flex items-baseline justify-between gap-2 text-[10px]"
                >
                  <span className="text-[#F5F5F5]">{t.role}</span>
                  <span className="font-mono text-[9px] text-[#999999]">
                    {t.family} · {t.tracking}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 font-handwritten text-base leading-none text-[#FF632B]">
            Hover any outlined element to inspect CSS specs. Mockups auto-reveal wireframes.
          </p>
        </div>
      )}

      {/* Floating Toggle Button */}
      <div className="fixed bottom-5 right-4 z-[74] flex items-center gap-2 md:right-6">
        {enabled && (
          <div className="hidden items-center gap-1.5 border border-[#FF632B]/40 bg-[#0B0B0B]/95 px-2.5 py-2 font-mono text-[10px] tracking-wider text-[#FF632B] md:flex">
            <Grid3X3 className="h-3 w-3" />
            <span>
              {breakpoint} · {viewport.w}×{viewport.h} · {colCount}COL
            </span>
          </div>
        )}
        {enabled && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowTokensDrawer((s) => !s);
            }}
            className={`flex items-center gap-1.5 border px-3 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors ${
              showTokensDrawer
                ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
                : 'border-[#292929] bg-[#141414]/95 text-[#F5F5F5] hover:border-[#FF632B]'
            }`}
            aria-label="Toggle design tokens panel"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Specs</span>
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggle();
          }}
          aria-pressed={enabled}
          aria-label="Toggle Designer Mode"
          className={`group flex items-center gap-2.5 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] backdrop-blur-sm transition-all duration-300 ${
            enabled
              ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
              : 'border-[#292929] bg-[#141414]/95 text-[#F5F5F5] hover:border-[#FF632B]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              enabled ? 'bg-[#0B0B0B]' : 'bg-[#FF632B] animate-slow-pulse'
            }`}
          />
          <span>Designer Mode</span>
          <span
            className={`hidden border px-1 py-0.5 text-[9px] leading-none sm:inline-block ${
              enabled ? 'border-[#0B0B0B]/30 text-[#0B0B0B]' : 'border-[#292929] text-[#999999]'
            }`}
          >
            D
          </span>
        </button>
      </div>
    </>
  );
};
