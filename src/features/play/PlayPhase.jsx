// src/features/play/PlayPhase.jsx
import { useState, useCallback } from 'react';
import GuidedPractice from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge from './TimedChallenge.jsx';
import BossBattle from './BossBattle.jsx';
import Button from '../../components/Button.jsx';
import { WORLDS, PLAY_MODES, BADGES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { sounds } from '../../utils/audio.js';

function StarRow({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.05rem', margin: 0 }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

function BadgesModal({ unlockedBadges = [], onClose }) {
  const unlockedSet = new Set(unlockedBadges);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md fade-in-up">
      <div className="w-full max-w-2xl bg-[#160b38]/95 border-2 border-purple-400/50 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎖️</span>
            <div>
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">NumberQuest Badges</h2>
              <p className="text-xs text-slate-300 font-bold">
                {unlockedSet.size} of {BADGES.length} Badges Unlocked
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto flex-1 p-1">
          {BADGES.map((b) => {
            const isUnlocked = unlockedSet.has(b.id);
            return (
              <div
                key={b.id}
                className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                  isUnlocked
                    ? 'border-amber-400/60 bg-[#25154c]/90 text-white shadow-md'
                    : 'border-white/10 bg-[#100726]/50 text-slate-400 opacity-60'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                    isUnlocked ? 'bg-amber-400/20 border border-amber-400/40' : 'bg-white/5 border border-white/10'
                  }`}
                >
                  {isUnlocked ? b.icon : '🔒'}
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h4 className="font-display font-extrabold text-xs sm:text-sm leading-tight truncate">{b.name}</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function PlayPhase({
  onComplete,
  playNarration,
  xp = 0,
  badges = [],
  worldProgress = {},
  onUpdateProgress,
}) {
  const [screen, setScreen] = useState('worlds'); // 'worlds' | 'playing' | 'worldComplete'
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [selectedMode, setSelectedMode] = useState(PLAY_MODES[0]);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const totalStars = WORLDS.reduce((sum, w) => {
    const prog = worldProgress[w.id];
    if (!prog) return sum;
    return sum + calcStars(prog.correct ?? 0, prog.total ?? 1);
  }, 0);

  const startWorld = (world, mode = selectedMode) => {
    sounds.click();
    setSelectedWorld(world);
    setSelectedMode(mode);
    setQuestions(generateModeQuestions(world.id, mode.questionCount, { excludeHard: mode.id === 'guided' }));
    setScreen('playing');
  };

  const handleGameComplete = useCallback(
    (result) => {
      setLastResult(result);
      onUpdateProgress?.({
        worldId: selectedWorld.id,
        result,
        bossWon: Boolean(result.boss && !result.lost),
      });
      setScreen('worldComplete');
    },
    [selectedWorld, onUpdateProgress]
  );

  const handleAnswerResult = useCallback(
    ({ isCorrect, xpDelta }) => {
      onUpdateProgress?.({ isCorrect, xpDelta });
    },
    [onUpdateProgress]
  );

  const renderGame = () => {
    const props = {
      questions,
      worldAccent: selectedWorld?.accent,
      onComplete: handleGameComplete,
      onAnswerResult: handleAnswerResult,
      playNarration,
    };
    switch (selectedMode?.id) {
      case 'guided':      return <GuidedPractice {...props} />;
      case 'independent': return <IndependentPractice {...props} />;
      case 'timed':       return <TimedChallenge {...props} />;
      case 'boss':        return <BossBattle {...props} world={selectedWorld} />;
      default:            return null;
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-16px)] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-3 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        {/* Phase Band */}
        <div className="phase-band phase-band--play w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_18px_rgba(52,211,153,0.85)] shrink-0" />

        {/* VIEW 1: WORLDS + MODES */}
        {screen === 'worlds' && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display font-black text-emerald-200 text-lg sm:text-2xl leading-tight">
                    Play Worlds — 100 Grade 4 Challenges
                  </h2>
                  <span className="text-xs font-extrabold text-emerald-300">
                    Pick a play mode below, then choose any of the 10 Worlds!
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowBadgesModal(true)}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition"
                >
                  <span className="text-sm">🎖️</span>
                  <span className="font-display font-black text-white text-xs">{badges.length} Badges</span>
                </button>
                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400 text-sm">⭐</span>
                  <span className="font-display font-black text-white text-xs">{totalStars} / 30</span>
                </div>
                <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 hidden sm:flex items-center gap-1 shadow-md">
                  <span className="text-sm">✨</span>
                  <span className="font-display font-black text-amber-300 text-xs">{xp} XP</span>
                </div>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="w-full max-w-3xl bg-[#120726]/85 border border-white/10 rounded-2xl p-1.5 mb-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
              {PLAY_MODES.map((m) => {
                const isActive = selectedMode.id === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => { sounds.click(); setSelectedMode(m); }}
                    className={`py-1.5 px-2 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                    title={m.desc}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 10 Worlds Grid */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto p-1">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 w-full">
                {WORLDS.map((w, idx) => {
                  const prog = worldProgress[w.id];
                  const stars = prog ? calcStars(prog.correct ?? 0, prog.total ?? 1) : 0;
                  return (
                    <button
                      key={w.id}
                      onClick={() => startWorld(w, selectedMode)}
                      style={{ borderColor: `${w.accent}80` }}
                      className="p-2.5 sm:p-3 rounded-2xl border-2 bg-[#14082c]/95 hover:scale-[1.03] cursor-pointer shadow-xl flex flex-col items-center justify-between text-center transition-all min-h-[120px] sm:min-h-[135px]"
                    >
                      <div className="w-full flex items-center justify-between text-[10px] font-bold text-slate-300">
                        <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{idx + 1}</span>
                        <span style={{ color: w.accent }} className="font-extrabold">
                          {prog ? `${stars}★` : 'OPEN'}
                        </span>
                      </div>
                      <span className="text-3xl my-1">{w.emoji}</span>
                      <div className="w-full">
                        <span className="font-display font-extrabold text-white text-xs sm:text-sm block truncate">
                          {w.name}
                        </span>
                        <span className="text-[10px] text-slate-300 block line-clamp-1 mt-0.5">
                          {w.description}
                        </span>
                      </div>
                      <div className="mt-1">
                        {prog ? <StarRow stars={stars} /> : <span className="text-emerald-400 text-[11px] font-bold">Play →</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE GAME */}
        {screen === 'playing' && selectedWorld && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden play-active">
            <div className="w-full max-w-3xl flex items-center justify-between border-b border-white/10 pb-2 mb-2 shrink-0 gap-2">
              <button
                onClick={() => setScreen('worlds')}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer"
              >
                ← Worlds
              </button>
              <div className="flex items-center gap-1.5 font-display font-black text-xs sm:text-sm">
                <span style={{ color: selectedWorld.accent }}>{selectedWorld.emoji} {selectedWorld.name}</span>
                <span className="text-white/30">·</span>
                <span className="text-slate-200">{selectedMode.icon} {selectedMode.name}</span>
              </div>
              <button
                onClick={onComplete}
                className="text-xs font-bold text-amber-300 hover:text-amber-200 underline cursor-pointer"
              >
                Reflect →
              </button>
            </div>

            {renderGame()}
          </div>
        )}

        {/* VIEW 3: WORLD COMPLETE */}
        {screen === 'worldComplete' && lastResult && selectedWorld && (
          <div className="flex-1 flex items-center justify-center w-full p-2">
            <div className="glass-card max-w-md w-full p-6 text-center bg-[#14082c]/95 border-2 border-amber-400/50 rounded-3xl fade-in-up">
              <div className="text-5xl mb-2">{selectedWorld.emoji}</div>
              <h2 className="font-display font-black text-2xl text-amber-300 mb-1">
                {lastResult.lost ? `${selectedWorld.name} Attempt` : `${selectedWorld.name} Complete!`}
              </h2>
              <StarRow stars={calcStars(lastResult.correct, lastResult.total)} />
              <p className="text-sm sm:text-base font-bold text-slate-200 my-2">
                {lastResult.correct} / {lastResult.total} correct · +{lastResult.xp} XP
              </p>
              {lastResult.boss && !lastResult.lost && (
                <p className="text-amber-300 font-display font-black text-sm mb-2">
                  👑 {selectedWorld.boss.name} Defeated! +{XP_REWARDS.BOSS_WIN} Bonus XP
                </p>
              )}
              <div className="flex gap-2.5 justify-center flex-wrap mt-4">
                <Button variant="outline" size="sm" onClick={() => startWorld(selectedWorld, selectedMode)}>
                  🔄 Play Again
                </Button>
                <Button variant="outline" size="sm" onClick={() => setScreen('worlds')}>
                  🌍 All Worlds
                </Button>
                <Button variant="primary" size="sm" onClick={onComplete}>
                  📝 Reflect
                </Button>
              </div>
            </div>
          </div>
        )}

        {showBadgesModal && (
          <BadgesModal unlockedBadges={badges} onClose={() => setShowBadgesModal(false)} />
        )}
      </div>
    </div>
  );
}
