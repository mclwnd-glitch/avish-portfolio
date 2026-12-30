import React from 'react';

interface Props {
  wireframe: boolean;
}

export const StarBlazeMockup: React.FC<Props> = ({ wireframe }) => {
  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111] p-6">
        <div className="relative flex w-full max-w-[660px] flex-col gap-3 border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-5 font-mono text-[8px] text-[#999999]">
          <div className="flex justify-between border-b border-[#292929] pb-2">
            <span className="text-[#FF632B]">STARBLAZE · 15° SLANT GRID</span>
            <span>KEY_LOCKUP</span>
          </div>
          <div className="relative flex h-36 items-center justify-center overflow-hidden border border-[#333333]">
            <div className="absolute inset-y-0 left-1/4 w-[1px] -skew-x-[15deg] bg-[#FF632B]/40" />
            <div className="absolute inset-y-0 left-1/2 w-[1px] -skew-x-[15deg] bg-[#FF632B]/40" />
            <div className="absolute inset-y-0 left-3/4 w-[1px] -skew-x-[15deg] bg-[#FF632B]/40" />
            <span className="text-lg tracking-widest text-[#F5F5F5]">[WORDMARK_SYSTEM]</span>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="border border-[#333333] py-1.5">#0B0B0B</div>
            <div className="border border-[#FF632B] py-1.5 text-[#FF632B]">#FF632B</div>
            <div className="border border-[#333333] py-1.5">#F5F5F5</div>
            <div className="border border-[#333333] py-1.5">15° ANGLE</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B0B] p-4 sm:p-7">
      <div className="relative grid w-full max-w-[680px] grid-cols-12 overflow-hidden border border-[#292929] bg-[#0B0B0B] shadow-[0_32px_80px_rgba(0,0,0,0.9)]">
        {/* Bold Kinetic Poster Field */}
        <div className="relative col-span-12 flex min-h-[210px] flex-col justify-between overflow-hidden bg-[#0E0E0E] p-6 sm:col-span-8">
          {/* Swiss kinetic diagonal slashes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-12 h-[145%] w-24 -skew-x-[15deg] bg-[#FF632B]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-20 -top-12 h-[145%] w-6 -skew-x-[15deg] bg-[#F5F5F5]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-32 -top-12 h-[145%] w-2 -skew-x-[15deg] bg-[#FF632B]/70"
          />

          <span className="relative z-10 font-mono text-[8px] uppercase tracking-[0.2em] text-[#999999]">
            Sports Event Visual Identity
          </span>

          <div className="relative z-10 mt-8">
            <h4 className="font-display text-5xl font-bold uppercase italic leading-[0.86] tracking-tightest text-[#F5F5F5] sm:text-6xl">
              STAR
              <br />
              BLAZE
            </h4>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-4 font-mono text-[8px] uppercase tracking-widest text-[#F5F5F5]">
            <span>15° VECTOR SYSTEM</span>
            <span className="h-[1px] w-8 bg-[#FF632B]" />
            <span>MODULAR GRID</span>
          </div>
        </div>

        {/* Identity System Spec Strip */}
        <div className="col-span-12 flex flex-col justify-between border-t border-[#292929] bg-[#141414] p-4 sm:col-span-4 sm:border-l sm:border-t-0">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-widest text-[#FF632B]">
              Brand Swatches
            </p>
            <div className="mt-2.5 flex gap-1.5">
              <div className="h-9 flex-1 border border-white/15 bg-[#0B0B0B]" />
              <div className="h-9 flex-1 bg-[#FF632B]" />
              <div className="h-9 flex-1 bg-[#F5F5F5]" />
            </div>
          </div>

          <div className="my-4 border-y border-[#292929] py-3">
            <p className="font-mono text-[7px] uppercase tracking-widest text-[#999999]">
              Fixture Template
            </p>
            <div className="mt-2 flex items-baseline justify-between font-display text-sm font-bold text-[#F5F5F5]">
              <span>FINALS</span>
              <span className="font-mono text-[10px] text-[#FF632B]">COURT 01</span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[7.5px] uppercase text-[#999999]">
            <span>Identity System</span>
            <span className="text-[#F5F5F5]">SB—07</span>
          </div>
        </div>
      </div>
    </div>
  );
};
