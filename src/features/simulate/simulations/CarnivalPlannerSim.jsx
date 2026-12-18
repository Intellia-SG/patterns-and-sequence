// src/features/simulate/simulations/CarnivalPlannerSim.jsx
import { useState } from 'react';
import carnivalImg from '../../../assets/sim/sim_carnival.jpg';
import { sounds } from '../../../utils/audio.js';
import { formatIndian } from '../../../core/questions/questionBank.js';

const BOOTHS = [
  { id: 'popcorn', name: 'Popcorn Stand', icon: '🍿', tickets: 34850, color: '#f43f5e' },
  { id: 'ring',    name: 'Ring Toss',     icon: '🎯', tickets: 34580, color: '#38bdf8' },
  { id: 'books',   name: 'Book Fair',     icon: '📚', tickets: 42190, color: '#4ade80' },
];

export default function CarnivalPlannerSim({ onComplete }) {
  const [taskIdx, setTaskIdx] = useState(0); // 0 = compare on image, 1 = rounding slider, 2 = countdown to 1,00,000
  const [compareStep, setCompareStep] = useState('most'); // 'most' | 'least' | 'done'
  const [compareMsg, setCompareMsg] = useState(null);

  const [sliderVal, setSliderVal] = useState(34200);
  const [roundChoice, setRoundChoice] = useState(null);
  const [roundDone, setRoundDone] = useState(false);

  const [counter, setCounter] = useState(97000);
  const [lakhQuiz, setLakhQuiz] = useState(null);
  const [score, setScore] = useState(0);

  // ── Task 1: Click booths directly on Carnival Image ──
  const handleSelectBooth = (booth) => {
    if (taskIdx !== 0 || compareStep === 'done') return;
    sounds.click();
    if (compareStep === 'most') {
      if (booth.id === 'books') {
        sounds.correct();
        setCompareMsg({ ok: true, text: '✓ Book Fair (42,190) has 4 Ten Thousands — bigger than 34,850 and 34,580!' });
        setCompareStep('least');
      } else {
        sounds.wrong();
        setCompareMsg({ ok: false, text: `${booth.name} has ${formatIndian(booth.tickets)} (3 in Ten Thousands). Look for a bigger Ten Thousands digit!` });
      }
    } else if (compareStep === 'least') {
      if (booth.id === 'ring') {
        sounds.correct();
        setScore((s) => s + 1);
        setCompareMsg({ ok: true, text: '✓ Ring Toss (34,580) < Popcorn Stand (34,850) because 5 Hundreds < 8 Hundreds!' });
        setCompareStep('done');
      } else {
        sounds.wrong();
        setCompareMsg({ ok: false, text: `Compare the Hundreds digit of Popcorn (34,850) and Ring Toss (34,580) — which is smaller?` });
      }
    }
  };

  // ── Task 2: Rounding 34,850 on Number Line ──
  const handleRoundPick = (val) => {
    if (roundDone) return;
    sounds.click();
    setRoundChoice(val);
    if (val === 35000) {
      sounds.correct();
      setRoundDone(true);
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  // ── Task 3: Countdown to 1,00,000 ──
  const handleBoostCounter = () => {
    if (counter >= 100000) return;
    sounds.click();
    const next = counter + 1000;
    setCounter(next);
    if (next === 100000) {
      sounds.badge();
    }
  };

  const handleLakhPick = (opt) => {
    if (lakhQuiz === '1,00,000') return;
    sounds.click();
    setLakhQuiz(opt);
    if (opt === '1,00,000') {
      sounds.correct();
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-0.5">
      {/* Task Progress Pills */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shadow-md shrink-0 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {['A. Compare Booths', 'B. Round Prizes', 'C. Reach 1,00,000'].map((label, idx) => (
            <span
              key={label}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-display font-black border ${
                idx === taskIdx
                  ? 'bg-cyan-400/20 border-cyan-400 text-cyan-200'
                  : idx < taskIdx
                  ? 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-slate-400'
              }`}
            >
              {idx < taskIdx ? '✓ ' : ''}{label}
            </span>
          ))}
        </div>
        <span className="text-xs sm:text-sm font-mono font-bold text-amber-300">Tasks: {score}/3</span>
      </div>

      {/* TASK 0: Select items directly from the Carnival Image */}
      {taskIdx === 0 && (
        <div className="flex flex-col gap-2.5 flex-1 min-h-0">
          <div className="bg-[#120728]/95 border border-amber-400/40 rounded-xl px-3.5 py-2.5 text-sm sm:text-base font-bold text-amber-200 shrink-0">
            {compareStep === 'most'
              ? '👆 Tap the Carnival Booth in the picture that collected the MOST tickets!'
              : compareStep === 'least'
              ? '👆 Great! Now tap the booth in the picture that collected the FEWEST tickets!'
              : '🎉 Awesome comparing! You ordered all 3 carnival booths!'}
          </div>

          {/* Interactive Carnival Scene with 3 clickable booths */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-xl bg-[#0b041c] flex-1 min-h-[210px]">
            <img
              src={carnivalImg}
              alt="School Carnival with Popcorn Stand, Ring Toss, and Book Fair booths"
              className="w-full h-full max-h-60 object-cover object-center block"
            />
            {/* Top 3 Interactive Booth Badges overlaid cleanly over the dark sky above each booth */}
            <div className="absolute inset-x-0 top-2 px-2 grid grid-cols-3 gap-1.5 sm:gap-3">
              {BOOTHS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleSelectBooth(b)}
                  style={{ borderColor: b.color }}
                  className="bg-[#120728]/92 hover:bg-[#23104c] border-2 rounded-xl p-2 text-center shadow-lg transition hover:scale-105 cursor-pointer"
                >
                  <div className="text-sm sm:text-base leading-tight">{b.icon} <span className="font-display font-black text-xs sm:text-sm text-white">{b.name}</span></div>
                  <div className="font-mono font-black text-sm sm:text-base md:text-lg text-amber-300 mt-0.5">{formatIndian(b.tickets)}</div>
                </button>
              ))}
            </div>
            {/* Transparent clickable hitboxes across the lower booth bodies too */}
            <div className="absolute inset-x-0 bottom-0 top-20 grid grid-cols-3">
              {BOOTHS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`Select ${b.name} with ${formatIndian(b.tickets)} tickets`}
                  onClick={() => handleSelectBooth(b)}
                  className="bg-transparent hover:bg-white/10 transition cursor-pointer border-r border-white/5 last:border-r-0"
                />
              ))}
            </div>
          </div>

          {compareMsg && (
            <div className={`px-3.5 py-2.5 rounded-xl border text-sm font-bold flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0 ${
              compareMsg.ok
                ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
                : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
            }`}>
              <span>{compareMsg.text}</span>
              {compareStep === 'done' && (
                <button
                  type="button"
                  onClick={() => { sounds.click(); setTaskIdx(1); }}
                  className="btn-gold font-display font-black text-sm py-2 px-5 rounded-full shrink-0 cursor-pointer"
                >
                  Next: Estimate Prizes →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TASK 1: Interactive Rounding Number Line */}
      {taskIdx === 1 && (
        <div className="flex flex-col gap-3 flex-1 justify-between bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3.5 sm:p-4">
          <div>
            <h4 className="font-display font-black text-base sm:text-lg text-amber-300 mb-1">
              🍿 Round Popcorn Stand&apos;s {formatIndian(34850)} tickets to the nearest 1,000!
            </h4>
            <p className="text-sm sm:text-base text-slate-200 font-semibold leading-snug">
              Slide the marker to <strong>34,850</strong> on the number line to see which thousand it is closer to:
            </p>
          </div>

          {/* Interactive Number Line */}
          <div className="bg-[#0b041c] border border-white/15 rounded-2xl p-3.5 flex flex-col gap-2.5">
            <div className="flex justify-between text-sm sm:text-base font-mono font-black">
              <span className="text-cyan-300">34,000</span>
              <span className="text-amber-300">Halfway: 34,500</span>
              <span className="text-emerald-300">35,000</span>
            </div>
            <input
              type="range"
              min={34000}
              max={35000}
              step={50}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              aria-label="Number line from 34,000 to 35,000"
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="text-center text-sm sm:text-base font-bold">
              Marker is at <span className="font-mono text-amber-300 font-black">{formatIndian(sliderVal)}</span>{' '}
              {sliderVal === 34850 && <span className="text-emerald-300">✓ Exact spot! (Past 34,500, closer to 35,000)</span>}
            </div>
          </div>

          {/* Choice buttons */}
          <div className="flex flex-col gap-2">
            <span className="text-sm sm:text-base font-bold text-slate-100">Which prize estimate should Maya order?</span>
            <div className="grid grid-cols-2 gap-2.5">
              {[34000, 35000].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={roundDone}
                  onClick={() => handleRoundPick(opt)}
                  className={`py-3 px-4 rounded-xl border-2 font-display font-black text-base sm:text-lg transition cursor-pointer ${
                    roundChoice === opt
                      ? opt === 35000
                        ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                        : 'bg-rose-950/90 border-rose-400 text-rose-200'
                      : 'bg-white/5 hover:bg-white/10 border-white/20 text-white'
                  }`}
                >
                  {formatIndian(opt)} tickets
                </button>
              ))}
            </div>
            {roundChoice === 34000 && !roundDone && (
              <p className="text-sm font-bold text-rose-300 text-center">
                Look at 34,850 — the Hundreds digit is 8 (past halfway 34,500), so it rounds UP!
              </p>
            )}
          </div>

          {roundDone && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-emerald-950/80 border border-emerald-400/60 rounded-xl px-3.5 py-2.5 fade-in-up">
              <span className="text-sm font-bold text-emerald-200">✓ 34,850 rounds up to 35,000!</span>
              <button
                type="button"
                onClick={() => { sounds.click(); setTaskIdx(2); }}
                className="btn-gold font-display font-black text-sm sm:text-base py-2 px-5 rounded-full cursor-pointer"
              >
                Next: Reach 1,00,000 →
              </button>
            </div>
          )}
        </div>
      )}

      {/* TASK 2: Final Countdown to 1,00,000 */}
      {taskIdx === 2 && (
        <div className="flex flex-col gap-3 flex-1 justify-between bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3.5 sm:p-4">
          <div>
            <h4 className="font-display font-black text-base sm:text-lg text-amber-300 mb-1">
              🎆 Final Carnival Goal: Reach 1,00,000 (One Lakh)!
            </h4>
            <p className="text-sm sm:text-base text-slate-200 font-semibold leading-snug">
              The ticket scoreboard is at 97,000 and grows by +1,000 every tap. Tap +1,000 until it hits 1,00,000!
            </p>
          </div>

          <div className="bg-[#0b041c] border-2 border-amber-400/50 rounded-2xl p-3.5 flex flex-col items-center gap-2.5">
            <div className="text-xs sm:text-sm uppercase tracking-wider font-bold text-slate-300">Carnival Ticket Counter</div>
            <div className={`font-display font-black text-4xl sm:text-5xl ${counter >= 100000 ? 'text-emerald-300' : 'text-amber-300'}`}>
              {formatIndian(counter)}
            </div>
            <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${((counter - 97000) / 3000) * 100}%` }}
              />
            </div>
            <button
              type="button"
              disabled={counter >= 100000}
              onClick={handleBoostCounter}
              className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-6 rounded-full cursor-pointer disabled:opacity-45"
            >
              {counter >= 100000 ? '🎉 1,00,000 Reached!' : 'Add +1,000 Tickets ⚡'}
            </button>
          </div>

          {counter >= 100000 && (
            <div className="flex flex-col gap-2.5 bg-emerald-950/50 border border-emerald-400/40 rounded-xl p-3 fade-in-up">
              <span className="text-sm sm:text-base font-bold text-amber-200">
                Final Check: What number is the successor (right after) 99,999?
              </span>
              <div className="grid grid-cols-3 gap-2">
                {['10,000', '1,00,000', '99,998'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleLakhPick(opt)}
                    className={`py-2.5 px-2 rounded-xl border text-sm sm:text-base font-display font-black cursor-pointer ${
                      lakhQuiz === opt
                        ? opt === '1,00,000'
                          ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                          : 'bg-rose-950/90 border-rose-400 text-rose-200'
                        : 'bg-white/5 hover:bg-white/10 border-white/20 text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {lakhQuiz === '1,00,000' && (
                <button
                  type="button"
                  onClick={() => onComplete?.(score)}
                  className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-6 rounded-full w-full cursor-pointer"
                >
                  Complete Station C ✓
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
