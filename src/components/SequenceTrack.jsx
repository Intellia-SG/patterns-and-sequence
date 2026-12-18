// src/components/SequenceTrack.jsx
// New visual: renders a horizontal strip of numbers connected by arrows,
// used for sequence/pattern questions. One term can be hidden as '?'.
import { Fragment } from 'react';

export default function SequenceTrack({ terms, blankIndex = -1, format = (v) => v, compact = false }) {
  const label = terms.map((t, i) => (i === blankIndex ? '?' : t)).join(', ');
  return (
    <div className={`sequence-track${compact ? ' compact' : ''}`} role="img"
      aria-label={`Number sequence: ${label}`}>
      {terms.map((t, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="sequence-arrow">→</span>}
          <span className={`sequence-chip${i === blankIndex ? ' blank' : ''}`}>
            {i === blankIndex ? '?' : format(t)}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
