function svgUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

/**
 * Custom Doctor Doom & Avengers: Doomsday vector SVG illustrations
 * inspired by arcane emerald, brutalist editorial, duality split, and comic ink aesthetics.
 */
export const DOOM_ART = {
  /** Iconic hooded Doctor Doom riveted iron mask crest */
  doomMaskCrest: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200">
      <defs>
        <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14532D"/>
          <stop offset="100%" stop-color="#052E16"/>
        </linearGradient>
        <linearGradient id="steelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#D4D4D8"/>
          <stop offset="50%" stop-color="#71717A"/>
          <stop offset="100%" stop-color="#27272A"/>
        </linearGradient>
      </defs>
      <!-- Hood silhouette -->
      <path d="M90 10 C42 10 18 52 16 112 L26 178 C46 188 134 188 154 178 L164 112 C162 52 138 10 90 10 Z" fill="url(#hoodGrad)" stroke="#22C55E" stroke-width="2.5" stroke-opacity="0.65"/>
      <!-- Inner hood shadow -->
      <path d="M90 26 C56 26 36 58 34 108 L44 166 L136 166 L146 108 C144 58 124 26 90 26 Z" fill="#09090B"/>
      <!-- Steel faceplate -->
      <path d="M52 58 L90 46 L128 58 L134 108 L116 154 L90 166 L64 154 L46 108 Z" fill="url(#steelGrad)" stroke="#E4E4E7" stroke-width="2"/>
      <!-- Brow ridge -->
      <path d="M50 76 L90 88 L130 76 L126 64 L90 74 L54 64 Z" fill="#3F3F46" stroke="#18181B" stroke-width="1.5"/>
      <!-- Glowing emerald eyes -->
      <polygon points="56,82 80,88 76,97 58,92" fill="#4ADE80"/>
      <polygon points="124,82 100,88 104,97 122,92" fill="#4ADE80"/>
      <!-- Mouth grill -->
      <rect x="68" y="122" width="44" height="22" rx="3" fill="#18181B" stroke="#71717A" stroke-width="1.5"/>
      <line x1="76" y1="122" x2="76" y2="144" stroke="#52525B" stroke-width="2"/>
      <line x1="83" y1="122" x2="83" y2="144" stroke="#52525B" stroke-width="2"/>
      <line x1="90" y1="122" x2="90" y2="144" stroke="#52525B" stroke-width="2"/>
      <line x1="97" y1="122" x2="97" y2="144" stroke="#52525B" stroke-width="2"/>
      <line x1="104" y1="122" x2="104" y2="144" stroke="#52525B" stroke-width="2"/>
      <!-- Mask rivets -->
      <circle cx="58" cy="64" r="2.2" fill="#E4E4E7"/>
      <circle cx="122" cy="64" r="2.2" fill="#E4E4E7"/>
      <circle cx="54" cy="110" r="2.2" fill="#E4E4E7"/>
      <circle cx="126" cy="110" r="2.2" fill="#E4E4E7"/>
      <circle cx="68" cy="148" r="2.2" fill="#E4E4E7"/>
      <circle cx="112" cy="148" r="2.2" fill="#E4E4E7"/>
    </svg>
  `),

  /** Glowing green Latverian arcane rune circle */
  arcaneRuneSeal: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="88" fill="none" stroke="#4ADE80" stroke-width="2" stroke-dasharray="10 6" opacity="0.85"/>
      <circle cx="100" cy="100" r="72" fill="none" stroke="#22C55E" stroke-width="1.5" opacity="0.7"/>
      <circle cx="100" cy="100" r="46" fill="none" stroke="#86EFAC" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.8"/>
      <polygon points="100,18 171,141 29,141" fill="none" stroke="#4ADE80" stroke-width="1.8" opacity="0.75"/>
      <polygon points="100,182 171,59 29,59" fill="none" stroke="#22C55E" stroke-width="1.8" opacity="0.75"/>
      <rect x="64" y="64" width="72" height="72" fill="none" stroke="#86EFAC" stroke-width="1.4" transform="rotate(45 100 100)" opacity="0.65"/>
      <circle cx="100" cy="100" r="10" fill="#4ADE80" opacity="0.9"/>
      <circle cx="100" cy="12" r="4" fill="#86EFAC"/>
      <circle cx="100" cy="188" r="4" fill="#86EFAC"/>
      <circle cx="12" cy="100" r="4" fill="#86EFAC"/>
      <circle cx="188" cy="100" r="4" fill="#86EFAC"/>
    </svg>
  `),

  /** Iron Tech HUD reticle & arc-reactor emblem for Duality split */
  ironArcReticle: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="84" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="18 8" opacity="0.85"/>
      <circle cx="100" cy="100" r="64" fill="none" stroke="#EF4444" stroke-width="2" opacity="0.7"/>
      <polygon points="100,46 146,126 54,126" fill="none" stroke="#38BDF8" stroke-width="3" opacity="0.95"/>
      <polygon points="100,64 130,116 70,116" fill="#38BDF8" fill-opacity="0.22" stroke="#BAE6FD" stroke-width="1.5"/>
      <line x1="100" y1="8" x2="100" y2="34" stroke="#F59E0B" stroke-width="2.5"/>
      <line x1="100" y1="166" x2="100" y2="192" stroke="#F59E0B" stroke-width="2.5"/>
      <line x1="8" y1="100" x2="34" y2="100" stroke="#F59E0B" stroke-width="2.5"/>
      <line x1="166" y1="100" x2="192" y2="100" stroke="#F59E0B" stroke-width="2.5"/>
    </svg>
  `),

  /** Crushed Iron Helmet / Doom Gauntlet minimal emblem */
  crushedHelmEmblem: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140">
      <!-- Helmet base -->
      <path d="M40 30 L140 30 L148 82 L124 118 L56 118 L32 82 Z" fill="#991B1B" stroke="#F59E0B" stroke-width="3"/>
      <!-- Gold faceplate -->
      <path d="M56 38 L124 38 L128 84 L108 110 L72 110 L52 84 Z" fill="#D97706" stroke="#18181B" stroke-width="2"/>
      <!-- Glowing eyes -->
      <polygon points="58,64 82,68 78,76 60,72" fill="#FEF08A"/>
      <polygon points="122,64 98,68 102,76 120,72" fill="#FEF08A"/>
      <!-- Battle crack lines -->
      <path d="M90 36 L82 60 L98 78 L84 108" fill="none" stroke="#09090B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M98 78 L118 90" fill="none" stroke="#09090B" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Doom gauntlet grip bars -->
      <rect x="24" y="48" width="26" height="14" rx="5" fill="#52525B" stroke="#18181B" stroke-width="2"/>
      <rect x="22" y="66" width="28" height="14" rx="5" fill="#52525B" stroke="#18181B" stroke-width="2"/>
      <rect x="26" y="84" width="24" height="14" rx="5" fill="#52525B" stroke="#18181B" stroke-width="2"/>
    </svg>
  `),
};
