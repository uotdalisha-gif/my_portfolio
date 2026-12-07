import React, { useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { useLanyardPhysics } from '../hooks/useLanyardPhysics';
import { PROFILE_DATA } from '../data/portfolioData';

interface LanyardCardProps {
  onCursorEnter?: (text: string, variant?: 'hover' | 'drag') => void;
  onCursorLeave?: () => void;
}

export const LanyardCard: React.FC<LanyardCardProps> = ({
  onCursorEnter,
  onCursorLeave
}) => {
  const {
    cardRef,
    clipRef,
    ropeMainRef,
    ropeAccentRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp
  } = useLanyardPhysics();

  const [isColorLocked, setIsColorLocked] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [revealPos, setRevealPos] = useState({ x: 50, y: 50, active: false });
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const onCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
    handlePointerDown(e);
  };

  const onCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setRevealPos({ x, y, active: true });
    handlePointerMove(e);
  };

  const onCardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDownPos.current) {
      const dist = Math.hypot(
        e.clientX - pointerDownPos.current.x,
        e.clientY - pointerDownPos.current.y
      );
      if (dist < 6 && !(e.target as HTMLElement).closest('button')) {
        setIsColorLocked((prev) => !prev);
      }
      pointerDownPos.current = null;
    }
    handlePointerUp(e);
  };

  const onCardPointerLeave = () => {
    setRevealPos((prev) => ({ ...prev, active: false }));
    onCursorLeave?.();
  };

  return (
    <div className="relative flex flex-col items-center select-none pt-10">
      {/* Dynamic SVG Lanyard Ribbon */}
      <svg
        className="overflow-visible pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 z-0"
        width="240"
        height="180"
        aria-hidden="true"
      >
        <circle cx="120" cy="0" r="4" fill="#222" />
        <path
          ref={ropeMainRef}
          d="M 120 0 Q 120 79.35 120 117.82"
          fill="none"
          stroke="#111115"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          ref={ropeAccentRef}
          d="M 120 0 Q 120 79.35 120 117.82"
          fill="none"
          stroke="#444"
          strokeWidth="1"
          strokeDasharray="4 4"
          opacity="0.7"
        />
      </svg>

      {/* Metal / Matte Dark Badge Clip */}
      <div
        ref={clipRef}
        style={{ transformOrigin: 'top center' }}
        className="relative z-10 -mb-3 transition-none will-change-transform"
      >
        <div className="w-8 h-5 bg-gradient-to-b from-slate-700 to-slate-900 rounded-sm border border-slate-600 shadow-md flex items-center justify-center">
          <div className="w-4 h-1 bg-black rounded-full" />
        </div>
      </div>

      {/* Interactive Draggable ID Card (Clean White Border, Dark Portrait Slot) */}
      <div
        ref={cardRef}
        onPointerDown={onCardPointerDown}
        onPointerMove={onCardPointerMove}
        onPointerUp={onCardPointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => onCursorEnter?.('DRAG', 'drag')}
        onMouseLeave={onCardPointerLeave}
        style={{ transformOrigin: 'top center' }}
        className="relative z-10 w-64 sm:w-72 bg-[#ebecef] text-slate-900 rounded-3xl p-3 sm:p-3.5 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] border-[5px] border-white transition-none group touch-none cursor-grab active:cursor-grabbing will-change-transform"
      >
        {/* Lanyard punch hole + Flip button */}
        <div className="relative flex items-center justify-center mb-2.5">
          <div className="w-10 h-2 bg-slate-400/80 rounded-full shadow-inner" />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped((prev) => !prev);
            }}
            aria-label={isFlipped ? 'Show front of ID badge' : 'Flip ID badge to back'}
            title={isFlipped ? 'Show portrait' : 'Flip badge'}
            className="absolute right-0 p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-black/5 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card Photo / Monogram Back with 3D Flip */}
        <div className="relative aspect-[3/4] w-full perspective-1000 pointer-events-none select-none">
          <div
            className={`relative w-full h-full preserve-3d transition-transform duration-500 motion-reduce:transition-none ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Face: Portrait + Cursor Color Reveal */}
            <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-[#0c0d12] border border-black/40 flex items-center justify-center shadow-inner">
              {PROFILE_DATA.avatarUrl ? (
                <>
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt="Portrait of Uot Dalisha"
                    width={288}
                    height={384}
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                    className="w-full h-full object-cover grayscale contrast-125 pointer-events-none select-none"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 sketch-paper-overlay pointer-events-none" />
                  <img
                    src={PROFILE_DATA.avatarUrl}
                    alt=""
                    aria-hidden="true"
                    width={288}
                    height={384}
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover contrast-105 pointer-events-none select-none transition-opacity duration-200"
                    style={{
                      opacity: isColorLocked || revealPos.active ? 1 : 0,
                      maskImage: isColorLocked
                        ? 'none'
                        : `radial-gradient(circle 85px at ${revealPos.x}% ${revealPos.y}%, black 0%, transparent 100%)`,
                      WebkitMaskImage: isColorLocked
                        ? 'none'
                        : `radial-gradient(circle 85px at ${revealPos.x}% ${revealPos.y}%, black 0%, transparent 100%)`
                    }}
                  />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 space-y-2 p-4 text-center">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
                    <span className="text-xs font-mono text-slate-400">PHOTO</span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">Photo slot ready</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-white/80 pointer-events-none select-none">
                <span className="tracking-widest uppercase font-bold text-white drop-shadow">DALISHA</span>
                <span className="bg-black/60 px-2 py-0.5 rounded border border-white/10 backdrop-blur-sm">
                  {isColorLocked ? 'COLOR: LOCKED' : 'ID: BBU-2026'}
                </span>
              </div>
            </div>

            {/* Back Face: Monogram & Credentials */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl overflow-hidden bg-gradient-to-br from-[#12131a] via-[#0c0d12] to-[#08090d] border border-black/40 flex flex-col items-center justify-center p-6 text-center text-white space-y-4 shadow-inner">
              <div className="w-16 h-16 rounded-2xl bg-white text-black font-serif italic text-3xl font-bold flex items-center justify-center shadow-lg">
                D
              </div>
              <div className="space-y-1">
                <p className="text-sm font-display font-bold tracking-wider uppercase">{PROFILE_DATA.name}</p>
                <p className="text-[11px] font-mono text-[#60a5fa]">IT Specialist &amp; Developer</p>
              </div>
              <div className="pt-2 border-t border-white/10 w-full text-[10px] font-mono text-slate-400 space-y-0.5">
                <p>{PROFILE_DATA.university}</p>
                <p>{PROFILE_DATA.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-2">
          <span className="text-[10px] font-mono text-slate-500">
            ⚡ Drag badge · Click to {isColorLocked ? 'unlock' : 'lock'} color
          </span>
        </div>
      </div>
    </div>
  );
};

