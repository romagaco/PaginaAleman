export function HeroEmblem3D() {
  // Generate 30 metallic-iridescent discs stacked along a 3D diagonal axis
  // from upper-right (back) to lower-left (front cap), replicating the luxury chrome cylinder aesthetic.
  const discs = Array.from({ length: 30 }, (_, idx) => {
    const t = idx / 29; // 0 = back-right, 1 = front-left
    const cx = 560 - t * 395;
    const cy = 62 + t * 228;
    const rx = 56 + t * 30;
    const ry = 76 + t * 34;
    const isGap = idx === 11 || idx === 22;
    const gradId =
      idx % 4 === 0
        ? 'iridRingA'
        : idx % 4 === 1
          ? 'iridRingB'
          : idx % 4 === 2
            ? 'iridRingC'
            : 'iridRingD';
    return { idx, cx, cy, rx, ry, isGap, gradId };
  });

  // Ribbed dark perspective floor lines underneath the cylinder
  const floorRibs = Array.from({ length: 24 }, (_, idx) => {
    const x1 = 155 + idx * 19;
    const y1 = 385 - idx * 10.5;
    return { idx, x1, y1, x2: x1 + 22, y2: y1 + 38 };
  });

  return (
    <div className="emblem-stage" aria-hidden="true">
      <svg
        className="emblem-svg"
        viewBox="0 0 640 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Ambient light pools on the dark floor */}
          <radialGradient id="floorBlueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#1E3A8A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="floorVioletGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#4C1D95" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="floorRedAmberGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.6" />
            <stop offset="45%" stopColor="#E52D27" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* 4 Iridescent Metallic Ring Gradients (Cobalt, Crimson, Violet, Amber, Chrome) */}
          <linearGradient id="iridRingA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="18%" stopColor="#3B82F6" />
            <stop offset="38%" stopColor="#0F172A" />
            <stop offset="56%" stopColor="#E52D27" />
            <stop offset="76%" stopColor="#F59E0B" />
            <stop offset="90%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          <linearGradient id="iridRingB" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="22%" stopColor="#1D4ED8" />
            <stop offset="44%" stopColor="#111827" />
            <stop offset="62%" stopColor="#FF3B30" />
            <stop offset="82%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>

          <linearGradient id="iridRingC" x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="20%" stopColor="#60A5FA" />
            <stop offset="42%" stopColor="#090B10" />
            <stop offset="64%" stopColor="#DC2626" />
            <stop offset="84%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>

          <linearGradient id="iridRingD" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="28%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#18181B" />
            <stop offset="70%" stopColor="#B91C1C" />
            <stop offset="88%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>

          {/* Front Cap Chrome-Cobalt Metallic Face */}
          <radialGradient id="frontCapSurface" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#EFF6FF" />
            <stop offset="22%" stopColor="#93C5FD" />
            <stop offset="52%" stopColor="#1E3A8A" />
            <stop offset="82%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>

          <linearGradient id="frontCapRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#60A5FA" />
            <stop offset="62%" stopColor="#E52D27" />
            <stop offset="85%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          {/* Embossed DE Letters Gradient */}
          <linearGradient id="deLetterMetal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Floating Coin Medallion Gradients */}
          <linearGradient id="coinRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="28%" stopColor="#E52D27" />
            <stop offset="58%" stopColor="#3B82F6" />
            <stop offset="82%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          <radialGradient id="coinFace" cx="35%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#1E2433" />
            <stop offset="55%" stopColor="#0A0C12" />
            <stop offset="100%" stopColor="#020305" />
          </radialGradient>

          <linearGradient id="coinBarMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id="basePedestal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="45%" stopColor="#090D16" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
        </defs>

        {/* Floor ambient pools */}
        <ellipse cx="385" cy="365" rx="125" ry="44" fill="url(#floorBlueGlow)" />
        <ellipse cx="470" cy="322" rx="115" ry="42" fill="url(#floorVioletGlow)" />
        <ellipse cx="555" cy="272" rx="105" ry="44" fill="url(#floorRedAmberGlow)" />

        {/* Ribbed dark perspective base lines */}
        <g opacity="0.55">
          {floorRibs.map((rib) => (
            <line
              key={rib.idx}
              x1={rib.x1}
              y1={rib.y1}
              x2={rib.x2}
              y2={rib.y2}
              stroke="rgba(148, 163, 184, 0.24)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Main 3D Iridescent Metallic Cylinder */}
        <g className="emblem-tube-group">
          {discs.map((d) =>
            d.isGap ? (
              <ellipse
                key={d.idx}
                cx={d.cx}
                cy={d.cy}
                rx={d.rx - 4}
                ry={d.ry - 4}
                transform={`rotate(-28 ${d.cx} ${d.cy})`}
                fill="#040508"
                stroke="#0F172A"
                strokeWidth="3"
              />
            ) : (
              <g key={d.idx}>
                <ellipse
                  cx={d.cx}
                  cy={d.cy}
                  rx={d.rx}
                  ry={d.ry}
                  transform={`rotate(-28 ${d.cx} ${d.cy})`}
                  fill="#05070B"
                  stroke={`url(#${d.gradId})`}
                  strokeWidth={d.idx % 3 === 0 ? '9' : '6.5'}
                />
                <ellipse
                  cx={d.cx - 2}
                  cy={d.cy + 1}
                  rx={d.rx - 5}
                  ry={d.ry - 5}
                  transform={`rotate(-28 ${d.cx - 2} ${d.cy + 1})`}
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
              </g>
            ),
          )}

          {/* Polished Front End Cap */}
          <ellipse
            cx="154"
            cy="296"
            rx="84"
            ry="106"
            transform="rotate(-28 154 296)"
            fill="url(#frontCapSurface)"
            stroke="url(#frontCapRim)"
            strokeWidth="5"
          />

          {/* Specular Top-Left Glint on Front Cap */}
          <path
            d="M 92 248 C 118 205, 178 198, 212 232"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Recessed Dark Pedestal Cutout (echoing Nexora lower slot) */}
          <path
            d="M 88 338 L 198 378 L 198 426 L 88 426 Z"
            fill="url(#basePedestal)"
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="1.2"
          />

          {/* Bold Metallic "DE" Emblem on Front Cap */}
          <g transform="translate(152, 312) rotate(14) skewX(-12)">
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill="#020617"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              fontWeight="800"
              fontSize="68"
              letterSpacing="-3"
              opacity="0.7"
              transform="translate(3, 4)"
            >
              DE
            </text>
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill="url(#deLetterMetal)"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="1"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              fontWeight="800"
              fontSize="68"
              letterSpacing="-3"
            >
              DE
            </text>
          </g>
        </g>

        {/* Floating Upper-Right Dark Chrome Coin Medallion */}
        <g className="emblem-coin-group">
          <circle
            cx="458"
            cy="88"
            r="64"
            fill="url(#coinFace)"
            stroke="url(#coinRim)"
            strokeWidth="6"
          />
          <circle
            cx="458"
            cy="88"
            r="56"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.5"
          />
          {/* 3 Stylized Metallic Bars (Tri-bar linguistic / DE motif) */}
          <rect x="424" y="62" width="68" height="10" rx="2.5" fill="url(#coinBarMetal)" />
          <rect x="424" y="83" width="68" height="10" rx="2.5" fill="#E52D27" opacity="0.92" />
          <rect x="424" y="104" width="68" height="10" rx="2.5" fill="#F59E0B" opacity="0.9" />
          {/* Subtle top specular highlight on coin */}
          <path
            d="M 414 48 A 56 56 0 0 1 502 48"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
