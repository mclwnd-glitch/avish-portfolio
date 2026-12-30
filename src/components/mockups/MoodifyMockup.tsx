import React from 'react';
import { Play, Pause, Heart, SkipForward, SlidersHorizontal, Radio } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

interface Props {
  wireframe: boolean;
  compact?: boolean;
}

export const MoodifyMockup: React.FC<Props> = ({ wireframe, compact = false }) => {
  const midnight = assetUrl('images/projects/moodify-cover-midnight.jpg');
  const rain = assetUrl('images/projects/moodify-cover-rain.jpg');

  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center gap-4 bg-[#111111] p-6 sm:gap-8">
        {/* Phone 1 Wireframe */}
        <div className="flex aspect-[9/19] w-[42%] max-w-[215px] flex-col border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-3 font-mono text-[8px] text-[#999999]">
          <div className="mb-2 flex items-center justify-between border-b border-[#292929] pb-1.5">
            <span>9:41</span>
            <span className="text-[#FF632B]">MOOD_HOME</span>
          </div>
          <div className="mb-2 h-3 w-3/4 border border-[#333333]" />
          <div className="mb-3 flex flex-wrap gap-1">
            {['CHIP', 'CHIP', 'CHIP', 'CHIP'].map((c, i) => (
              <span
                key={i}
                className={`border px-1.5 py-0.5 text-[6px] ${
                  i === 0 ? 'border-[#FF632B] text-[#FF632B]' : 'border-[#333333]'
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="wireframe-hatch mb-2.5 flex flex-1 items-center justify-center border border-[#333333] text-[7px]">
            [ART_CARD_1:1]
          </div>
          <div className="mb-1.5 h-2.5 w-2/3 border border-[#333333]" />
          <div className="mb-3 h-1.5 w-1/2 border border-[#292929]" />
          <div className="mt-auto flex items-center justify-between border-t border-[#292929] pt-2">
            <span>MINI_PLAYER</span>
            <span className="h-3.5 w-3.5 rounded-full border border-[#FF632B]" />
          </div>
        </div>

        {/* Phone 2 Wireframe */}
        {!compact && (
          <div className="mt-8 hidden aspect-[9/19] w-[40%] max-w-[205px] flex-col border border-dashed border-[#444444] bg-[#0B0B0B] p-3 font-mono text-[8px] text-[#999999] sm:flex">
            <div className="mb-2 flex items-center justify-between border-b border-[#292929] pb-1.5">
              <span>←</span>
              <span>NOW_PLAY</span>
              <span>•••</span>
            </div>
            <div className="wireframe-hatch mb-3 aspect-square w-full border border-[#333333] flex items-center justify-center text-[7px]">
              [COVER_1:1]
            </div>
            <div className="mb-1 h-2.5 w-3/4 border border-[#333333]" />
            <div className="mb-4 h-1.5 w-2/5 border border-[#292929]" />
            <div className="mb-3 h-[2px] w-full bg-[#333333]">
              <div className="h-full w-2/5 bg-[#FF632B]" />
            </div>
            <div className="flex items-center justify-around pt-1">
              <span className="h-4 w-4 border border-[#333333]" />
              <span className="h-7 w-7 rounded-full border border-[#FF632B]" />
              <span className="h-4 w-4 border border-[#333333]" />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center gap-4 overflow-hidden bg-[#101010] p-5 sm:gap-7 sm:p-8">
      {/* Subtle tonal glow tied to artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#FF632B]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-8 h-56 w-56 rounded-full bg-[#FF632B]/[0.05] blur-3xl"
      />

      {/* Left Phone: Mood Picker */}
      <div className="relative z-10 flex aspect-[9/19] w-[46%] max-w-[225px] flex-col rounded-[26px] border border-[#2F2F2F] bg-[#0B0B0B] p-3.5 shadow-[0_30px_70px_rgba(0,0,0,0.75)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#292929]" />
        <div className="flex items-center justify-between text-[9px] text-[#999999]">
          <span className="font-mono uppercase tracking-wider">Moodify</span>
          <SlidersHorizontal className="h-3 w-3 text-[#F5F5F5]" />
        </div>
        <p className="mt-2.5 font-display text-[15px] font-medium leading-tight tracking-tight text-[#F5F5F5]">
          How does tonight <span className="font-editorial-italic text-[#FF632B]">sound?</span>
        </p>

        {/* Mood Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {['Midnight', 'Rainy', 'Focus', 'Drift'].map((m, i) => (
            <span
              key={m}
              className={`rounded-full px-2 py-0.5 font-mono text-[7px] uppercase tracking-wider ${
                i === 0
                  ? 'bg-[#FF632B] text-[#0B0B0B] font-medium'
                  : 'border border-[#292929] text-[#999999]'
              }`}
            >
              {m}
            </span>
          ))}
        </div>

        {/* Featured Mood Artwork */}
        <div className="relative mt-3 overflow-hidden rounded-xl border border-[#262626]">
          <img
            src={rain}
            alt="Rainy mood playlist cover"
            className="aspect-square w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-2">
            <span className="font-mono text-[6px] uppercase tracking-widest text-[#FF632B]">
              LOW ENERGY · 78 BPM
            </span>
            <p className="font-display text-[11px] font-medium text-[#F5F5F5]">Window Streaks</p>
          </div>
        </div>

        {/* Mini Player */}
        <div className="mt-auto flex items-center gap-2 rounded-xl border border-[#262626] bg-[#141414] p-2">
          <img
            src={midnight}
            alt="Current track"
            className="h-7 w-7 rounded-md object-cover"
            loading="lazy"
          />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[8.5px] font-medium text-[#F5F5F5]">Amber Tide</p>
            <p className="truncate font-mono text-[6.5px] text-[#999999]">NOCTURNE MIX</p>
          </div>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF632B] text-[#0B0B0B]">
            <Pause className="h-2.5 w-2.5 fill-current" />
          </span>
        </div>
      </div>

      {/* Right Phone: Now Playing */}
      {!compact && (
        <div className="relative z-10 mt-8 hidden aspect-[9/19] w-[44%] max-w-[215px] flex-col rounded-[26px] border border-[#2F2F2F] bg-[#0F0F0F] p-3.5 shadow-[0_30px_70px_rgba(0,0,0,0.8)] sm:flex">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#292929]" />
          <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-wider text-[#999999]">
            <span className="flex items-center gap-1">
              <Radio className="h-2.5 w-2.5 text-[#FF632B]" />
              LIVE
            </span>
            <span>MOOD · CALM</span>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-[#262626]">
            <img
              src={midnight}
              alt="Amber Tide album cover"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="mt-3 flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-[13px] font-medium leading-tight text-[#F5F5F5]">
                Amber Tide
              </p>
              <p className="mt-0.5 text-[8px] text-[#999999]">Midnight Signals · 82 BPM</p>
            </div>
            <Heart className="mt-0.5 h-3.5 w-3.5 fill-[#FF632B] text-[#FF632B]" />
          </div>

          {/* Progress Bar */}
          <div className="mt-3">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#292929]">
              <div className="h-full w-[58%] bg-[#FF632B]" />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[6.5px] text-[#999999]">
              <span>02:14</span>
              <span>03:52</span>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-auto flex items-center justify-center gap-4 pb-1">
            <SkipForward className="h-3.5 w-3.5 rotate-180 text-[#999999]" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-[#0B0B0B]">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
            <SkipForward className="h-3.5 w-3.5 text-[#999999]" />
          </div>
        </div>
      )}
    </div>
  );
};
