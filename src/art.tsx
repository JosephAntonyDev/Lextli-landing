// Small original drawings for the lotería cards. They use the Brote palette
// and stay decorative: every card names its subject in text.

const palette = [
  "#a84430",
  "#f4c75c",
  "#536448",
  "#efd2c7",
  "#402e28",
  "#e9a07d",
  "#8aa07a",
  "#f4e7d9",
  "#c9774f",
];

export function WheelArt() {
  const slices = palette.map((fill, i) => {
    const a0 = ((i * 40 - 90) * Math.PI) / 180;
    const a1 = (((i + 1) * 40 - 90) * Math.PI) / 180;
    const p = (a: number) =>
      `${(60 + 46 * Math.cos(a)).toFixed(2)} ${(64 + 46 * Math.sin(a)).toFixed(2)}`;
    return (
      <path
        key={fill}
        d={`M60 64 L${p(a0)} A46 46 0 0 1 ${p(a1)} Z`}
        fill={fill}
      />
    );
  });
  return (
    <svg viewBox="0 0 120 120" className="card-art" aria-hidden="true">
      <rect width="120" height="120" rx="10" fill="#f6dcc0" />
      <circle cx="60" cy="64" r="50" fill="#402e28" />
      {slices}
      <g stroke="#402e28" strokeWidth="1.4">
        {palette.map((_, i) => {
          const a = ((i * 40 - 90) * Math.PI) / 180;
          return (
            <line
              key={i}
              x1="60"
              y1="64"
              x2={60 + 46 * Math.cos(a)}
              y2={64 + 46 * Math.sin(a)}
            />
          );
        })}
      </g>
      <circle
        cx="60"
        cy="64"
        r="11"
        fill="#fff9ee"
        stroke="#402e28"
        strokeWidth="2"
      />
      <text
        x="60"
        y="69"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontWeight="700"
        fontSize="14"
        fill="#a84430"
      >
        ?
      </text>
      <path
        d="M60 22 52 8h16Z"
        fill="#a84430"
        stroke="#402e28"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TilesArt() {
  const letters = ["C", "A", "T"];
  return (
    <svg viewBox="0 0 120 120" className="card-art" aria-hidden="true">
      <rect width="120" height="120" rx="10" fill="#dfe6d3" />
      <g
        fontFamily="Fraunces, serif"
        fontWeight="700"
        fontSize="24"
        textAnchor="middle"
      >
        {letters.map((letter, i) => (
          <g
            key={letter}
            transform={`translate(${14 + i * 32} ${44 + (i % 2) * 6}) rotate(${(i - 1) * 5} 15 15)`}
          >
            <rect
              width="30"
              height="32"
              rx="5"
              fill="#fff9ee"
              stroke="#402e28"
              strokeWidth="2"
            />
            <rect
              y="26"
              width="30"
              height="6"
              rx="3"
              fill="#f4c75c"
              opacity="0.9"
            />
            <text x="15" y="24" fill="#402e28">
              {letter}
            </text>
          </g>
        ))}
      </g>
      <path
        d="M20 96c12-8 28-9 40-4s28 4 40-4"
        fill="none"
        stroke="#536448"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 8"
      />
      <circle
        cx="98"
        cy="24"
        r="9"
        fill="none"
        stroke="#a84430"
        strokeWidth="3"
      />
      <path
        d="m104 31 7 7"
        stroke="#a84430"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EnigmaArt() {
  return (
    <svg viewBox="0 0 120 120" className="card-art" aria-hidden="true">
      <rect width="120" height="120" rx="10" fill="#2f3a2c" />
      <g fill="#fff9ee" opacity="0.85">
        <circle cx="18" cy="18" r="1.6" />
        <circle cx="100" cy="14" r="1.2" />
        <circle cx="108" cy="52" r="1.6" />
        <circle cx="12" cy="70" r="1.2" />
      </g>
      <rect
        x="30"
        y="20"
        width="60"
        height="80"
        rx="6"
        fill="#f4e7d9"
        stroke="#402e28"
        strokeWidth="2"
      />
      <path
        d="M50 50c0-7 5-12 11-12s11 4 11 10c0 8-10 9-10 17"
        fill="none"
        stroke="#a84430"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="62" cy="78" r="4" fill="#a84430" />
      <circle
        cx="86"
        cy="80"
        r="14"
        fill="#fff9ee"
        fillOpacity="0.35"
        stroke="#f4c75c"
        strokeWidth="4"
      />
      <path
        d="m96 90 12 12"
        stroke="#f4c75c"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PriceArt() {
  return (
    <svg viewBox="0 0 120 120" className="card-art" aria-hidden="true">
      <rect width="120" height="120" rx="10" fill="#f4c75c" />
      <path
        d="M38 16c-12 6-20 18-14 30"
        fill="none"
        stroke="#402e28"
        strokeWidth="2"
      />
      <path
        d="M30 44 70 30l26 26-14 40-52 0-6-26Z"
        transform="rotate(-8 60 64)"
        fill="#fff9ee"
        stroke="#402e28"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="40"
        cy="50"
        r="5"
        fill="#f4c75c"
        stroke="#402e28"
        strokeWidth="2"
      />
      <text
        x="64"
        y="82"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontWeight="700"
        fontSize="30"
        fill="#a84430"
        transform="rotate(-8 64 74)"
      >
        $0
      </text>
    </svg>
  );
}

/** A frijolito, the bean players put on a called card. */
export function Bean({ turn = 0 }: { turn?: number }) {
  return (
    <svg
      viewBox="0 0 60 44"
      className="bean"
      style={{ rotate: `${turn}deg` }}
      aria-hidden="true"
    >
      <path
        d="M8 26C4 14 14 4 28 6c8 1 11 7 18 6 8-1 12 6 9 14-4 12-19 16-31 13C16 37 11 33 8 26Z"
        fill="#5b3a2e"
        stroke="#2c1c16"
        strokeWidth="2"
      />
      <path
        d="M18 16c5-4 12-4 16-1"
        fill="none"
        stroke="#c79a7a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * An illustration of why timing matters: memory fades without review, and each
 * well-timed review makes the next fade slower. Not measured Lextli data.
 */
export function MemoryChart({
  labels,
}: {
  labels: {
    title: string;
    without: string;
    with: string;
    review: string;
    memory: string;
    time: string;
  };
}) {
  const left = 44;
  const top = 26;
  const width = 456;
  const height = 170;
  const x = (day: number) => left + (day / 30) * width;
  const y = (value: number) => top + (1 - value) * height;
  const decay = (from: number, days: number, stability: number) =>
    from * Math.exp(-days / stability);
  const fade = Array.from({ length: 61 }, (_, i) => {
    const day = i / 2;
    return `${i ? "L" : "M"}${x(day).toFixed(1)} ${y(decay(1, day, 4)).toFixed(1)}`;
  }).join(" ");
  const reviews = [0, 2, 6, 13, 24];
  const stabilities = [3, 7, 14, 28, 60];
  let path = "";
  const dots: { cx: number; cy: number }[] = [];
  reviews.forEach((start, i) => {
    const end = reviews[i + 1] ?? 30;
    for (let step = 0; step <= 12; step++) {
      const day = start + ((end - start) * step) / 12;
      const value = decay(1, day - start, stabilities[i]);
      path += `${path ? "L" : "M"}${x(day).toFixed(1)} ${y(value).toFixed(1)} `;
    }
    if (i + 1 < reviews.length) {
      dots.push({ cx: x(end), cy: y(decay(1, end - start, stabilities[i])) });
      path += `L${x(end).toFixed(1)} ${y(1).toFixed(1)} `;
    }
  });
  return (
    <figure className="memory-chart">
      <svg
        viewBox="0 0 520 254"
        role="img"
        aria-labelledby="memory-chart-title"
      >
        <title id="memory-chart-title">{labels.title}</title>
        <line x1={left} y1={top} x2={left} y2={top + height} className="axis" />
        <line
          x1={left}
          y1={top + height}
          x2={left + width}
          y2={top + height}
          className="axis"
        />
        <text x={left - 10} y={top + 4} textAnchor="end" className="axis-label">
          100%
        </text>
        <text
          className="axis-label"
          transform={`translate(${left - 16} ${top + height / 2 + 20}) rotate(-90)`}
        >
          {labels.memory}
        </text>
        <text
          x={left + width}
          y={top + height + 24}
          textAnchor="end"
          className="axis-label"
        >
          {labels.time} →
        </text>
        <path d={fade} className="fade-line" />
        <path d={path} className="review-line" />
        {dots.map((dot) => (
          <circle
            key={dot.cx}
            cx={dot.cx}
            cy={dot.cy}
            r="5"
            className="review-dot"
          />
        ))}
        <text x={x(12.5)} y={y(0.17)} className="line-label muted-label">
          {labels.without}
        </text>
        <text x={x(16)} y={y(0.97) - 8} className="line-label strong-label">
          {labels.with}
        </text>
        <circle
          cx={left + 8}
          cy={top + height + 40}
          r="5"
          className="review-dot"
        />
        <text x={left + 20} y={top + height + 45} className="axis-label">
          {labels.review}
        </text>
      </svg>
    </figure>
  );
}
