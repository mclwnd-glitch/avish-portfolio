import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

interface Props {
  wireframe: boolean;
}

export const CroesoMockup: React.FC<Props> = ({ wireframe }) => {
  const stage = assetUrl('images/projects/croeso-stage.jpg');

  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111] p-6">
        <div className="w-full max-w-[660px] border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-4 font-mono text-[8px] text-[#999999]">
          <div className="mb-3 flex justify-between border-b border-[#292929] pb-2">
            <span className="text-[#FF632B]">CROESO_EVENT_SITE</span>
            <span>SCHEDULE · VENUE · RSVP</span>
          </div>
          <div className="wireframe-hatch flex h-36 flex-col items-center justify-center border border-[#333333] p-4">
            <span className="text-[9px] text-[#F5F5F5]">[FULL_BLEED_STAGE_VISUAL]</span>
            <span className="mt-1 text-[7px]">DISPLAY_TYPE_OVERLAY · 16:9</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="border border-[#333333] p-2">01 / DOORS</div>
            <div className="border border-[#333333] p-2">02 / PERFORM</div>
            <div className="border border-[#333333] p-2">03 / AFTER</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E0E] p-4 sm:p-7">
      <div className="relative w-full max-w-[680px] overflow-hidden border border-[#292929] bg-[#0B0B0B] shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
        {/* Stage Hero Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={stage}
            alt="Croeso freshers event stage lighting"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-[#0B0B0B]/40" />

          {/* Top Bar */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[8px] uppercase tracking-widest text-[#F5F5F5]/90 sm:px-6">
            <span>SID NAGPUR</span>
            <span>FRESHERS NIGHT</span>
          </div>

          {/* Center Display Wordmark */}
          <div className="absolute inset-x-0 bottom-4 flex items-end justify-between px-4 sm:bottom-6 sm:px-6">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF632B]">
                Welcome to the Studio
              </p>
              <h4 className="font-display text-4xl font-bold leading-none tracking-tightest text-[#F5F5F5] sm:text-6xl">
                CROESO<span className="text-[#FF632B]">.</span>
              </h4>
            </div>
            <span className="hidden items-center gap-1 bg-[#FF632B] px-3 py-1.5 font-mono text-[8px] uppercase tracking-widest text-[#0B0B0B] sm:inline-flex">
              Explore Lineup <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Bottom Event Strip */}
        <div className="grid grid-cols-3 divide-x divide-[#292929] border-t border-[#292929] bg-[#111111] font-mono text-[7.5px]">
          <div className="p-2.5 sm:px-4">
            <span className="text-[#FF632B]">01</span>
            <p className="mt-0.5 text-[#F5F5F5]">DOORS & CHECK-IN</p>
          </div>
          <div className="p-2.5 sm:px-4">
            <span className="text-[#FF632B]">02</span>
            <p className="mt-0.5 text-[#F5F5F5]">SHOWCASE & SETS</p>
          </div>
          <div className="p-2.5 sm:px-4">
            <span className="text-[#FF632B]">03</span>
            <p className="mt-0.5 text-[#F5F5F5]">OPEN FLOOR</p>
          </div>
        </div>
      </div>
    </div>
  );
};
