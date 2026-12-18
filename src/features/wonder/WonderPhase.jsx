// src/features/wonder/WonderPhase.jsx
import { useState, useEffect } from 'react';
import { WONDER_QUESTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';
import PlaceValueBlocks from '../../components/PlaceValueBlocks.jsx';
import story1 from '../../assets/story/1.png';

export default function WonderPhase({ onComplete, playNarration, stop }) {
  const [wonderIdx, setWonderIdx] = useState(0);
  const wonder = WONDER_QUESTIONS[wonderIdx];

  useEffect(() => {
    const segments = wonderHookNarration(wonder);
    if (segments.length > 0) {
      playNarration?.(segments);
    }
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wonderIdx]);

  const cycleWonder = () => {
    stop?.();
    setWonderIdx((i) => (i + 1) % WONDER_QUESTIONS.length);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-16px)] overflow-y-auto overflow-x-hidden justify-between gap-2.5">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder w-24 h-1.5 bg-purple-400 rounded-full shadow-[0_0_16px_rgba(192,132,252,0.8)] shrink-0" />

        <div className="w-full flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🔍</span>
            <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
              Phase 1: Wonder &amp; Curiosity
            </span>
          </div>
          <button
            onClick={cycleWonder}
            className="text-xs font-display font-bold px-3 py-1 rounded-full bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-purple-200 cursor-pointer transition"
          >
            🔄 Mystery {wonderIdx + 1}/{WONDER_QUESTIONS.length}
          </button>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 max-w-2xl shrink-0 leading-snug">
          {wonder.emoji} {wonder.question}
        </h2>

        {/* Feature Visual Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 flex flex-col sm:flex-row items-center gap-3.5 shadow-xl shrink-0">
          <img
            src={story1}
            alt="Maya and Chirpy looking at 45,236 coins on the classroom board"
            className="w-full sm:w-48 h-28 object-cover rounded-xl border border-white/20 shrink-0"
          />
          <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5">
            <div className="text-amber-300 font-display font-black text-xs sm:text-sm">
              Every digit in a 5-digit number has its own place &amp; power!
            </div>
            <PlaceValueBlocks digits={[4, 5, 2, 3, 6]} highlightIndex={1} revealTarget compact />
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-semibold">
              {wonder.subtext}
            </p>
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-base shrink-0">
            🐣
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            &ldquo;Hmm, I wonder! How can knowing place value and pattern rules help us jump straight to big numbers?&rdquo;
          </p>
        </div>

        <button
          onClick={onComplete}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover Maya&apos;s Story</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
