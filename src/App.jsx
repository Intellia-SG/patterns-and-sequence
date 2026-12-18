// src/App.jsx
import { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import IntroScreen from './components/IntroScreen.jsx';
import TopNav from './components/TopNav.jsx';
import FloatingSymbols from './components/FloatingSymbols.jsx';

import WonderPhase from './features/wonder/WonderPhase.jsx';
import StoryPhase from './features/story/StoryPhase.jsx';
import SimulatePhase from './features/simulate/SimulatePhase.jsx';
import PlayPhase from './features/play/PlayPhase.jsx';
import ReflectPhase from './features/reflect/ReflectPhase.jsx';

import { useAudio } from './core/audio/useAudio.js';
import { resetSession } from './core/questions/questionFactory.js';
import { checkBadges, calcStars } from './core/questions/questionBank.js';
import { XP_REWARDS } from './config/worlds.config.js';

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.28 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [slideInfo, setSlideInfo] = useState(null);
  const [simCompleted, setSimCompleted] = useState([false, false, false]);
  const [worldProgress, setWorldProgress] = useState({});
  const [xp, setXp] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [bossWon, setBossWon] = useState(false);
  const [reflectDone, setReflectDone] = useState(false);
  const streakRef = useRef(0);
  const simDoneRef = useRef([false, false, false]);

  const { audioEnabled, toggleAudio, playNarration, stop } = useAudio();

  const go = useCallback(
    (targetPhase) => {
      stop();
      if (targetPhase !== 'story') setSlideInfo(null);
      setPhase(targetPhase);
    },
    [stop]
  );

  const advance = useCallback(() => {
    stop();
    const idx = PHASE_ORDER.indexOf(phase);
    if (idx < PHASE_ORDER.length - 1) {
      const nextPhase = PHASE_ORDER[idx + 1];
      if (nextPhase !== 'story') setSlideInfo(null);
      setPhase(nextPhase);
    }
  }, [phase, stop]);

  const resetAll = useCallback(
    (target = 'intro') => {
      stop();
      resetSession();
      setSlideInfo(null);
      setSimCompleted([false, false, false]);
      setWorldProgress({});
      setXp(0);
      streakRef.current = 0;
      simDoneRef.current = [false, false, false];
      setBestStreak(0);
      setTotalScore(0);
      setTotalQuestions(0);
      setBossWon(false);
      setReflectDone(false);
      setPhase(target);
    },
    [stop]
  );

  const handleCompleteStation = useCallback((idx) => {
    if (simDoneRef.current[idx]) return;
    simDoneRef.current[idx] = true;
    setSimCompleted([...simDoneRef.current]);
    setXp((x) => x + XP_REWARDS.STATION_COMPLETE);
  }, []);

  const handleUpdateProgress = useCallback(({ isCorrect, xpDelta = 0, worldId, result, bossWon: wonBoss }) => {
    if (xpDelta > 0) setXp((x) => x + xpDelta);
    if (isCorrect !== undefined) {
      setTotalQuestions((q) => q + 1);
      if (isCorrect) {
        setTotalScore((s) => s + 1);
        streakRef.current += 1;
        const nextStreak = streakRef.current;
        setBestStreak((b) => Math.max(b, nextStreak));
      } else {
        streakRef.current = 0;
      }
    }
    if (worldId !== undefined && result) {
      setWorldProgress((prev) => {
        const old = prev[worldId];
        if (!old || calcStars(result.correct, result.total) >= calcStars(old.correct, old.total)) {
          return { ...prev, [worldId]: result };
        }
        return prev;
      });
    }
    if (wonBoss) setBossWon(true);
  }, []);

  const unlockedBadgeIds = checkBadges({
    totalScore,
    totalQuestions,
    maxStreak: bestStreak,
    simulateDone: simCompleted.every(Boolean),
    worldResults: Object.values(worldProgress),
    bossWon,
    reflectDone,
  }).map((b) => b.id);

  const hasProgress = xp > 0 || simCompleted.some(Boolean) || Object.keys(worldProgress).length > 0;

  const audioProps = { playNarration, stop, audioEnabled };

  return (
    <div className="app-container">
      <FloatingSymbols />
      <TopNav
        phase={phase}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onHome={() => resetAll('intro')}
        onGoPhase={go}
        slideInfo={phase === 'story' ? slideInfo : null}
        hasProgress={hasProgress}
      />

      <main className="app-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex-1 flex flex-col min-h-0 w-full relative"
          >
            {phase === 'intro' && <IntroScreen onBegin={() => go('wonder')} />}
            {phase === 'wonder' && <WonderPhase onComplete={advance} {...audioProps} />}
            {phase === 'story' && (
              <StoryPhase
                onComplete={advance}
                onSlideChange={(current, total, letter) => setSlideInfo({ current, total, letter })}
                {...audioProps}
              />
            )}
            {phase === 'simulate' && (
              <SimulatePhase
                onComplete={advance}
                simCompleted={simCompleted}
                onCompleteStation={handleCompleteStation}
                {...audioProps}
              />
            )}
            {phase === 'play' && (
              <PlayPhase
                onComplete={advance}
                xp={xp}
                badges={unlockedBadgeIds}
                worldProgress={worldProgress}
                onUpdateProgress={handleUpdateProgress}
                {...audioProps}
              />
            )}
            {phase === 'reflect' && (
              <ReflectPhase
                onHome={() => resetAll('intro')}
                onRestart={() => resetAll('wonder')}
                onReflectDone={() => setReflectDone(true)}
                xp={xp}
                bestStreak={bestStreak}
                worldProgress={worldProgress}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
