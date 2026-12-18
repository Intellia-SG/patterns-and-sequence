// src/features/play/TimedChallenge.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

const TIME_LIMIT = 60;

export default function TimedChallenge({ questions, worldAccent, onComplete, onAnswerResult }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [finished, setFinished] = useState(false);
  const [popups, setPopups] = useState([]);

  const timerRef = useRef(null);
  const advanceRef = useRef(null);
  const completedRef = useRef(false);
  const latestRef = useRef({ xp: 0, correct: 0 });

  useEffect(() => {
    latestRef.current = { xp, correct };
  }, [xp, correct]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(advanceRef.current);
    };
  }, []);

  useEffect(() => {
    if (finished && !completedRef.current) {
      completedRef.current = true;
      clearInterval(timerRef.current);
      clearTimeout(advanceRef.current);
      onComplete?.({
        xp: latestRef.current.xp,
        correct: latestRef.current.correct,
        total: questions.length,
        timed: true,
      });
    }
  }, [finished, onComplete, questions.length]);

  const question = questions[index];
  const timerColor = timeLeft <= 10 ? 'var(--red)' : timeLeft <= 20 ? 'var(--gold)' : 'var(--green)';
  const timerPct = (timeLeft / TIME_LIMIT) * 100;

  const handleConfirm = () => {
    if (!selected || confirmed || finished || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT + 5;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerResult?.({ isCorrect: true, xpDelta: gained });
      setPopups((p) => [...p, { id: Date.now(), amount: gained }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
    } else {
      sounds.wrong();
      onAnswerResult?.({ isCorrect: false, xpDelta: 0 });
    }

    advanceRef.current = setTimeout(() => {
      if (index + 1 >= questions.length) {
        setFinished(true);
      } else {
        setIndex((i) => i + 1);
        setSelected(null);
        setConfirmed(false);
      }
    }, 1100);
  };

  if (!question) return null;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minHeight: 0 }}>
      <div className="hud" style={{ flexShrink: 0 }}>
        <div className="hud-item" style={{ color: timerColor, fontWeight: 800 }}>
          ⏱️ {timeLeft}s
        </div>
        <div className="hud-item">⭐ {xp} XP</div>
        <div className="hud-item">📝 {index + 1} / {questions.length}</div>
      </div>

      <div className="progress-bar-track" style={{ flexShrink: 0 }}>
        <div
          className="progress-bar-fill"
          style={{
            width: `${timerPct}%`,
            background: `linear-gradient(90deg, ${timerColor}, ${timerColor}aa)`,
            transition: 'width 1s linear',
          }}
        />
      </div>

      <div className="play-question-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint={false}
              worldAccent={worldAccent}
            />
          </motion.div>
        </AnimatePresence>

        {!confirmed && (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <Button variant="primary" onClick={handleConfirm} disabled={!selected || finished}>
              Answer! ⚡
            </Button>
          </div>
        )}
      </div>

      <XPPopup popups={popups} />
    </div>
  );
}
