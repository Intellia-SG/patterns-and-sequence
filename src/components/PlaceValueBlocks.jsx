// src/components/PlaceValueBlocks.jsx
const PLACE_LABELS = [['Ten', 'Thousands'], ['Thousands'], ['Hundreds'], ['Tens'], ['Ones']];

export default function PlaceValueBlocks({ digits, highlightIndex = -1, revealTarget = false, compact = false }) {
  return (
    <div
      className={`pv-blocks${compact ? ' compact' : ''}`}
      role="img"
      aria-label={`Place value blocks for the digits ${digits.join(', ')}`}
    >
      {digits.map((d, i) => {
        const isTarget = i === highlightIndex;
        return (
          <div key={i} className={`pv-block${isTarget ? ' missing' : ''}`}>
            <div className="pv-block-value">{isTarget && !revealTarget ? '?' : d}</div>
            <div className="pv-block-label">
              {PLACE_LABELS[i].map((line, li) => <span key={li}>{line}</span>)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
