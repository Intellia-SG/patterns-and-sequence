// src/components/FloatingSymbols.jsx
const FLOAT_ITEMS = [
  '+100', '+500', '+2,000', '10,000', '45,236', '1,00,000',
  '<', '>', '=', '🔢', '📊', '➕', '➖', '🔁', '🎯', '⭐',
];

export default function FloatingSymbols({ count = 16 }) {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {Array.from({ length: count }, (_, idx) => {
        const symbol = FLOAT_ITEMS[idx % FLOAT_ITEMS.length];
        const left = ((idx * 37 + 13) % 94) + 3;
        const delay = (idx * 2.7) % 18;
        const duration = 17 + ((idx * 3) % 9);
        return (
          <span
            key={idx}
            className="floating-number"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            {symbol}
          </span>
        );
      })}
    </div>
  );
}
