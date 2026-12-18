// src/features/simulate/SimulatePhase.jsx
import { useState, useEffect } from 'react';
import FundraiserVaultSim from './simulations/FundraiserVaultSim.jsx';
import PatternRouteSim from './simulations/PatternRouteSim.jsx';
import CarnivalPlannerSim from './simulations/CarnivalPlannerSim.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import { sounds } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '🏦',
    name: 'Station A: Fundraiser Coin Vault',
    sub: 'Aligned with Story A · Place Value up to 1,00,000',
    Comp: FundraiserVaultSim,
  },
  {
    id: 1,
    letter: 'B',
    icon: '🚌',
    name: 'Station B: Pattern Route Tracker',
    sub: 'Aligned with Story B · Rules & Missing Terms',
    Comp: PatternRouteSim,
  },
  {
    id: 2,
    letter: 'C',
    icon: '🎡',
    name: 'Station C: Carnival Ticket Planner',
    sub: 'Aligned with Story C · Compare, Round & 1,00,000',
    Comp: CarnivalPlannerSim,
  },
];

export default function SimulatePhase({
  onComplete,
  playNarration,
  stop,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    const segs = simulationStationNarration(stationIdx);
    if (segs.length) playNarration?.(segs);
    return () => stop?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stationIdx]);

  const handleSelectStation = (i) => {
    sounds.click();
    stop?.();
    setStationIdx(i);
  };

  const handleStationFinished = (score = 3) => {
    sounds.badge();
    onCompleteStation?.(stationIdx, score);
    const nextUnfinished = STATIONS.find((s) => s.id !== stationIdx && !simCompleted[s.id]);
    if (nextUnfinished) {
      setStationIdx(nextUnfinished.id);
    }
  };

  const allDone = simCompleted.slice(0, 3).every(Boolean);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      {/* Main Simulation Stations Card — Reference Zip 2-Column Layout */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-16px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="w-20 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_16px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Card Header Title */}
        <h2 className="font-display font-black text-lg sm:text-2xl md:text-3xl text-white flex items-center gap-2 mb-2 shrink-0 text-center">
          <span className="text-2xl sm:text-3xl">🧪</span>
          <span>Number Simulation Lab — 3 Stations (A, B, C)</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: 3 Station Tabs + Play CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-y-auto md:overflow-hidden">
            <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5 sm:gap-2.5">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];
                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                        : isDone
                        ? 'border-emerald-400/40 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-xs sm:text-sm md:text-base leading-snug">
                          {st.name}
                        </p>
                        <p className="text-xs font-bold text-slate-300 mt-0.5 leading-snug hidden md:block">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-base sm:text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left CTA */}
            <div className="flex flex-col gap-1.5 mt-auto pt-1">
              <button
                onClick={() => {
                  sounds.click();
                  stop?.();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-3 px-5 shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase! 🎮</span>
                <span>→</span>
              </button>
              <span className="text-xs text-emerald-300 font-extrabold text-center leading-snug hidden sm:block">
                {allDone
                  ? '✓ All 3 Stations (A, B, C) Mastered!'
                  : 'Complete Stations A, B & C or jump into Play Worlds'}
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            {/* Station Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2 shrink-0 gap-2">
              <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2 truncate">
                <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                <span className="truncate">{currentStation.name}</span>
              </h3>
              <span className="font-display font-black text-xs sm:text-sm text-slate-200 bg-white/10 px-3 py-0.5 rounded-full border border-white/15 shrink-0">
                Station {currentStation.letter} • {stationIdx + 1} of 3
              </span>
            </div>

            {/* Station Content */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <CurrentComp key={stationIdx} onComplete={handleStationFinished} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
