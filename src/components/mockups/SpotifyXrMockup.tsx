import React from 'react';
import { Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

interface Props {
  wireframe: boolean;
}

export const SpotifyXrMockup: React.FC<Props> = ({ wireframe }) => {
  const midnight = assetUrl('images/projects/moodify-cover-midnight.jpg');

  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111] p-6 [perspective:900px]">
        <div className="relative flex w-full max-w-[640px] flex-col items-center gap-3 font-mono text-[7.5px] text-[#999999]">
          <span className="text-[#FF632B]">Z-DEPTH SPATIAL HIERARCHY · 1.2M – 2.0M</span>
          <div className="flex w-full items-center justify-center gap-4">
            <div className="h-28 w-28 border border-dashed border-[#444444] p-2 [transform:rotateY(18deg)]">
              Z-BACK: QUEUE
            </div>
            <div className="wireframe-hatch flex h-36 w-52 items-center justify-center border border-dashed border-[#FF632B] text-[#F5F5F5]">
              Z-MID: ART + PLAYBACK
            </div>
            <div className="h-28 w-28 border border-dashed border-[#444444] p-2 [transform:rotateY(-18deg)]">
              Z-BACK: LYRICS
            </div>
          </div>
          <div className="h-8 w-64 rounded-full border border-dashed border-[#FF632B]/70 text-center leading-8 text-[#FF632B]">
            Z-FRONT: GAZE TRANSPORT DOCK
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#09090B] p-5 sm:p-8 [perspective:1100px]">
      {/* Atmospheric architectural room backdrop built with clean light planes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 25%, rgba(255,99,43,0.14), transparent 65%), linear-gradient(180deg, #0D0E11 0%, #151414 55%, #090909 100%)',
        }}
      />
      {/* Subtle architectural window mullions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-6 bottom-20 grid grid-cols-3 gap-6 opacity-20"
      >
        <div className="border-x border-[#444444]" />
        <div className="border-x border-[#444444]" />
        <div className="border-x border-[#444444]" />
      </div>

      {/* Spatial 3-Panel Composition */}
      <div className="relative z-10 flex w-full max-w-[660px] flex-col items-center gap-4">
        <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
          {/* Left Tilted Queue Pane */}
          <div className="hidden w-[28%] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md [transform:rotateY(16deg)] sm:block">
            <p className="mb-2 font-mono text-[6.5px] uppercase tracking-widest text-[#FF632B]">
              Up Next
            </p>
            <div className="space-y-1.5 text-[8px] text-[#CCCCCC]">
              <p className="truncate text-[#F5F5F5]">01. Dusk Corridor</p>
              <p className="truncate opacity-70">02. Soft Static</p>
              <p className="truncate opacity-55">03. Sodium Lamps</p>
            </div>
          </div>

          {/* Center Main Spatial Album Window */}
          <div className="flex w-full max-w-[290px] items-center gap-3.5 rounded-2xl border border-white/15 bg-black/55 p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.85)] backdrop-blur-md">
            <img
              src={midnight}
              alt="Spatial album panel"
              className="h-20 w-20 shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[6.5px] uppercase tracking-widest text-[#FF632B]">
                Spatial Audio · Room
              </p>
              <p className="mt-1 truncate font-display text-base font-medium text-[#F5F5F5]">
                Amber Tide
              </p>
              <p className="truncate text-[8.5px] text-[#999999]">Nocturne Sessions</p>
              <div className="mt-2.5 h-[2px] w-full bg-white/15">
                <div className="h-full w-3/5 bg-[#FF632B]" />
              </div>
            </div>
          </div>

          {/* Right Tilted Lyrics Pane */}
          <div className="hidden w-[28%] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md [transform:rotateY(-16deg)] sm:block">
            <p className="mb-2 font-mono text-[6.5px] uppercase tracking-widest text-[#999999]">
              Synced Lyrics
            </p>
            <p className="font-editorial-italic text-sm leading-snug text-[#F5F5F5]">
              “Quiet lights across the tide...”
            </p>
            <p className="mt-1 text-[8px] text-[#888888]">Holding still until dawn</p>
          </div>
        </div>

        {/* Lower Gaze Transport Dock */}
        <div className="flex items-center gap-5 rounded-full border border-white/15 bg-black/65 px-6 py-2.5 shadow-2xl backdrop-blur-md">
          <SkipBack className="h-3.5 w-3.5 text-[#CCCCCC]" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF632B] text-[#0B0B0B]">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
          <SkipForward className="h-3.5 w-3.5 text-[#CCCCCC]" />
          <span className="h-3 w-[1px] bg-white/15" />
          <Volume2 className="h-3.5 w-3.5 text-[#999999]" />
        </div>
      </div>
    </div>
  );
};
