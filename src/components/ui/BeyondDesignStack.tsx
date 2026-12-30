import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera, Cpu, Coffee, Sparkles, Car } from 'lucide-react';
import { ABOUT_PAGE } from '../../data/content';
import { assetUrl } from '../../utils/asset';
import { useCursor } from '../../context/CursorContext';

type CardItem = (typeof ABOUT_PAGE.beyondDesign.cards)[number];

const CARD_ICONS: Record<string, React.ReactNode> = {
  cars: <Car className="h-6 w-6 text-[#FF632B]" />,
  'college-events': <Sparkles className="h-6 w-6 text-[#FF632B]" />,
  photography: <Camera className="h-6 w-6 text-[#FF632B]" />,
  tech: <Cpu className="h-6 w-6 text-[#FF632B]" />,
  moments: <Coffee className="h-6 w-6 text-[#FF632B]" />,
};

export const BeyondDesignStack: React.FC = () => {
  const [order, setOrder] = useState<CardItem[]>([...ABOUT_PAGE.beyondDesign.cards]);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });
  const { setCursor, resetCursor } = useCursor();

  const cycleNext = () => {
    setOrder((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const cyclePrev = () => {
    setOrder((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    startPos.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragOffset({
      x: e.clientX - startPos.current.x,
      y: e.clientY - startPos.current.y,
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const dist = Math.hypot(dragOffset.x, dragOffset.y);
    if (dist > 85) {
      cycleNext();
    }
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
  };

  const activeCard = order[0];

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
      {/* Interactive Draggable Card Stack */}
      <div className="relative flex flex-col items-center lg:col-span-6">
        <div
          className="relative h-[430px] w-full max-w-[350px] touch-none select-none sm:h-[470px]"
          onMouseEnter={() => setCursor('drag', 'Drag / Flip')}
          onMouseLeave={resetCursor}
        >
          {[...order].reverse().map((card, reverseIdx) => {
            const stackIdx = order.length - 1 - reverseIdx;
            const isTop = stackIdx === 0;
            const translateX = isTop ? dragOffset.x : stackIdx * 8;
            const translateY = isTop ? dragOffset.y : stackIdx * 6;
            const rotate = isTop
              ? card.rotate * 0.25 + dragOffset.x * 0.045
              : card.rotate;
            const scale = 1 - stackIdx * 0.045;

            return (
              <div
                key={card.id}
                onPointerDown={isTop ? handlePointerDown : undefined}
                onPointerMove={isTop ? handlePointerMove : undefined}
                onPointerUp={isTop ? handlePointerUp : undefined}
                onPointerCancel={isTop ? handlePointerUp : undefined}
                onClick={isTop && Math.hypot(dragOffset.x, dragOffset.y) < 8 ? cycleNext : undefined}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                  zIndex: order.length - stackIdx,
                  transition:
                    isTop && isDragging
                      ? 'none'
                      : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
                  opacity: stackIdx > 3 ? 0.2 : 1 - stackIdx * 0.12,
                }}
                className="absolute inset-0 flex flex-col overflow-hidden border border-[#2F2F2F] bg-[#141414] shadow-[0_26px_70px_rgba(0,0,0,0.8)]"
              >
                {/* Visual Surface */}
                <div className="relative flex-1 overflow-hidden bg-[#0E0E0E]">
                  {card.image ? (
                    <img
                      src={assetUrl(card.image)}
                      alt={`${card.title} — ${card.caption}`}
                      draggable={false}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    /* High-craft film-plate visual placeholder — swap by adding image path in src/data/content.ts */
                    <div className="relative flex h-full w-full flex-col justify-between p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)',
                          backgroundSize: '36px 36px',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#FF632B]/[0.12] blur-2xl"
                      />
                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-widest text-[#999999]">
                        <span>{card.tag}</span>
                        <span>35MM</span>
                      </div>
                      <div className="relative z-10 space-y-4">
                        <div className="flex h-12 w-12 items-center justify-center border border-[#292929] bg-[#0B0B0B]">
                          {CARD_ICONS[card.id]}
                        </div>
                        <p className="font-display text-4xl font-bold leading-none tracking-tightest text-[#F5F5F5]">
                          {card.title}
                        </p>
                        <p className="font-handwritten text-2xl text-[#FF632B]">{card.note}</p>
                      </div>
                      <div className="relative z-10 font-mono text-[9px] uppercase tracking-widest text-[#666666]">
                        Personal Archive · Frame {card.tag.slice(0, 2)}
                      </div>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-[#F5F5F5]">
                    <span>{card.tag}</span>
                    <span>{stackIdx === 0 ? 'DRAG' : ''}</span>
                  </div>
                </div>

                {/* Bottom Polaroid-Style Metadata Strip */}
                <div className="flex items-center justify-between border-t border-[#292929] bg-[#141414] px-4 py-3.5">
                  <span className="font-display text-base font-medium text-[#F5F5F5]">
                    {card.title}
                  </span>
                  <span className="font-handwritten text-lg text-[#FF632B]">{card.note}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={cyclePrev}
            aria-label="Previous photo card"
            className="flex h-10 w-10 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#999999]">
            {ABOUT_PAGE.beyondDesign.cards.findIndex((c) => c.id === activeCard.id) + 1} /{' '}
            {ABOUT_PAGE.beyondDesign.cards.length}
          </span>
          <button
            type="button"
            onClick={cycleNext}
            aria-label="Next photo card"
            className="flex h-10 w-10 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-colors hover:border-[#FF632B] hover:text-[#FF632B]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Side Context List */}
      <div className="space-y-6 lg:col-span-6">
        <div className="border-b border-[#292929] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#FF632B]">
            Currently Viewing — {activeCard.tag}
          </p>
          <h3 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#F5F5F5] sm:text-4xl">
            {activeCard.title}
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[#999999]">
            {activeCard.caption}
          </p>
        </div>

        <ul className="divide-y divide-[#292929]">
          {ABOUT_PAGE.beyondDesign.cards.map((card) => {
            const isCurrent = card.id === activeCard.id;
            return (
              <li key={card.id}>
                <button
                  type="button"
                  onClick={() => {
                    setOrder((prev) => {
                      const idx = prev.findIndex((c) => c.id === card.id);
                      return [...prev.slice(idx), ...prev.slice(0, idx)];
                    });
                  }}
                  className={`flex w-full items-center justify-between py-3.5 text-left transition-colors ${
                    isCurrent ? 'text-[#FF632B]' : 'text-[#999999] hover:text-[#F5F5F5]'
                  }`}
                >
                  <span className="font-display text-lg">{card.title}</span>
                  <span className="font-mono text-[10px] tracking-widest">{card.tag}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
