import React from 'react';
import { CalendarDays, PauseCircle, Check } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

interface Props {
  wireframe: boolean;
}

export const TiffinMockup: React.FC<Props> = ({ wireframe }) => {
  const meal = assetUrl('images/projects/tiffin-meal.jpg');

  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111] p-6">
        <div className="grid w-full max-w-[640px] grid-cols-12 gap-4 border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-4 font-mono text-[8px] text-[#999999]">
          <div className="wireframe-hatch col-span-7 flex min-h-[180px] items-center justify-center border border-[#333333]">
            [HERO_MEAL_PHOTO]
          </div>
          <div className="col-span-5 flex flex-col gap-2">
            <div className="border border-[#333333] p-2">DAY_STRIP [M T W T F]</div>
            <div className="border border-[#333333] p-2">TOMORROW_MENU</div>
            <div className="mt-auto border border-[#FF632B]/70 p-2 text-[#FF632B]">
              [SKIP_BEFORE_CUTOFF]
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E0E0E] p-4 sm:p-7">
      <div className="grid w-full max-w-[680px] grid-cols-12 overflow-hidden border border-[#292929] bg-[#0B0B0B] shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
        {/* Meal Photo Half */}
        <div className="relative col-span-12 min-h-[180px] sm:col-span-7">
          <img
            src={meal}
            alt="Overhead stainless steel Indian tiffin meal"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <div>
              <span className="font-mono text-[7px] uppercase tracking-widest text-[#FF632B]">
                Tomorrow’s Dabba
              </span>
              <p className="font-display text-lg font-medium text-[#F5F5F5]">Home-Style Veg Box</p>
            </div>
            <span className="border border-white/20 bg-black/70 px-2 py-0.5 font-mono text-[7px] uppercase text-[#F5F5F5]">
              Active
            </span>
          </div>
        </div>

        {/* Subscription Controls Half */}
        <div className="col-span-12 flex flex-col justify-between bg-[#111111] p-4 sm:col-span-5">
          <div>
            <div className="flex items-center justify-between font-mono text-[7.5px] uppercase tracking-widest text-[#999999]">
              <span>This Week</span>
              <CalendarDays className="h-3 w-3 text-[#FF632B]" />
            </div>

            <div className="mt-2.5 grid grid-cols-5 gap-1 font-mono text-[7.5px]">
              {[
                { d: 'M', s: 'done' },
                { d: 'T', s: 'done' },
                { d: 'W', s: 'active' },
                { d: 'T', s: 'skip' },
                { d: 'F', s: 'next' },
              ].map((day, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center border py-1.5 ${
                    day.s === 'active'
                      ? 'border-[#FF632B] bg-[#FF632B] text-[#0B0B0B]'
                      : day.s === 'skip'
                      ? 'border-[#292929] text-[#555555] line-through'
                      : 'border-[#292929] text-[#F5F5F5]'
                  }`}
                >
                  <span>{day.d}</span>
                  {day.s === 'done' && <Check className="mt-0.5 h-2 w-2 text-[#FF632B]" />}
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 text-[9px] text-[#CCCCCC]">
              <p className="font-mono text-[7px] uppercase tracking-widest text-[#999999]">
                Box Includes
              </p>
              <p>Dal Tadka · Steamed Basmati</p>
              <p>Aloo Gobhi · 3 Phulka Rotis · Pickle</p>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-[#292929] pt-3">
            <div className="flex items-center justify-between font-mono text-[7px] text-[#999999]">
              <span>Skip cut-off</span>
              <span className="text-[#FF632B]">09:30 AM</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 border border-[#292929] bg-[#0B0B0B] py-2 font-mono text-[7.5px] uppercase tracking-wider text-[#F5F5F5]">
              <PauseCircle className="h-3 w-3 text-[#FF632B]" />
              <span>Pause This Meal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
