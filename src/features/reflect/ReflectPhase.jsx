// src/features/reflect/ReflectPhase.jsx
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressRing from '../../components/ProgressRing.jsx';
import Button from '../../components/Button.jsx';
import { getReflectQuestions } from '../../core/questions/questionFactory.js';
import { formatIndian, calcStars } from '../../core/questions/questionBank.js';
import { WORLDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';

const TAKEAWAYS = [
  { icon: '🏠', text: 'Place value tells us what every digit is worth — Ten Thousands, Thousands, Hundreds, Tens, Ones.' },
  { icon: '🔁', text: 'A number pattern follows a constant rule: First Term + Common Difference = Next Term.' },
  { icon: '⚖️', text: 'Compare numbers starting from the highest place value on the left.' },
  { icon: '🎯', text: 'Rounding to the nearest 10, 100, 1,000, or 10,000 helps us estimate quickly — all the way to 1,00,000!' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: "I'm great with big numbers and patterns!" },
  { emoji: '👍', text: 'I can find most number patterns!' },
  { emoji: '📚', text: "I'm still learning" },
];

function formatOption(opt) {
  if (typeof opt === 'number') return formatIndian(opt);
  if (typeof opt === 'string' && /^-?\d+(_-?\d+)+$/.test(opt)) {
    return opt.split('_').map(Number).map(formatIndian).join(', ');
  }
  return opt;
}

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 350);
  };
  return (
    <div>
      <p className="font-display font-bold text-base sm:text-lg text-white mb-4 leading-snug">
        {question.questionText}
      </p>
      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn';
          if (answered || sel !== null) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          }
          return (
            <button
              key={String(opt)}
              type="button"
              className={cls}
              onClick={() => pick(opt)}
              style={{ textAlign: 'center' }}
            >
              {formatOption(opt)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({
  onHome,
  onRestart,
  onReflectDone,
  xp = 0,
  bestStreak = 0,
  worldProgress = {},
}) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);
  const questions = useMemo(() => getReflectQuestions(5), []);
  const total = questions.length;

  const totalStars = WORLDS.reduce((sum, w) => {
    const prog = worldProgress[w.id];
    return prog ? sum + calcStars(prog.correct ?? 0, prog.total ?? 1) : sum;
  }, 0);

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (qIndex + 1 >= total) {
      setTimeout(() => setScreen('confidence'), 350);
      return;
    }
    setTimeout(() => setQIndex((i) => i + 1), 500);
  };

  const handleConfidence = (i) => {
    setConfidence(i);
    sounds.badge();
    onReflectDone?.();
    setTimeout(() => setScreen('results'), 450);
  };

  const correctCount = answers.filter(Boolean).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect w-24 h-1.5 bg-indigo-400 rounded-full mb-2 shadow-[0_0_18px_rgba(129,140,248,0.85)] shrink-0" />

        {screen === 'quiz' && questions[qIndex] && (
          <div className="w-full max-w-xl my-auto flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-black text-lg sm:text-xl text-white">📝 Final Recap Quiz</h2>
              <span className="text-xs font-display font-bold text-amber-300 bg-amber-400/15 px-3 py-0.5 rounded-full border border-amber-400/40">
                Question {qIndex + 1} / {total}
              </span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${(qIndex / total) * 100}%` }} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={qIndex}
                className="bg-[#1e1044]/95 border border-purple-400/35 rounded-2xl p-4 sm:p-5"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
              >
                <ReflectQuestion
                  question={questions[qIndex]}
                  onAnswer={handleAnswer}
                  answered={answers.length > qIndex}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {screen === 'confidence' && (
          <div className="w-full max-w-lg my-auto bg-[#1e1044]/95 border border-purple-400/35 rounded-2xl p-5 text-center">
            <h2 className="font-display font-black text-xl text-amber-300 mb-2">💭 How do you feel?</h2>
            <p className="text-sm font-bold text-slate-200 mb-4">
              How confident do you feel about whole numbers, place value, and number patterns?
            </p>
            <div className="flex flex-col gap-2.5">
              {CONFIDENCE_OPTIONS.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleConfidence(i)}
                  className={`option-btn flex items-center gap-3 justify-start text-left px-4 ${
                    confidence === i ? 'selected' : ''
                  }`}
                >
                  <span className="text-2xl">{opt.emoji}</span>
                  <span className="text-sm sm:text-base">{opt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === 'results' && (
          <div className="w-full flex flex-col items-center gap-3.5">
            <h2 className="font-display font-black text-xl sm:text-2xl text-white flex items-center gap-2">
              <span>🏆</span>
              <span>NumberQuest Scorecard &amp; Takeaways</span>
            </h2>

            {/* Score Row */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 w-full items-center">
              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center">
                <ProgressRing value={pct} displayValue={`${correctCount}/${total}`} label="Recap" size={96} strokeWidth={8} />
                <div className="star-rating text-base mt-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
                  ))}
                </div>
              </div>
              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-2xl">✨</span>
                <span className="font-display font-black text-2xl text-amber-300">{xp}</span>
                <span className="text-xs font-bold text-slate-300">Session XP</span>
              </div>
              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-2xl">⭐</span>
                <span className="font-display font-black text-2xl text-amber-300">{totalStars} / 30</span>
                <span className="text-xs font-bold text-slate-300">World Stars</span>
              </div>
              <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3 flex flex-col items-center justify-center">
                <span className="text-2xl">🔥</span>
                <span className="font-display font-black text-2xl text-amber-300">{bestStreak}</span>
                <span className="text-xs font-bold text-slate-300">Best Streak</span>
              </div>
            </div>

            {/* World Results Strip */}
            <div className="w-full grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {WORLDS.map((w, idx) => {
                const prog = worldProgress[w.id];
                const wStars = prog ? calcStars(prog.correct ?? 0, prog.total ?? 1) : 0;
                return (
                  <div
                    key={w.id}
                    className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1.5 flex flex-col items-center text-center"
                  >
                    <span className="text-[10px] font-black text-slate-300">W{idx + 1}</span>
                    <span className="text-xs font-black text-amber-300">{prog ? `${wStars}★` : '—'}</span>
                  </div>
                );
              })}
            </div>

            {/* Key Takeaways */}
            <div className="w-full bg-[#1e1044]/95 border border-purple-400/35 rounded-2xl p-3.5 text-left">
              <h3 className="font-display font-black text-sm sm:text-base text-amber-300 mb-2">📌 Key Takeaways</h3>
              <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-200 font-semibold">
                {TAKEAWAYS.map((t, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0">{t.icon}</span>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 justify-center pt-1">
              <Button variant="outline" size="sm" onClick={onRestart}>🔄 Play Again</Button>
              <Button variant="primary" size="sm" onClick={onHome}>🏠 Home</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
