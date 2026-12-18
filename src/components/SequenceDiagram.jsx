// src/components/SequenceDiagram.jsx
// Cleanly spaced SVG diagram: First Term + Common Diff. = Next Term

function fitSize(str) {
  const len = String(str).length;
  if (len <= 3) return '1.35rem';
  if (len <= 5) return '1.12rem';
  if (len <= 7) return '0.96rem';
  return '0.82rem';
}

export default function SequenceDiagram({
  first,
  difference,
  next,
  missing = 'none',
  animated = false,
  format = (v) => v,
}) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => (isMissing(slot) ? '?' : format(val));
  const fillFor = (slot) => (isMissing(slot) ? '#FEF08A' : slot === 'next' ? '#38BDF8' : '#FB923C');
  const strokeFor = (slot) => (isMissing(slot) ? '#EAB308' : slot === 'next' ? '#0284C7' : '#C2410C');
  const dashFor = (slot) => (isMissing(slot) ? '6 4' : 'none');

  return (
    <svg
      viewBox="0 0 340 280"
      className={`sequence-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Sequence diagram: ${first} plus ${difference} equals ${next}`}
    >
      {/* Top label outside circle */}
      <text x="170" y="18" textAnchor="middle" className="diagram-label">
        Next Term
      </text>

      {/* Branch lines behind circles */}
      <line x1="170" y1="118" x2="88" y2="174" stroke="#9B8AC4" strokeWidth="3" strokeLinecap="round" />
      <line x1="170" y1="118" x2="252" y2="174" stroke="#9B8AC4" strokeWidth="3" strokeLinecap="round" />

      {/* Next Term — top circle */}
      <circle
        cx="170"
        cy="74"
        r="46"
        fill={fillFor('next')}
        stroke={strokeFor('next')}
        strokeWidth="3"
        strokeDasharray={dashFor('next')}
      />
      <text
        x="170"
        y="81"
        textAnchor="middle"
        className="diagram-num"
        style={{ fontSize: fitSize(display(next, 'next')) }}
      >
        {display(next, 'next')}
      </text>

      {/* Plus badge between bottom circles */}
      <circle cx="170" cy="212" r="14" fill="#1e0e45" stroke="#c084fc" strokeWidth="2" />
      <text x="170" y="218" textAnchor="middle" fill="#fde047" fontWeight="900" fontSize="16">
        +
      </text>

      {/* First Term — bottom-left */}
      <circle
        cx="88"
        cy="212"
        r="42"
        fill={fillFor('first')}
        stroke={strokeFor('first')}
        strokeWidth="3"
        strokeDasharray={dashFor('first')}
      />
      <text
        x="88"
        y="219"
        textAnchor="middle"
        className="diagram-num"
        style={{ fontSize: fitSize(display(first, 'first')) }}
      >
        {display(first, 'first')}
      </text>
      <text x="88" y="272" textAnchor="middle" className="diagram-label">
        First Term
      </text>

      {/* Common Difference — bottom-right */}
      <circle
        cx="252"
        cy="212"
        r="42"
        fill={fillFor('difference')}
        stroke={strokeFor('difference')}
        strokeWidth="3"
        strokeDasharray={dashFor('difference')}
      />
      <text
        x="252"
        y="219"
        textAnchor="middle"
        className="diagram-num"
        style={{ fontSize: fitSize(display(difference, 'difference')) }}
      >
        {display(difference, 'difference')}
      </text>
      <text x="252" y="272" textAnchor="middle" className="diagram-label">
        Common Diff.
      </text>
    </svg>
  );
}
