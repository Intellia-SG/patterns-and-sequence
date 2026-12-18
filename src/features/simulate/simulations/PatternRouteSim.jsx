// src/features/simulate/simulations/PatternRouteSim.jsx
import { useState } from 'react';
import trackerImg from '../../../assets/sim/sim_tracker.jpg';
import { sounds } from '../../../utils/audio.js';
import { formatIndian } from '../../../core/questions/questionBank.js';

const ROUTES = [
  {
    id: 1,
    title: "Maya's Weekly Fundraiser Road",
    story: 'Aligned with Story Section B! Find the weekly jump rule and predict Week 4.',
    unit: 'coins',
    terms: [45236, 47236, 49236, 51236, 53236],
    blankIdx: 3,
    rule: 2000,
    ruleOptions: [1000, 2000, 5000, 200],
    termOptions: [50236, 51236, 52236, 51436],
  },
  {
    id: 2,
    title: 'Reading Bus Page Counter',
    story: 'Every school bus stop adds the same number of pages read by Grade 4.',
    unit: 'pages',
    terms: [14500, 15000, 15500, 16000, 16500],
    blankIdx: 2,
    rule: 500,
    ruleOptions: [100, 250, 500, 1000],
    termOptions: [15250, 15400, 15500, 15800],
  },
  {
    id: 3,
    title: 'Playground Goal Countdown',
    story: 'Each day, the remaining coins needed goes DOWN by the same rule!',
    unit: 'left',
    terms: [28400, 27400, 26400, 25400, 24400],
    blankIdx: 3,
    rule: -1000,
    ruleOptions: [-500, -1000, -2000, 1000],
    termOptions: [25400, 25000, 24900, 26000],
  },
];

function formatRule(r) {
  return r >= 0 ? `+${formatIndian(r)}` : `−${formatIndian(Math.abs(r))}`;
}

export default function PatternRouteSim({ onComplete }) {
  const [routeIdx, setRouteIdx] = useState(0);
  const [testedRule, setTestedRule] = useState(null);
  const [ruleLocked, setRuleLocked] = useState(false);
  const [pickedTerm, setPickedTerm] = useState(null);
  const [termConfirmed, setTermConfirmed] = useState(false);
  const [score, setScore] = useState(0);

  const route = ROUTES[routeIdx];
  const answer = route.terms[route.blankIdx];

  const handleTestRule = (r) => {
    if (ruleLocked) return;
    sounds.click();
    setTestedRule(r);
    if (r === route.rule) {
      sounds.correct();
      setRuleLocked(true);
    } else {
      sounds.wrong();
    }
  };

  const handlePickTerm = (val) => {
    if (!ruleLocked || termConfirmed) return;
    sounds.click();
    setPickedTerm(val);
    setTermConfirmed(true);
    if (val === answer) {
      sounds.correct();
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  const handleNextRoute = () => {
    sounds.click();
    if (routeIdx < ROUTES.length - 1) {
      setRouteIdx((i) => i + 1);
      setTestedRule(null);
      setRuleLocked(false);
      setPickedTerm(null);
      setTermConfirmed(false);
    } else {
      onComplete?.(score);
    }
  };

  const prevTerm = route.terms[route.blankIdx - 1];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-0.5">
      {/* Route Header */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shadow-md shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs sm:text-sm font-black px-3 py-0.5 rounded-full">
              Route {routeIdx + 1} / {ROUTES.length}
            </span>
            <span className="font-display font-black text-base sm:text-lg text-cyan-300">{route.title}</span>
          </div>
          <span className="text-xs sm:text-sm font-mono font-bold text-slate-200">
            Solved: {score}/{ROUTES.length}
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-100 font-semibold leading-snug">{route.story}</p>
      </div>

      {/* Interactive Milestone Image Banner */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-xl bg-[#0b041c] shrink-0">
        <img
          src={trackerImg}
          alt="School bus driving past five glowing milestone stones toward the school playground"
          className="w-full h-28 sm:h-36 object-cover object-center block"
        />
        <div className="px-2 py-2 bg-gradient-to-t from-[#0b041c] via-[#0b041c]/95 to-[#0b041c]/80 border-t border-white/10">
          <div className="grid grid-cols-5 gap-1.5 items-center">
            {route.terms.map((t, i) => {
              const isBlank = i === route.blankIdx;
              const revealed = isBlank && termConfirmed;
              return (
                <div
                  key={i}
                  className={`rounded-xl p-1.5 sm:p-2 border-2 text-center transition-all ${
                    isBlank
                      ? revealed
                        ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                        : 'bg-amber-950/80 border-amber-400 border-dashed text-amber-200'
                      : 'bg-[#1a0d3d] border-cyan-400/40 text-white'
                  }`}
                >
                  <div className="text-[11px] sm:text-xs uppercase font-bold text-slate-300">Stop {i + 1}</div>
                  <div className="font-display font-black text-sm sm:text-base md:text-lg truncate">
                    {isBlank ? (revealed ? formatIndian(answer) : '?') : formatIndian(t)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 1: Test & Lock Rule */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-black text-xs sm:text-sm md:text-base text-amber-300">
            Step 1: Test the Jump Rule ({formatIndian(route.terms[0])} → {formatIndian(route.terms[1])})
          </span>
          {ruleLocked && <span className="text-xs sm:text-sm font-black text-emerald-300">✓ Rule: {formatRule(route.rule)}</span>}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {route.ruleOptions.map((r) => {
            const isPicked = testedRule === r;
            const isCorrect = r === route.rule;
            return (
              <button
                key={r}
                type="button"
                disabled={ruleLocked}
                onClick={() => handleTestRule(r)}
                className={`py-2.5 px-2 rounded-xl border text-sm sm:text-base font-display font-black transition cursor-pointer ${
                  isPicked
                    ? isCorrect
                      ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                      : 'bg-rose-950/90 border-rose-400 text-rose-200'
                    : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100'
                } disabled:cursor-default`}
              >
                {formatRule(r)}
              </button>
            );
          })}
        </div>

        {testedRule !== null && (
          <p className={`text-xs sm:text-sm font-bold text-center ${ruleLocked ? 'text-emerald-300' : 'text-rose-300'}`}>
            {formatIndian(route.terms[0])} {testedRule >= 0 ? '+' : '−'} {formatIndian(Math.abs(testedRule))} ={' '}
            {formatIndian(route.terms[0] + testedRule)}{' '}
            {ruleLocked ? `✓ Matches Stop 2 (${formatIndian(route.terms[1])})!` : `≠ ${formatIndian(route.terms[1])}. Try another jump!`}
          </p>
        )}
      </div>

      {/* Step 2: Predict Missing Stop */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col gap-2 shrink-0 mt-auto">
        <span className="font-display font-black text-xs sm:text-sm md:text-base text-cyan-300">
          Step 2: Apply {ruleLocked ? formatRule(route.rule) : 'the rule'} from Stop {route.blankIdx} ({formatIndian(prevTerm)}) to find Stop {route.blankIdx + 1}:
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {route.termOptions.map((opt) => {
            const isCorrect = opt === answer;
            const isChosen = pickedTerm === opt;
            let cls = 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100';
            if (!ruleLocked) cls = 'bg-white/5 border-white/10 text-slate-500 opacity-50 cursor-not-allowed';
            else if (termConfirmed) {
              if (isCorrect) cls = 'bg-emerald-950/90 border-emerald-400 text-emerald-200';
              else if (isChosen) cls = 'bg-rose-950/90 border-rose-400 text-rose-200';
              else cls = 'bg-white/5 border-white/10 text-slate-400 opacity-50';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={!ruleLocked || termConfirmed}
                onClick={() => handlePickTerm(opt)}
                className={`py-2.5 px-2 rounded-xl border text-sm sm:text-base md:text-lg font-display font-black transition cursor-pointer ${cls}`}
              >
                {formatIndian(opt)}
              </button>
            );
          })}
        </div>

        {termConfirmed && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-emerald-950/60 border border-emerald-400/50 rounded-xl px-3.5 py-2 fade-in-up">
            <span className="text-xs sm:text-sm font-bold text-emerald-200">
              {pickedTerm === answer ? '🎉 Spot on!' : `Answer: ${formatIndian(answer)}.`}{' '}
              {formatIndian(prevTerm)} {route.rule >= 0 ? '+' : '−'} {formatIndian(Math.abs(route.rule))} = {formatIndian(answer)}
            </span>
            <button
              type="button"
              onClick={handleNextRoute}
              className="btn-gold font-display font-black text-sm sm:text-base py-2 px-5 rounded-full shrink-0 cursor-pointer"
            >
              {routeIdx < ROUTES.length - 1 ? 'Next Route →' : 'Complete Station B ✓'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
