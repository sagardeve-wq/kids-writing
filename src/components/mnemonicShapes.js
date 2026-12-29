// Shape-matched SVG mnemonic characters for Numbers 0–9 and key letter shapes
// Used in Beat 3 of Learn & Remember Mode so toddlers retain blank-page writing shapes!

export const MNEMONIC_SHAPES = {
  digit_0: {
    tip: 'Round like a wheel!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="40" fill="none" stroke="#f59e0b" stroke-width="18"/>
      <circle cx="60" cy="60" r="40" fill="none" stroke="#fbbf24" stroke-width="10" stroke-dasharray="10 8"/>
      <circle cx="60" cy="60" r="22" fill="#fffdf7" stroke="#d97706" stroke-width="3"/>
      <circle cx="48" cy="36" r="4" fill="#ef4444"/><circle cx="80" cy="48" r="4" fill="#ec4899"/>
      <circle cx="72" cy="86" r="4" fill="#38bdf8"/><circle cx="36" cy="70" r="4" fill="#22c55e"/>
    </svg>`
  },
  digit_1: {
    tip: 'Straight down like a stick!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 12 C68 20 68 30 60 32 C52 30 52 20 60 12 Z" fill="#f97316"/>
      <ellipse cx="60" cy="24" rx="4" ry="6" fill="#fef08a"/>
      <rect x="49" y="34" width="22" height="68" rx="8" fill="#fb7185" stroke="#be123c" stroke-width="3"/>
      <path d="M49 52 L71 44 M49 68 L71 60 M49 84 L71 76" stroke="#fecdd3" stroke-width="4" stroke-linecap="round"/>
      <rect x="40" y="98" width="40" height="10" rx="5" fill="#94a3b8"/>
    </svg>`
  },
  digit_2: {
    tip: 'Duck curve, then zip across!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 96 Q60 106 104 96" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M36 38 C36 16 74 16 76 42 C78 62 46 74 30 92 L92 92" stroke="#facc15" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="52" cy="30" r="14" fill="#fde047"/>
      <polygon points="38,30 24,34 38,38" fill="#f97316"/>
      <circle cx="48" cy="28" r="3" fill="#1e293b"/>
    </svg>`
  },
  digit_3: {
    tip: 'Hop one bump, hop two bumps!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="68" cy="39" rx="28" ry="20" fill="#f472b6" opacity="0.88"/>
      <ellipse cx="68" cy="81" rx="28" ry="20" fill="#a855f7" opacity="0.88"/>
      <path d="M36 32 C44 16 82 18 82 38 C82 54 62 58 50 58 C66 58 84 64 84 82 C84 102 42 104 34 86" stroke="#ec4899" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="72" cy="38" r="6" fill="#fef08a"/><circle cx="72" cy="82" r="6" fill="#fde68a"/>
    </svg>`
  },
  digit_4: {
    tip: 'Slide down, across, tall stick!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="70,18 28,68 70,68" fill="#38bdf8" stroke="#0284c7" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 16 L70 98" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
      <path d="M24 68 L92 68" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
      <path d="M28 84 L96 84 L82 104 L42 104 Z" fill="#f97316"/>
    </svg>`
  },
  digit_5: {
    tip: 'Down, round belly, hat on top!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M84 22 L42 22 L38 56 C56 44 88 52 88 76 C88 98 52 104 34 88" stroke="#0f766e" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <rect x="34" y="14" width="56" height="14" rx="7" fill="#ef4444"/>
      <circle cx="62" cy="76" r="14" fill="#fde047"/>
      <circle cx="57" cy="74" r="2.5" fill="#1e293b"/><circle cx="67" cy="74" r="2.5" fill="#1e293b"/>
    </svg>`
  },
  digit_6: {
    tip: 'Slide down and curl a snail!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M76 20 C36 28 28 60 28 76 C28 102 88 102 88 76 C88 52 40 52 30 74" stroke="#f59e0b" stroke-width="15" stroke-linecap="round" fill="none"/>
      <circle cx="60" cy="76" r="14" fill="none" stroke="#92400e" stroke-width="4" stroke-dasharray="5 4"/>
      <line x1="84" y1="62" x2="94" y2="48" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="95" cy="46" r="4" fill="#1e293b"/>
    </svg>`
  },
  digit_7: {
    tip: 'Across the sky, zip down the slide!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 26 L90 26 L48 98" stroke="#ec4899" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M24 26 L90 26" stroke="#facc15" stroke-width="9" stroke-linecap="round"/>
      <polygon points="86,18 100,26 86,34" fill="#f97316"/>
      <circle cx="44" cy="96" r="7" fill="#38bdf8"/>
    </svg>`
  },
  digit_8: {
    tip: 'Twist like an S, loop back home!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="36" r="21" fill="#e0f2fe" stroke="#0284c7" stroke-width="8"/>
      <circle cx="60" cy="78" r="27" fill="#f0f9ff" stroke="#0284c7" stroke-width="8"/>
      <circle cx="53" cy="33" r="3" fill="#1e293b"/><circle cx="67" cy="33" r="3" fill="#1e293b"/>
      <polygon points="60,36 74,40 60,43" fill="#f97316"/>
      <rect x="44" y="54" width="32" height="8" rx="4" fill="#ef4444"/>
      <circle cx="60" cy="74" r="3.5" fill="#1e293b"/><circle cx="60" cy="86" r="3.5" fill="#1e293b"/>
    </svg>`
  },
  digit_9: {
    tip: 'Round balloon, straight stick down!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M84 40 L84 102" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
      <circle cx="58" cy="42" r="26" fill="#fb7185" stroke="#e11d48" stroke-width="5"/>
      <ellipse cx="48" cy="32" rx="6" ry="10" transform="rotate(-24 48 32)" fill="#ffe4e6" opacity="0.7"/>
      <polygon points="78,40 88,36 88,46" fill="#e11d48"/>
    </svg>`
  },
  snake: {
    tip: 'Curve like a wiggly snake!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M82 28 C66 10 34 16 34 36 C34 56 86 52 86 76 C86 98 46 102 32 84" stroke="#16a34a" stroke-width="16" stroke-linecap="round" fill="none"/>
      <path d="M78 28 C62 12 36 18 36 36 C36 52 82 52 82 76 C82 94 48 96 36 84" stroke="#86efac" stroke-width="5" stroke-dasharray="6 10" stroke-linecap="round" fill="none"/>
      <circle cx="76" cy="24" r="3.5" fill="#0f172a"/><path d="M88 26 L98 22 M88 28 L98 32" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  tent: {
    tip: 'Up the peak, down, bridge across!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,16 18,98 102,98" fill="#fde68a" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round"/>
      <line x1="36" y1="68" x2="84" y2="68" stroke="#ea580c" stroke-width="8" stroke-linecap="round"/>
      <polygon points="60,68 46,98 74,98" fill="#0f766e"/>
    </svg>`
  },
  circle_o: {
    tip: 'Round and round like an orange!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="62" r="38" fill="#fb923c" stroke="#ea580c" stroke-width="9"/>
      <ellipse cx="74" cy="18" rx="14" ry="7" transform="rotate(-18 74 18)" fill="#22c55e"/>
    </svg>`
  },
  moon_c: {
    tip: 'Open curved moon shape!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M84 26 C58 10 24 26 24 60 C24 94 58 110 84 94 C60 94 46 78 46 60 C46 42 60 26 84 26 Z" fill="#facc15" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round"/>
    </svg>`
  },
  mountains_m: {
    tip: 'Up, dip down, up, slide down!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polyline points="16,96 30,26 60,68 90,26 104,96" fill="none" stroke="#0284c7" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="30,26 22,52 38,48" fill="#ffffff" opacity="0.8"/>
      <polygon points="90,26 82,48 98,52" fill="#ffffff" opacity="0.8"/>
    </svg>`
  },
  waves_w: {
    tip: 'Down, up, down, up like waves!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polyline points="14,28 32,92 60,48 88,92 106,28" fill="none" stroke="#0ea5e9" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  zigzag_z: {
    tip: 'Across, zoom down, across again!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polyline points="22,26 98,26 22,94 98,94" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  dev_roof: {
    tip: 'Build the letter, put the roof on last!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="34" width="80" height="12" rx="6" fill="#ea580c"/>
      <path d="M32 62 C44 48 64 56 58 76 C52 94 30 92 26 78" fill="none" stroke="#0f766e" stroke-width="10" stroke-linecap="round"/>
      <line x1="80" y1="44" x2="80" y2="96" stroke="#0f766e" stroke-width="10" stroke-linecap="round"/>
      <polygon points="94,20 100,32 88,32" fill="#facc15"/>
    </svg>`
  },
  rtl_flow: {
    tip: 'Start on the right, glide left!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M96 52 C96 84 24 84 24 52" fill="none" stroke="#4338ca" stroke-width="12" stroke-linecap="round"/>
      <polygon points="18,48 34,38 34,58" fill="#f59e0b"/>
      <circle cx="60" cy="96" r="8" fill="#ec4899"/>
    </svg>`
  },
  te_tick: {
    tip: 'Round loop first, top tick last!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 68 C22 50 42 36 58 46 C76 56 80 86 54 90 C34 94 26 78 36 68" fill="none" stroke="#0284c7" stroke-width="11" stroke-linecap="round"/>
      <path d="M40 24 L52 38 L78 16" fill="none" stroke="#f59e0b" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  smooth_coil: {
    tip: 'Start inside, glide smoothly!',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M42 62 C26 62 26 36 48 36 C 72 36 74 78 44 88 C 72 94 94 74 90 46" fill="none" stroke="#0891b2" stroke-width="11" stroke-linecap="round"/>
      <circle cx="42" cy="62" r="8" fill="#facc15" stroke="#0f172a" stroke-width="3"/>
    </svg>`
  }
};

export const NUMBER_MNEMONIC_TIPS = {
  '0': 'Round like a wheel!',
  '1': 'Straight down like a stick!',
  '2': 'Duck curve, then zip across!',
  '3': 'Hop one bump, hop two bumps!',
  '4': 'Slide down, across, tall stick!',
  '5': 'Down, round belly, hat on top!',
  '6': 'Slide down and curl a snail!',
  '7': 'Across the sky, zip down the slide!',
  '8': 'Twist like an S, loop back home!',
  '9': 'Round balloon, straight stick down!'
};

export function getMnemonicShape(id) {
  return id && MNEMONIC_SHAPES[id] ? MNEMONIC_SHAPES[id] : null;
}

export function renderFriendlyPencilSvg() {
  // Graphite nib tip sits EXACTLY at (6, 58) inside 64x64 viewBox!
  // Paired with CSS translate(-6px, -58px) so the pencil tip ALWAYS touches the exact ink head!
  return `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g transform="translate(6, 58) rotate(45) translate(-8, -58)">
      <rect x="0" y="6" width="16" height="9" rx="4" fill="#f472b6" stroke="#1e293b" stroke-width="2.6"/>
      <rect x="0" y="14" width="16" height="30" fill="#facc15" stroke="#1e293b" stroke-width="2.6"/>
      <line x1="5" y1="14" x2="5" y2="44" stroke="#f59e0b" stroke-width="1.6"/>
      <line x1="11" y1="14" x2="11" y2="44" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="0,44 16,44 8,58" fill="#fde68a" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="5,52.5 11,52.5 8,58" fill="#1e293b"/>
    </g>
  </svg>`;
}
