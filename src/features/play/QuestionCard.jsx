// src/features/play/QuestionCard.jsx
import HintBubble from '../../components/HintBubble.jsx';
import SequenceDiagram from '../../components/SequenceDiagram.jsx';
import PlaceValueBlocks from '../../components/PlaceValueBlocks.jsx';
import SequenceTrack from '../../components/SequenceTrack.jsx';
import { formatIndian } from '../../core/questions/questionBank.js';

function PatternMatchOption({ termsStr, index, onClick, cls, disabled }) {
  const terms = termsStr.split('_').map(Number);
  return (
    <button
      type="button"
      disabled={disabled}
      className={`array-match-btn${cls ? ' ' + cls : ''}`}
      onClick={onClick}
    >
      <SequenceTrack terms={terms} format={formatIndian} compact />
      <span className="array-match-label">Pattern {String.fromCharCode(65 + index)}</span>
    </button>
  );
}

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const {
    type,
    questionText,
    visual,
    options,
    correctAnswer,
    explanation,
    first,
    difference,
    next,
    digits,
    highlightIndex,
    terms,
    blankIndex,
    missingSlot,
  } = question;

  const topicLabel = type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      <p className="question-text">{questionText}</p>

      {visual === 'groups' && (
        <div className="question-visual">
          <SequenceDiagram
            first={first}
            difference={difference}
            next={next}
            missing={missingSlot || 'none'}
            format={formatIndian}
            animated
          />
        </div>
      )}
      {visual === 'picture' && (
        <div className="question-visual">
          <PlaceValueBlocks digits={digits} highlightIndex={highlightIndex} revealTarget />
        </div>
      )}
      {visual === 'sequence' && (
        <div className="question-visual">
          <SequenceTrack terms={terms} blankIndex={blankIndex} format={formatIndian} />
        </div>
      )}

      {showHint && !confirmed && <HintBubble>{question.hint1}</HintBubble>}

      {type === 'pattern_match' ? (
        <div className="array-match-options">
          {options.map((opt, idx) => {
            let cls = '';
            if (confirmed) {
              if (opt === correctAnswer) cls = 'correct';
              else if (opt === selected) cls = 'wrong';
              else cls = 'disabled';
            } else if (selected === opt) cls = 'selected';
            return (
              <PatternMatchOption
                key={opt}
                termsStr={opt}
                index={idx}
                cls={cls}
                disabled={confirmed}
                onClick={() => !confirmed && onSelect(opt)}
              />
            );
          })}
        </div>
      ) : (
        <div className="options-grid">
          {options.map((opt) => {
            let cls = 'option-btn';
            if (confirmed) {
              if (opt === correctAnswer) cls += ' correct';
              else if (opt === selected) cls += ' wrong';
              else cls += ' disabled';
            } else if (selected === opt) {
              cls += ' selected';
            }
            const label = typeof opt === 'number' ? formatIndian(opt) : opt;
            return (
              <button
                key={String(opt)}
                type="button"
                className={cls}
                onClick={() => onSelect(opt)}
                disabled={confirmed}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {confirmed && explanation && (
        <div
          style={{
            marginTop: 12,
            padding: '10px 14px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.9rem',
            color: 'rgba(255,255,255,0.88)',
          }}
        >
          💡 {explanation}
        </div>
      )}

      <div className="mascot-container" style={{ marginTop: 12 }}>
        <span className="mascot" aria-hidden="true">🐣</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? 'Brilliant! You got it! 🎉'
              : "Keep trying! You'll get it! 💪"
            : 'Take it step by step…'}
        </div>
      </div>
    </div>
  );
}
