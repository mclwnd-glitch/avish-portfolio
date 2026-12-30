import React from 'react';
import { BellRing, Clock, MapPin, Ticket, CheckCircle2 } from 'lucide-react';

interface Props {
  wireframe: boolean;
  compact?: boolean;
}

export const QueueLessMockup: React.FC<Props> = ({ wireframe, compact = false }) => {
  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center gap-5 bg-[#111111] p-3 sm:p-5">
        <div
          className={`flex flex-col border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-2.5 font-mono text-[7.5px] text-[#999999] ${
            compact ? 'h-full w-full max-w-[190px]' : 'aspect-[9/19] w-[42%] max-w-[210px]'
          }`}
        >
          <div className="mb-3 flex justify-between border-b border-[#292929] pb-1.5">
            <span className="text-[#FF632B]">ACTIVE_TOKEN</span>
            <span>LIVE</span>
          </div>
          <div className="mb-3 flex h-24 items-center justify-center rounded-full border border-dashed border-[#FF632B]/60 text-[8px] text-[#F5F5F5]">
            [PROGRESS_RING]
          </div>
          <div className="mb-2 h-5 border border-[#333333] px-1.5 leading-5">TOKEN_ID_LG</div>
          <div className="mb-2 h-10 border border-[#292929] p-1">ETA_ALERT_BOX</div>
          <div className="mt-auto h-6 border border-[#FF632B]/60 text-center leading-6 text-[#FF632B]">
            [DEFER_BTN]
          </div>
        </div>

        {!compact && (
          <div className="mt-7 hidden aspect-[9/19] w-[40%] max-w-[200px] flex-col border border-dashed border-[#444444] bg-[#0B0B0B] p-3 font-mono text-[7.5px] text-[#999999] sm:flex">
            <div className="mb-2 border-b border-[#292929] pb-1.5">SERVICE_SELECT</div>
            <div className="mb-2 h-10 border border-[#333333] p-1">VENUE_ROW_01</div>
            <div className="mb-2 h-10 border border-[#333333] p-1">VENUE_ROW_02</div>
            <div className="mb-2 h-10 border border-[#333333] p-1">VENUE_ROW_03</div>
            <div className="mt-auto border border-dashed border-[#333333] p-2 text-center">
              [PUSH_NUDGE]
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center gap-4 overflow-hidden bg-[#101010] p-5 sm:gap-7 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF632B]/[0.06] blur-3xl"
      />

      {/* Primary Phone: Live Token */}
      <div
        className={`relative z-10 flex flex-col border border-[#2F2F2F] bg-[#0B0B0B] shadow-[0_30px_70px_rgba(0,0,0,0.8)] ${
          compact
            ? 'h-full w-full max-w-[198px] rounded-[18px] p-2.5'
            : 'aspect-[9/19] w-[46%] max-w-[225px] rounded-[26px] p-3.5'
        }`}
      >
        <div className={`mx-auto h-1 w-9 rounded-full bg-[#292929] ${compact ? 'mb-2' : 'mb-3'}`} />
        <div className="flex items-center justify-between whitespace-nowrap">
          <span className="font-mono text-[7px] uppercase tracking-widest text-[#FF632B]">
            ● Queue Live
          </span>
          <span className="font-mono text-[7px] text-[#999999]">CTR 03</span>
        </div>

        {/* Circular Progress Token */}
        <div className={`flex flex-col items-center justify-center ${compact ? 'my-2' : 'my-3.5'}`}>
          <div
            className={`relative flex items-center justify-center rounded-full border-[3px] border-[#222222] ${
              compact ? 'h-20 w-20' : 'h-28 w-28'
            }`}
          >
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="#FF632B"
                strokeWidth="3"
                strokeDasharray="352"
                strokeDashoffset="98"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center leading-tight">
              <p className="font-mono text-[6px] uppercase tracking-widest text-[#999999]">
                Token
              </p>
              <p className={`font-display font-bold tracking-tight text-[#F5F5F5] ${compact ? 'text-lg' : 'text-2xl'}`}>
                A-42
              </p>
              <p className="font-mono text-[6px] text-[#FF632B]">5 ahead</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1 border-y border-[#222222] py-1.5 text-[7.5px]">
          <div className="flex items-center justify-between gap-2 whitespace-nowrap">
            <span className="text-[#999999]">Serving</span>
            <span className="font-mono text-[#F5F5F5]">A-37</span>
          </div>
          <div className="flex items-center justify-between gap-2 whitespace-nowrap">
            <span className="text-[#999999]">Desk</span>
            <span className="truncate text-[#F5F5F5]">Campus Clinic</span>
          </div>
        </div>

        {/* Running Late Action */}
        <div className="mt-auto space-y-1.5 pt-1.5">
          <div className="flex items-center gap-1.5 rounded-lg border border-[#FF632B]/40 bg-[#FF632B]/10 px-2 py-1 text-[7px] leading-tight text-[#F5F5F5]">
            <BellRing className="h-2.5 w-2.5 shrink-0 text-[#FF632B]" />
            <span className="truncate">Head over at A-40</span>
          </div>
          {!compact && (
            <div className="rounded-lg border border-[#292929] py-1.5 text-center font-mono text-[7px] uppercase tracking-wider text-[#999999]">
              Running late? Defer +2
            </div>
          )}
        </div>
      </div>

      {/* Secondary Phone: Remote Booking + Notification */}
      {!compact && (
        <div className="relative z-10 mt-8 hidden aspect-[9/19] w-[44%] max-w-[215px] flex-col rounded-[26px] border border-[#2F2F2F] bg-[#0F0F0F] p-3.5 shadow-[0_30px_70px_rgba(0,0,0,0.85)] sm:flex">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#292929]" />
          <p className="font-mono text-[7px] uppercase tracking-widest text-[#999999]">
            Book Remotely
          </p>
          <p className="mt-1 font-display text-sm font-medium text-[#F5F5F5]">
            Nearby Counters
          </p>

          <div className="mt-3 space-y-2">
            {[
              { name: 'Admin Office', wait: 'Open · Light', active: true },
              { name: 'Campus Clinic', wait: 'Open · Active', active: false },
              { name: 'ID Card Desk', wait: 'Open · Moderate', active: false },
            ].map((desk) => (
              <div
                key={desk.name}
                className={`rounded-xl border p-2 ${
                  desk.active
                    ? 'border-[#FF632B]/60 bg-[#181818]'
                    : 'border-[#262626] bg-[#141414]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-medium text-[#F5F5F5]">{desk.name}</span>
                  <Ticket
                    className={`h-3 w-3 ${desk.active ? 'text-[#FF632B]' : 'text-[#666666]'}`}
                  />
                </div>
                <div className="mt-1 flex items-center gap-2 font-mono text-[6.5px] text-[#999999]">
                  <span className="flex items-center gap-0.5">
                    <Clock className="h-2.5 w-2.5" /> {desk.wait}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-xl border border-[#292929] bg-[#141414] p-2.5">
            <div className="flex items-center gap-1.5 text-[7.5px] text-[#FF632B]">
              <CheckCircle2 className="h-3 w-3" />
              <span className="font-mono uppercase tracking-wider">Check-In Ready</span>
            </div>
            <p className="mt-1 flex items-center gap-1 text-[7.5px] text-[#999999]">
              <MapPin className="h-2.5 w-2.5" /> Show code A-42 at desk
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
