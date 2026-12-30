import React from 'react';
import { Bell, Calendar, CheckCircle2, Clock, MessageSquare, ThumbsUp } from 'lucide-react';

interface Props {
  wireframe: boolean;
}

export const MessConnectMockup: React.FC<Props> = ({ wireframe }) => {
  if (wireframe) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#111111] p-5 sm:p-8">
        <div className="w-full max-w-[680px] border border-dashed border-[#FF632B]/70 bg-[#0B0B0B] p-3 font-mono text-[8px] text-[#999999]">
          <div className="mb-3 flex items-center justify-between border-b border-[#292929] pb-2">
            <span className="text-[#FF632B]">MESSCONNECT_WEB_V1</span>
            <span>NAV · SEARCH · USER</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-3 hidden space-y-2 border-r border-[#292929] pr-2 sm:block">
              <div className="h-4 border border-[#FF632B]/50" />
              <div className="h-3 border border-[#333333]" />
              <div className="h-3 border border-[#333333]" />
              <div className="h-3 border border-[#333333]" />
            </div>
            <div className="col-span-12 space-y-2.5 sm:col-span-9">
              <div className="wireframe-hatch flex h-16 items-center justify-center border border-[#333333]">
                [ACTIVE_MEAL_SLOT_BANNER]
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-20 border border-[#333333] p-1.5">MENU_LIST</div>
                <div className="h-20 border border-[#333333] p-1.5">TIMINGS</div>
                <div className="h-20 border border-[#333333] p-1.5">SUGGESTIONS</div>
              </div>
              <div className="h-12 border border-[#292929] p-1.5">
                [FEEDBACK_QUEUE · STATUS_TAGS]
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#101010] p-4 sm:p-7">
      <div className="w-full max-w-[700px] overflow-hidden border border-[#292929] bg-[#0B0B0B] shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between border-b border-[#292929] bg-[#141414] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#333333]" />
            <span className="h-2 w-2 rounded-full bg-[#333333]" />
            <span className="h-2 w-2 rounded-full bg-[#FF632B]" />
          </div>
          <span className="font-mono text-[8px] text-[#999999]">messconnect.campus / today</span>
          <Bell className="h-3 w-3 text-[#999999]" />
        </div>

        {/* App Body */}
        <div className="grid grid-cols-12">
          {/* Sidebar */}
          <div className="col-span-3 hidden flex-col justify-between border-r border-[#292929] bg-[#0E0E0E] p-3.5 sm:flex">
            <div>
              <p className="font-display text-sm font-bold tracking-tight text-[#F5F5F5]">
                Mess<span className="text-[#FF632B]">Connect</span>
              </p>
              <div className="mt-4 space-y-1 font-mono text-[8px] uppercase tracking-wider">
                <div className="border-l-2 border-[#FF632B] bg-[#1B1B1B] px-2 py-1.5 text-[#F5F5F5]">
                  Today Menu
                </div>
                <div className="px-2 py-1.5 text-[#999999]">Weekly Plan</div>
                <div className="px-2 py-1.5 text-[#999999]">Feedback</div>
                <div className="px-2 py-1.5 text-[#999999]">Suggestions</div>
                <div className="px-2 py-1.5 text-[#999999]">Notices</div>
              </div>
            </div>
            <div className="border-t border-[#292929] pt-2.5 text-[8px] text-[#999999]">
              <p className="font-mono uppercase text-[#FF632B]">Hostel Block</p>
              <p className="mt-0.5 text-[#F5F5F5]">Student View</p>
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="col-span-12 space-y-3 p-3.5 sm:col-span-9 sm:p-4">
            {/* Active Meal Banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 border border-[#292929] bg-[#141414] p-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-[7px] uppercase tracking-widest">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF632B]" />
                  <span className="text-[#FF632B]">Serving Now</span>
                  <span className="text-[#999999]">· 12:30 – 14:30</span>
                </div>
                <p className="mt-1 font-display text-base font-medium text-[#F5F5F5]">
                  Lunch Menu — Wednesday
                </p>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[7px] text-[#999999]">
                <Calendar className="h-3 w-3" />
                <span>WEEKLY GRID</span>
              </div>
            </div>

            {/* Menu + Suggestions Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="border border-[#292929] bg-[#111111] p-3 sm:col-span-7">
                <p className="mb-2 font-mono text-[7px] uppercase tracking-widest text-[#999999]">
                  On the Plate
                </p>
                <ul className="divide-y divide-[#222222] text-[10px] text-[#F5F5F5]">
                  {[
                    ['Dal Tadka', 'Main'],
                    ['Jeera Rice & Roti', 'Staple'],
                    ['Paneer Bhurji', 'Special'],
                    ['Curd & Salad', 'Side'],
                  ].map(([dish, tag]) => (
                    <li key={dish} className="flex items-center justify-between py-1.5">
                      <span>{dish}</span>
                      <span className="font-mono text-[7px] uppercase text-[#999999]">{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-2 sm:col-span-5">
                <div className="border border-[#292929] bg-[#111111] p-2.5">
                  <div className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-wider text-[#999999]">
                    <Clock className="h-2.5 w-2.5 text-[#FF632B]" />
                    <span>Next Slot</span>
                  </div>
                  <p className="mt-1 font-display text-xs font-medium text-[#F5F5F5]">
                    Evening Snacks
                  </p>
                  <p className="font-mono text-[7px] text-[#999999]">17:00 – 18:15 · Chai & Poha</p>
                </div>

                <div className="border border-[#292929] bg-[#111111] p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[7px] uppercase tracking-wider text-[#999999]">
                      Quick Feedback
                    </span>
                    <MessageSquare className="h-2.5 w-2.5 text-[#FF632B]" />
                  </div>
                  <p className="mt-1 text-[9px] text-[#F5F5F5]">How was today’s meal?</p>
                  <div className="mt-2 flex gap-1.5">
                    {['Good', 'Okay', 'Improve'].map((label, idx) => (
                      <span
                        key={label}
                        className={`border px-1.5 py-0.5 font-mono text-[6.5px] uppercase ${
                          idx === 0
                            ? 'border-[#FF632B] bg-[#FF632B]/15 text-[#FF632B]'
                            : 'border-[#292929] text-[#999999]'
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestion Queue Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border border-[#292929] bg-[#111111] px-3 py-2">
              <div className="flex items-center gap-2 text-[9px]">
                <ThumbsUp className="h-3 w-3 text-[#FF632B]" />
                <span className="text-[#F5F5F5]">Suggestion: Add cold coffee option on Fridays</span>
              </div>
              <span className="inline-flex items-center gap-1 border border-[#292929] px-1.5 py-0.5 font-mono text-[6.5px] uppercase text-[#999999]">
                <CheckCircle2 className="h-2.5 w-2.5 text-[#FF632B]" />
                Under Review
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
