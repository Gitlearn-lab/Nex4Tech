/**
 * Original hero illustration (inline SVG, no external images):
 * a central security shield connected to AI, SOC, cloud and network nodes
 * over an orbital network — representing Intelligence, Security, Innovation.
 */
export function HeroVisual() {
  const nodes = [
    { x: 260, y: 40 }, { x: 433, y: 140 }, { x: 433, y: 340 },
    { x: 260, y: 440 }, { x: 87, y: 340 }, { x: 87, y: 140 },
  ];
  return (
    <svg
      viewBox="0 0 520 480"
      className="h-auto w-full max-w-[560px]"
      role="img"
      aria-labelledby="hero-visual-title"
    >
      <title id="hero-visual-title">
        Illustration of a security shield connected to AI, security operations, cloud and network systems
      </title>
      <defs>
        <linearGradient id="hv-shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#123E7A" />
          <stop offset="1" stopColor="#0B2D5C" />
        </linearGradient>
        <linearGradient id="hv-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00C6F0" />
          <stop offset="1" stopColor="#007BFF" />
        </linearGradient>
        <radialGradient id="hv-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#00C6F0" stopOpacity=".35" />
          <stop offset="1" stopColor="#00C6F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hv-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F2F5C" stopOpacity=".95" />
          <stop offset="1" stopColor="#0A2448" stopOpacity=".95" />
        </linearGradient>
        <filter id="hv-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Orbits */}
      <circle cx="260" cy="240" r="200" fill="none" stroke="#00C6F0" strokeOpacity=".18" strokeDasharray="2 8" />
      <circle cx="260" cy="240" r="140" fill="none" stroke="#007BFF" strokeOpacity=".28" />
      <circle cx="260" cy="240" r="170" fill="url(#hv-glow)" />

      {/* Hexagonal network */}
      <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(' ')} fill="none" stroke="#00C6F0" strokeOpacity=".22" />
      {nodes.map((n, i) => (
        <g key={i}>
          <line x1="260" y1="240" x2={n.x} y2={n.y} stroke="#00C6F0" strokeOpacity=".55" strokeWidth="1.2" className="flow-line" />
          <circle cx={n.x} cy={n.y} r="9" fill="#07182E" stroke="#00C6F0" strokeWidth="1.5" />
          <circle cx={n.x} cy={n.y} r="3.5" fill="#00C6F0" className="animate-pulse-soft" style={{ animationDelay: `${i * 0.4}s` }} />
        </g>
      ))}

      {/* Shield */}
      <g className="animate-float">
        <path d="M260 128 338 158v62c0 52-33 90-78 108-45-18-78-56-78-108v-62Z" fill="#00C6F0" opacity=".35" filter="url(#hv-blur)" />
        <path d="M260 128 338 158v62c0 52-33 90-78 108-45-18-78-56-78-108v-62Z" fill="url(#hv-shield)" stroke="url(#hv-edge)" strokeWidth="2.5" />
        <path d="M260 146 322 170v50c0 42-26 73-62 88-36-15-62-46-62-88v-50Z" fill="none" stroke="#00C6F0" strokeOpacity=".3" />
        {/* N mark inside the shield */}
        <path d="M236 262v-56" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
        <path d="M236 206l48 56" stroke="url(#hv-edge)" strokeWidth="11" strokeLinecap="round" />
        <path d="M284 262v-56" stroke="#00C6F0" strokeWidth="11" strokeLinecap="round" />
        <circle cx="236" cy="206" r="6" fill="#00C6F0" stroke="#0B2D5C" strokeWidth="2" />
        <circle cx="284" cy="262" r="6" fill="#fff" stroke="#0B2D5C" strokeWidth="2" />
      </g>

      {/* AI card */}
      <g transform="translate(14 58)">
        <rect width="150" height="64" rx="12" fill="url(#hv-card)" stroke="#00C6F0" strokeOpacity=".35" />
        <rect x="14" y="16" width="32" height="32" rx="7" fill="none" stroke="#00C6F0" strokeWidth="1.8" />
        <rect x="23" y="25" width="14" height="14" rx="2" fill="#00C6F0" opacity=".85" />
        {[20, 30, 40].map((p) => (
          <g key={p} stroke="#00C6F0" strokeWidth="1.5">
            <line x1={p - 6} y1="12" x2={p - 6} y2="16" />
            <line x1={p - 6} y1="48" x2={p - 6} y2="52" />
            <line x1="10" y1={p - 6 + 6} x2="14" y2={p - 6 + 6} />
            <line x1="46" y1={p - 6 + 6} x2="50" y2={p - 6 + 6} />
          </g>
        ))}
        <text x="60" y="30" fill="#fff" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">AI ENGINE</text>
        <rect x="60" y="39" width="72" height="4" rx="2" fill="#123E7A" />
        <rect x="60" y="39" width="52" height="4" rx="2" fill="#00C6F0" />
      </g>

      {/* SOC monitor card */}
      <g transform="translate(350 300)">
        <rect width="160" height="78" rx="12" fill="url(#hv-card)" stroke="#007BFF" strokeOpacity=".5" />
        <circle cx="18" cy="20" r="4" fill="#22C55E" className="animate-pulse-soft" />
        <text x="30" y="24" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">SOC MONITOR</text>
        <polyline
          points="14,60 32,52 46,56 60,40 76,48 92,34 108,42 124,30 146,36"
          fill="none"
          stroke="#00C6F0"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <line x1="14" y1="66" x2="146" y2="66" stroke="#A7B0BC" strokeOpacity=".25" />
      </g>

      {/* Cloud chip */}
      <g transform="translate(372 64)">
        <rect width="118" height="40" rx="20" fill="url(#hv-card)" stroke="#00C6F0" strokeOpacity=".35" />
        <path d="M24 26h16a6 6 0 0 0 0-12 9 9 0 0 0-17 2 5 5 0 0 0 1 10Z" fill="none" stroke="#00C6F0" strokeWidth="1.8" strokeLinejoin="round" />
        <text x="52" y="25" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">CLOUD</text>
      </g>

      {/* Network chip */}
      <g transform="translate(22 380)">
        <rect width="132" height="40" rx="20" fill="url(#hv-card)" stroke="#00C6F0" strokeOpacity=".35" />
        <circle cx="24" cy="20" r="3" fill="#00C6F0" />
        <circle cx="38" cy="12" r="3" fill="#00C6F0" />
        <circle cx="38" cy="28" r="3" fill="#00C6F0" />
        <path d="M24 20 38 12M24 20l14 8" stroke="#00C6F0" strokeWidth="1.4" />
        <text x="52" y="25" fill="#fff" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">NETWORK</text>
      </g>
    </svg>
  );
}
