/**
 * Home page artwork: a staircase railing that assembles itself.
 * Movement is in globals.css (".rail-*") and is off for visitors who ask
 * their device for reduced motion; they see the finished railing.
 */
const FLOOR = 560;
const RUN = 96;
const RISE = 56;
const POST_X = 215;
const slope = RISE / RUN;
const angle = (-Math.atan(slope) * 180) / Math.PI;

const railY = (x: number) => 314 - (x - 298) * slope;
const steps = [1, 2, 3, 4, 5, 6].map((n) => ({
  n,
  left: 250 + RUN * (n - 1),
  x: 298 + RUN * (n - 1),
  top: FLOOR - RISE * n,
}));

/** Glass between two uprights, parallel to the handrail. */
const glass = [
  [POST_X + 20, steps[0].x - 10],
  ...steps.map(({ x }) => [x + 10, x + RUN - 10]),
].map(([a, b]) => {
  const p = (x: number, drop: number) =>
    `${x},${(railY(x) + drop).toFixed(1)}`;
  return [p(a, 28), p(b, 28), p(b, 150), p(a, 150)].join(" ");
});

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function RailingAnimation({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 640"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Stainless steel and glass staircase railing with a master pillar"
      className={className}
    >
      <defs>
        <linearGradient id="rail-steel">
          <stop offset="0" stopColor="#5d7077" />
          <stop offset=".2" stopColor="#f6fafa" />
          <stop offset=".42" stopColor="#a9babd" />
          <stop offset=".68" stopColor="#3c4e55" />
          <stop offset=".88" stopColor="#cbd8d9" />
          <stop offset="1" stopColor="#6b7e84" />
        </linearGradient>
        <linearGradient id="rail-tube" x2="0" y2="1">
          <stop offset="0" stopColor="#93a5a9" />
          <stop offset=".22" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#a3b5b8" />
          <stop offset=".78" stopColor="#3a4b52" />
          <stop offset="1" stopColor="#8b9da1" />
        </linearGradient>
        <linearGradient id="rail-gold">
          <stop offset="0" stopColor="#7d5517" />
          <stop offset=".22" stopColor="#ffe7ae" />
          <stop offset=".5" stopColor="#d9a13c" />
          <stop offset=".74" stopColor="#7a5214" />
          <stop offset="1" stopColor="#d9a13c" />
        </linearGradient>
        <radialGradient id="rail-ball" cx=".36" cy=".3" r=".75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".28" stopColor="#d3dfe0" />
          <stop offset=".62" stopColor="#6c8087" />
          <stop offset=".82" stopColor="#2c3d44" />
          <stop offset="1" stopColor="#9fb1b5" />
        </radialGradient>
        <linearGradient id="rail-glass" x2="1" y2="1">
          <stop offset="0" stopColor="#d6f1ee" stopOpacity=".34" />
          <stop offset=".5" stopColor="#8fcac5" stopOpacity=".12" />
          <stop offset="1" stopColor="#c4e8e5" stopOpacity=".24" />
        </linearGradient>
        <linearGradient id="rail-shine">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="rail-room" gradientUnits="userSpaceOnUse" cx="450" cy="300" r="300">
          <stop offset="0" stopColor="#38565f" />
          <stop offset="1" stopColor="#38565f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rail-floor" gradientUnits="userSpaceOnUse" x1="60" x2="250">
          <stop offset="0" stopColor="#6d848c" stopOpacity="0" />
          <stop offset="1" stopColor="#6d848c" />
        </linearGradient>
        <clipPath id="rail-tube-clip">
          <rect y="-8" width="800" height="16" rx="8" />
        </clipPath>
      </defs>

      <rect width="800" height="640" fill="url(#rail-room)" />
      <rect y={FLOOR} width="800" height="80" fill="#16232a" />
      <rect y={FLOOR} width="250" height="1.5" fill="url(#rail-floor)" />

      {steps.map(({ n, left, top }) => (
        <g key={n} className="rail-step" style={delay(n * 0.09)}>
          <rect x={left} y={top} width={800 - left} height={640} fill="#16232a" />
          <rect x={left} y={top} width={1.5} height={RISE} fill="#31454d" />
          <rect x={left - 7} y={top} width={RUN + 14} height={9} fill="#c9d6d6" />
          <rect x={left - 7} y={top + 9} width={RUN + 7} height={6} fill="#0c1519" />
        </g>
      ))}

      {glass.map((points, i) => (
        <polygon
          key={points}
          points={points}
          fill="url(#rail-glass)"
          stroke="#cdeeea"
          strokeOpacity=".55"
          strokeWidth="1.5"
          className="rail-fade"
          style={delay(1.75 + i * 0.1)}
        />
      ))}

      {steps.map(({ n, x, top }) => (
        <g key={n} className="rail-rise" style={delay(0.65 + n * 0.1)}>
          <rect x={x - 7} y={railY(x)} width="14" height={top - railY(x)} fill="url(#rail-steel)" />
          {[42, 136].map((drop) => (
            <rect key={drop} x={x - 13} y={railY(x) + drop} width="26" height="11" rx="2" fill="url(#rail-steel)" />
          ))}
          <rect x={x - 9} y={railY(x) + 90} width="18" height="7" rx="2" fill="url(#rail-gold)" />
          <rect x={x - 17} y={top - 5} width="34" height="5" rx="1" fill="url(#rail-steel)" />
        </g>
      ))}

      <g transform={`translate(${POST_X} ${railY(POST_X)}) rotate(${angle})`}>
        <g className="rail-draw">
          <rect y="-8" width="800" height="16" rx="8" fill="url(#rail-tube)" />
        </g>
        <g clipPath="url(#rail-tube-clip)">
          <rect x="-170" y="-8" width="150" height="16" fill="url(#rail-shine)" className="rail-shine" />
        </g>
      </g>

      <g className="rail-rise" style={delay(0.45)}>
        <rect x={POST_X - 19} y="336" width="38" height="224" fill="url(#rail-steel)" />
        <rect x={POST_X - 24} y="332" width="48" height="9" rx="2" fill="url(#rail-steel)" />
        {[384, 392, 500, 508].map((y) => (
          <rect key={y} x={POST_X - 22} y={y} width="44" height="5" rx="2" fill="url(#rail-gold)" />
        ))}
        <rect x={POST_X - 27} y="541" width="54" height="9" rx="2" fill="url(#rail-steel)" />
        <rect x={POST_X - 36} y="550" width="72" height="10" rx="2" fill="url(#rail-steel)" />
      </g>
      <g className="rail-drop">
        <rect x={POST_X - 9} y="318" width="18" height="14" fill="url(#rail-steel)" />
        <rect x={POST_X - 14} y="323" width="28" height="5" rx="2" fill="url(#rail-gold)" />
        <circle cx={POST_X} cy="296" r="26" fill="url(#rail-ball)" />
      </g>
    </svg>
  );
}
