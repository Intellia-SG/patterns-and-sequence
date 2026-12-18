// src/features/simulate/simulations/FundraiserVaultSim.jsx
import { useState } from 'react';
import vaultImg from '../../../assets/sim/sim_vault.jpg';
import { sounds } from '../../../utils/audio.js';
import { formatIndian } from '../../../core/questions/questionBank.js';

const PLACES = [
  { key: 'tth', label: 'T.Th', full: 'Ten Thousands', value: 10000, item: 'Treasure Chest', accent: '#c084fc' },
  { key: 'th',  label: 'Th',   full: 'Thousands',     value: 1000,  item: 'Emerald Jar',    accent: '#4ade80' },
  { key: 'h',   label: 'H',    full: 'Hundreds',      value: 100,   item: 'Amber Crate',    accent: '#fb923c' },
  { key: 't',   label: 'T',    full: 'Tens',          value: 10,    item: 'Cyan Tube',      accent: '#38bdf8' },
  { key: 'o',   label: 'O',    full: 'Ones',          value: 1,     item: 'Ruby Dish',      accent: '#f43f5e' },
];

const MISSIONS = [
  {
    id: 1,
    title: "Maya's Playground Vault",
    story: 'Build the exact coin count from Story Section A: 45,236 coins!',
    target: 45236,
    targetDigits: [4, 5, 2, 3, 6],
    checkPrompt: 'In 45,236, what is the real value of the 5 in the Emerald Thousands Jar?',
    checkOptions: [50, 500, 5000, 50000],
    checkAnswer: 5000,
    checkExplain: '5 in the Thousands place means 5 × 1,000 = 5,000!',
  },
  {
    id: 2,
    title: 'Library Book Drive',
    story: 'Watch the zero placeholders! Pack 60,408 reading tokens into the vault.',
    target: 60408,
    targetDigits: [6, 0, 4, 0, 8],
    checkPrompt: 'In 60,408, why are the Thousands Jar and Tens Tube set to 0?',
    checkOptions: [
      'There are 0 thousands and 0 tens',
      'Zero means add 10 more coins',
      'Zero turns 6 into 600',
      'You can skip writing zeros',
    ],
    checkAnswer: 'There are 0 thousands and 0 tens',
    checkExplain: 'Zero holds the empty place so 6 stays in Ten Thousands (60,000) and 4 stays in Hundreds (400)!',
  },
  {
    id: 3,
    title: 'Sports Day Step Bank',
    story: 'Pack 83,520 steps collected by Grade 4 classes for the fitness board!',
    target: 83520,
    targetDigits: [8, 3, 5, 2, 0],
    checkPrompt: 'What is 83,520 written in expanded form?',
    checkOptions: [
      '80,000 + 3,000 + 500 + 20',
      '8,000 + 300 + 50 + 2',
      '80,000 + 300 + 50 + 20',
      '80,000 + 3,000 + 50 + 2',
    ],
    checkAnswer: '80,000 + 3,000 + 500 + 20',
    checkExplain: '8×10,000 + 3×1,000 + 5×100 + 2×10 + 0 = 83,520!',
  },
];

export default function FundraiserVaultSim({ onComplete }) {
  const [missionIdx, setMissionIdx] = useState(0);
  const [digits, setDigits] = useState([0, 0, 0, 0, 0]);
  const [step, setStep] = useState('build'); // 'build' | 'quiz' | 'done'
  const [buildFeedback, setBuildFeedback] = useState(null);
  const [quizChoice, setQuizChoice] = useState(null);
  const [quizConfirmed, setQuizConfirmed] = useState(false);
  const [score, setScore] = useState(0);

  const mission = MISSIONS[missionIdx];
  const currentTotal = digits.reduce((sum, d, i) => sum + d * PLACES[i].value, 0);

  const adjustDigit = (idx, delta) => {
    if (step !== 'build') return;
    sounds.click();
    setBuildFeedback(null);
    setDigits((prev) => {
      const next = [...prev];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  };

  const handleCheckVault = () => {
    if (currentTotal === mission.target) {
      sounds.correct();
      setBuildFeedback({ ok: true, text: `Exact match! Your vault holds ${formatIndian(mission.target)}!` });
      setStep('quiz');
    } else {
      sounds.wrong();
      const diff = mission.target - currentTotal;
      setBuildFeedback({
        ok: false,
        text: diff > 0
          ? `Your vault has ${formatIndian(currentTotal)}. Add ${formatIndian(diff)} more to reach ${formatIndian(mission.target)}!`
          : `Your vault has ${formatIndian(currentTotal)}. Subtract ${formatIndian(Math.abs(diff))} to reach ${formatIndian(mission.target)}!`,
      });
    }
  };

  const handleQuizPick = (opt) => {
    if (quizConfirmed) return;
    sounds.click();
    setQuizChoice(opt);
    setQuizConfirmed(true);
    if (opt === mission.checkAnswer) {
      sounds.correct();
      setScore((s) => s + 1);
    } else {
      sounds.wrong();
    }
  };

  const handleNextMission = () => {
    sounds.click();
    if (missionIdx < MISSIONS.length - 1) {
      setMissionIdx((i) => i + 1);
      setDigits([0, 0, 0, 0, 0]);
      setStep('build');
      setBuildFeedback(null);
      setQuizChoice(null);
      setQuizConfirmed(false);
    } else {
      setStep('done');
      onComplete?.(score);
    }
  };

  const expandedParts = digits
    .map((d, i) => `${formatIndian(d * PLACES[i].value)}`)
    .join(' + ');

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-0.5">
      {/* Mission Banner */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 shadow-md shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <span className="bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 text-xs sm:text-sm font-black px-3 py-0.5 rounded-full">
              Mission {missionIdx + 1} / {MISSIONS.length}
            </span>
            <span className="font-display font-black text-base sm:text-lg text-amber-300">{mission.title}</span>
          </div>
          <span className="text-sm sm:text-base font-mono font-black text-emerald-300 bg-emerald-950/80 px-3.5 py-0.5 rounded-full border border-emerald-400/40">
            Target: {formatIndian(mission.target)}
          </span>
        </div>
        <p className="text-sm sm:text-base text-slate-100 font-semibold leading-snug">{mission.story}</p>
      </div>

      {/* Interactive Image Vault: Click any container directly on the illustration */}
      <div className="relative rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-xl bg-[#0b041c] shrink-0">
        <img
          src={vaultImg}
          alt="School Fundraiser Coin Vault with 5 containers from Ten Thousands to Ones"
          className="w-full h-32 sm:h-40 object-cover object-center block"
        />

        {/* Chalkboard live readout overlay at top center */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#0b041c]/90 border border-amber-400/50 rounded-full px-4 py-1 shadow-lg flex items-center gap-2 whitespace-nowrap">
          <span className="text-xs sm:text-sm font-bold text-slate-200">Vault Total:</span>
          <span className={`font-display font-black text-base sm:text-xl ${currentTotal === mission.target ? 'text-emerald-300' : 'text-amber-300'}`}>
            {formatIndian(currentTotal)}
          </span>
        </div>

        {/* 5 Clickable Container Hotspots aligned across the counter */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 bg-gradient-to-t from-[#0b041c] via-[#0b041c]/95 to-[#0b041c]/70 border-t border-white/10">
          {PLACES.map((p, idx) => (
            <div key={p.key} className="flex flex-col items-center gap-1">
              <button
                type="button"
                onClick={() => adjustDigit(idx, 1)}
                disabled={step !== 'build'}
                title={`Tap ${p.item} (+${formatIndian(p.value)})`}
                style={{ borderColor: digits[idx] > 0 ? p.accent : 'rgba(255,255,255,0.2)' }}
                className={`w-full rounded-xl py-1.5 px-1 border-2 flex flex-col items-center transition cursor-pointer ${
                  digits[idx] > 0 ? 'bg-[#241152] shadow-md' : 'bg-white/5 hover:bg-white/10'
                } disabled:cursor-default`}
              >
                <span className="font-display font-black text-xl sm:text-2xl leading-none" style={{ color: p.accent }}>
                  {digits[idx]}
                </span>
                <span className="text-xs sm:text-sm font-black text-white mt-0.5">{p.label}</span>
                <span className="text-[11px] sm:text-xs text-slate-300 font-bold hidden sm:block">×{formatIndian(p.value)}</span>
              </button>
              <div className="flex items-center gap-1.5 w-full justify-center">
                <button
                  type="button"
                  onClick={() => adjustDigit(idx, -1)}
                  disabled={step !== 'build'}
                  aria-label={`Decrease ${p.full}`}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-sm sm:text-base font-black flex items-center justify-center cursor-pointer disabled:opacity-35"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => adjustDigit(idx, 1)}
                  disabled={step !== 'build'}
                  aria-label={`Increase ${p.full}`}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-sm sm:text-base font-black flex items-center justify-center cursor-pointer disabled:opacity-35"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Expanded Form Sentence */}
      <div className="bg-[#0b041c]/90 border border-white/15 rounded-xl px-3 py-2 text-center shrink-0">
        <span className="text-xs sm:text-sm text-slate-300 font-bold mr-2">Expanded Form:</span>
        <span className="font-mono font-bold text-sm sm:text-base text-amber-300">
          {expandedParts} = {formatIndian(currentTotal)}
        </span>
      </div>

      {/* Build Check or Step 2 Place Value Quiz */}
      {step === 'build' ? (
        <div className="flex flex-col gap-2 shrink-0 mt-auto">
          {buildFeedback && (
            <div className={`px-3.5 py-2 rounded-xl border text-sm font-bold text-center ${
              buildFeedback.ok
                ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-300'
                : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
            }`}>
              {buildFeedback.text}
            </div>
          )}
          <button
            type="button"
            onClick={handleCheckVault}
            className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-6 rounded-full w-full cursor-pointer"
          >
            Check Vault Total ({formatIndian(currentTotal)}) ✓
          </button>
        </div>
      ) : (
        <div className="bg-[#120728]/95 border border-emerald-400/40 rounded-2xl p-3 flex flex-col gap-2 shrink-0 mt-auto fade-in-up">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-black text-emerald-300">✓ Vault Built! Quick Bonus Question:</span>
            <span className="text-xs sm:text-sm text-slate-300 font-bold">Score: {score}/{MISSIONS.length}</span>
          </div>
          <p className="font-display font-bold text-sm sm:text-base text-amber-200 leading-snug">{mission.checkPrompt}</p>
          <div className="grid grid-cols-2 gap-2">
            {mission.checkOptions.map((opt) => {
              const label = typeof opt === 'number' ? formatIndian(opt) : opt;
              const isCorrect = opt === mission.checkAnswer;
              const isChosen = quizChoice === opt;
              let cls = 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-100';
              if (quizConfirmed) {
                if (isCorrect) cls = 'bg-emerald-950/90 border-emerald-400 text-emerald-200';
                else if (isChosen) cls = 'bg-rose-950/90 border-rose-400 text-rose-200';
                else cls = 'bg-white/5 border-white/10 text-slate-400 opacity-50';
              }
              return (
                <button
                  key={String(opt)}
                  type="button"
                  disabled={quizConfirmed}
                  onClick={() => handleQuizPick(opt)}
                  className={`p-2.5 rounded-xl border text-sm sm:text-base font-bold text-left transition cursor-pointer ${cls}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {quizConfirmed && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-black/35 rounded-xl px-3.5 py-2">
              <span className="text-xs sm:text-sm font-bold text-slate-100">💡 {mission.checkExplain}</span>
              <button
                type="button"
                onClick={handleNextMission}
                className="btn-gold font-display font-black text-sm sm:text-base py-2 px-5 rounded-full shrink-0 cursor-pointer"
              >
                {missionIdx < MISSIONS.length - 1 ? 'Next Mission →' : 'Complete Station A ✓'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
