// Custom animated flat-2D SVG illustrations for Learn Mode (ages 2-4)
// Plus joyful animated illustrated badge fallback for rare vocabulary items.

const SVG_SCENES = {
  apple: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="105" rx="30" ry="7" fill="#cbd5e1" opacity="0.5"/>
      <path d="M58 26 C58 14 68 10 74 12" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M62 24 C74 10 92 16 88 28 C78 34 66 30 62 24 Z" fill="#22c55e"/>
      <path d="M60 32 C42 20 18 32 20 62 C22 88 42 102 60 96 C78 102 98 88 100 62 C102 32 78 20 60 32 Z" fill="#ef4444"/>
      <ellipse cx="38" cy="52" rx="8" ry="15" transform="rotate(-18 38 52)" fill="#fca5a5" opacity="0.65"/>
      <circle cx="48" cy="64" r="4" fill="#1e293b" class="anim-blink"/>
      <circle cx="72" cy="64" r="4" fill="#1e293b" class="anim-blink"/>
      <circle cx="49" cy="63" r="1.4" fill="#ffffff"/>
      <circle cx="73" cy="63" r="1.4" fill="#ffffff"/>
      <path d="M52 74 Q60 82 68 74" stroke="#7f1d1d" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <circle cx="38" cy="72" r="5" fill="#fb7185" opacity="0.65"/>
      <circle cx="82" cy="72" r="5" fill="#fb7185" opacity="0.65"/>
    </svg>`
  },
  pomegranate: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="48,26 52,12 60,22 68,12 72,26" fill="#be123c"/>
      <circle cx="60" cy="64" r="39" fill="#e11d48"/>
      <path d="M60 40 C78 40 88 52 86 68 C84 82 70 90 60 88 C44 88 32 74 36 58 C40 44 50 40 60 40 Z" fill="#9f1239" opacity="0.28"/>
      <ellipse cx="42" cy="50" rx="7" ry="12" transform="rotate(-22 42 50)" fill="#fda4af" opacity="0.55"/>
      <g fill="#fecdd3">
        <circle cx="68" cy="62" r="4.5"/><circle cx="76" cy="70" r="4.5"/><circle cx="66" cy="74" r="4.5"/>
        <circle cx="58" cy="68" r="4"/><circle cx="75" cy="58" r="4"/>
      </g>
      <circle cx="48" cy="62" r="3.5" fill="#1e293b"/><circle cx="49" cy="61" r="1.2" fill="#fff"/>
      <path d="M44 74 Q50 80 56 75" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  ball: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="104" rx="28" ry="6" fill="#cbd5e1" opacity="0.6"/>
      <circle cx="60" cy="58" r="40" fill="#38bdf8"/>
      <path d="M22 48 Q60 66 98 48" stroke="#facc15" stroke-width="11" fill="none"/>
      <path d="M60 18 Q44 58 60 98" stroke="#ef4444" stroke-width="10" fill="none"/>
      <circle cx="60" cy="58" r="40" fill="none" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="44" cy="36" rx="10" ry="6" transform="rotate(-28 44 36)" fill="#ffffff" opacity="0.55"/>
    </svg>`
  },
  cat: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="28,50 24,18 50,36" fill="#fb923c"/>
      <polygon points="32,45 30,26 45,37" fill="#fda4af"/>
      <polygon points="92,50 96,18 70,36" fill="#fb923c"/>
      <polygon points="88,45 90,26 75,37" fill="#fda4af"/>
      <ellipse cx="60" cy="68" rx="38" ry="32" fill="#fb923c"/>
      <ellipse cx="60" cy="76" rx="24" ry="18" fill="#ffedd5"/>
      <circle cx="44" cy="62" r="5" fill="#1e293b" class="anim-blink"/>
      <circle cx="76" cy="62" r="5" fill="#1e293b" class="anim-blink"/>
      <circle cx="45.5" cy="60.5" r="1.8" fill="#fff"/>
      <circle cx="77.5" cy="60.5" r="1.8" fill="#fff"/>
      <polygon points="56,70 64,70 60,76" fill="#f43f5e"/>
      <path d="M52 79 Q56 84 60 79 Q64 84 68 79" stroke="#7c2d12" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <g stroke="#7c2d12" stroke-width="2" stroke-linecap="round">
        <line x1="20" y1="68" x2="36" y2="71"/><line x1="18" y1="76" x2="36" y2="75"/>
        <line x1="84" y1="71" x2="100" y2="68"/><line x1="84" y1="75" x2="102" y2="76"/>
      </g>
    </svg>`
  },
  dog: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="26" cy="62" rx="12" ry="28" transform="rotate(14 26 62)" fill="#92400e"/>
      <ellipse cx="94" cy="62" rx="12" ry="28" transform="rotate(-14 94 62)" fill="#92400e"/>
      <circle cx="60" cy="62" r="35" fill="#d97706"/>
      <ellipse cx="60" cy="76" rx="22" ry="17" fill="#fef3c7"/>
      <circle cx="46" cy="56" r="5" fill="#1e293b" class="anim-blink"/>
      <circle cx="74" cy="56" r="5" fill="#1e293b" class="anim-blink"/>
      <circle cx="47.5" cy="54.5" r="1.8" fill="#fff"/>
      <circle cx="75.5" cy="54.5" r="1.8" fill="#fff"/>
      <ellipse cx="60" cy="69" rx="8" ry="6" fill="#1e293b"/>
      <path d="M54 80 Q60 92 66 80 Z" fill="#fb7185"/>
    </svg>`
  },
  elephant: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="25" cy="58" rx="18" ry="26" fill="#94a3b8"/>
      <ellipse cx="26" cy="58" rx="11" ry="18" fill="#f9a8d4" opacity="0.55"/>
      <ellipse cx="95" cy="58" rx="18" ry="26" fill="#94a3b8"/>
      <ellipse cx="94" cy="58" rx="11" ry="18" fill="#f9a8d4" opacity="0.55"/>
      <circle cx="60" cy="56" r="31" fill="#64748b"/>
      <path d="M51 66 C48 88 50 104 68 102 C76 101 76 92 68 92 C60 92 61 80 68 66" fill="#64748b" stroke="#475569" stroke-width="2"/>
      <circle cx="46" cy="52" r="4.5" fill="#0f172a" class="anim-blink"/>
      <circle cx="74" cy="52" r="4.5" fill="#0f172a" class="anim-blink"/>
      <circle cx="47.5" cy="50.5" r="1.5" fill="#fff"/>
      <circle cx="75.5" cy="50.5" r="1.5" fill="#fff"/>
      <path d="M48 70 Q42 78 38 74" stroke="#fef9c3" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M72 70 Q78 78 82 74" stroke="#fef9c3" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  fish: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="96" cy="24" r="5" fill="#bae6fd" opacity="0.8"/>
      <circle cx="105" cy="36" r="3.5" fill="#7dd3fc" opacity="0.8"/>
      <polygon points="32,60 10,36 14,84" fill="#f97316"/>
      <path d="M42 36 Q60 16 78 36 Z" fill="#fb923c"/>
      <ellipse cx="64" cy="60" rx="38" ry="26" fill="#38bdf8"/>
      <path d="M56 36 Q68 60 56 84" stroke="#facc15" stroke-width="6" fill="none"/>
      <path d="M42 42 Q50 60 42 78" stroke="#facc15" stroke-width="5" fill="none"/>
      <circle cx="84" cy="54" r="6" fill="#ffffff"/>
      <circle cx="86" cy="54" r="3" fill="#0f172a"/>
      <path d="M94 65 Q98 68 94 72" stroke="#0c4a6e" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  grapes: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 28 C60 16 68 12 76 14" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="44" cy="24" rx="14" ry="8" transform="rotate(-18 44 24)" fill="#22c55e"/>
      <g fill="#7e22ce" stroke="#581c87" stroke-width="2">
        <circle cx="42" cy="44" r="12"/><circle cx="60" cy="42" r="12"/><circle cx="78" cy="44" r="12"/>
        <circle cx="50" cy="62" r="12"/><circle cx="70" cy="62" r="12"/>
        <circle cx="60" cy="80" r="12"/><circle cx="60" cy="96" r="10"/>
      </g>
      <g fill="#e9d5ff" opacity="0.6">
        <circle cx="38" cy="40" r="3"/><circle cx="56" cy="38" r="3"/><circle cx="74" cy="40" r="3"/>
        <circle cx="46" cy="58" r="3"/><circle cx="66" cy="58" r="3"/><circle cx="56" cy="76" r="3"/>
      </g>
    </svg>`
  },
  hat: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="78" rx="50" ry="14" fill="#f59e0b"/>
      <path d="M30 74 C30 34 42 26 60 26 C78 26 90 34 90 74 Z" fill="#fbbf24"/>
      <rect x="30" y="60" width="60" height="12" rx="4" fill="#e11d48"/>
      <circle cx="84" cy="66" r="7" fill="#fef08a"/>
      <ellipse cx="48" cy="42" rx="8" ry="12" fill="#fef3c7" opacity="0.45"/>
    </svg>`
  },
  icecream: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,60 80,60 60,108" fill="#d97706"/>
      <path d="M46 72 L70 84 M48 84 L66 94 M72 72 L52 84" stroke="#92400e" stroke-width="2" opacity="0.5"/>
      <circle cx="48" cy="52" r="16" fill="#fbcfe8"/>
      <circle cx="72" cy="52" r="16" fill="#a7f3d0"/>
      <circle cx="60" cy="36" r="19" fill="#fef08a"/>
      <circle cx="60" cy="18" r="7" fill="#ef4444"/>
      <path d="M58 12 Q66 6 70 10" stroke="#15803d" stroke-width="2.5" fill="none"/>
    </svg>`
  },
  jug: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M84 44 C104 42 104 76 80 78" stroke="#0284c7" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M40 28 L80 28 L72 44 C92 56 88 96 60 98 C32 96 28 56 48 44 Z" fill="#38bdf8"/>
      <ellipse cx="60" cy="28" rx="20" ry="6" fill="#0ea5e9"/>
      <path d="M42 66 Q60 74 78 66" stroke="#fef08a" stroke-width="4" fill="none"/>
      <ellipse cx="46" cy="58" rx="5" ry="11" fill="#e0f2fe" opacity="0.6"/>
    </svg>`
  },
  kite: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 82 Q44 96 58 106 Q72 114 58 118" stroke="#0f766e" stroke-width="2.8" fill="none"/>
      <polygon points="60,12 96,48 60,84 24,48" fill="#fb7185"/>
      <polygon points="60,12 96,48 60,48" fill="#facc15"/>
      <polygon points="60,48 24,48 60,84" fill="#38bdf8"/>
      <line x1="60" y1="12" x2="60" y2="84" stroke="#ffffff" stroke-width="2.5"/>
      <line x1="24" y1="48" x2="96" y2="48" stroke="#ffffff" stroke-width="2.5"/>
      <polygon points="52,96 62,102 52,108" fill="#a855f7"/>
    </svg>`
  },
  lion: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="44" fill="#b45309"/>
      <circle cx="34" cy="34" r="11" fill="#f59e0b"/><circle cx="86" cy="34" r="11" fill="#f59e0b"/>
      <circle cx="60" cy="62" r="30" fill="#fbbf24"/>
      <ellipse cx="60" cy="72" rx="16" ry="12" fill="#fef3c7"/>
      <circle cx="48" cy="56" r="4.5" fill="#1e293b" class="anim-blink"/>
      <circle cx="72" cy="56" r="4.5" fill="#1e293b" class="anim-blink"/>
      <polygon points="55,66 65,66 60,72" fill="#7c2d12"/>
      <path d="M53 76 Q60 82 67 76" stroke="#7c2d12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  mango: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 24 C62 12 72 10 78 12" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M60 22 C44 10 28 18 32 30 C44 34 56 28 60 22 Z" fill="#16a34a"/>
      <path d="M62 24 C32 24 18 54 32 82 C44 104 78 104 88 80 C98 56 90 24 62 24 Z" fill="#facc15"/>
      <path d="M62 24 C84 26 94 52 84 74 C76 56 68 38 62 24 Z" fill="#f97316" opacity="0.55"/>
      <ellipse cx="44" cy="50" rx="7" ry="16" transform="rotate(14 44 50)" fill="#fef9c3" opacity="0.7"/>
      <circle cx="48" cy="64" r="3.8" fill="#1e293b"/>
      <circle cx="66" cy="64" r="3.8" fill="#1e293b"/>
      <path d="M52 74 Q58 80 64 74" stroke="#92400e" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  lotus: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="92" rx="44" ry="10" fill="#22c55e" opacity="0.75"/>
      <path d="M60 88 C32 88 18 68 22 48 C40 52 54 68 60 88 Z" fill="#f472b6"/>
      <path d="M60 88 C88 88 102 68 98 48 C80 52 66 68 60 88 Z" fill="#f472b6"/>
      <path d="M60 88 C36 74 32 42 46 28 C58 40 60 64 60 88 Z" fill="#ec4899"/>
      <path d="M60 88 C84 74 88 42 74 28 C62 40 60 64 60 88 Z" fill="#ec4899"/>
      <path d="M60 88 C44 64 46 32 60 18 C74 32 76 64 60 88 Z" fill="#fbcfe8"/>
      <ellipse cx="60" cy="78" rx="14" ry="7" fill="#facc15"/>
    </svg>`
  },
  nest: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="44" cy="52" rx="11" ry="15" transform="rotate(-12 44 52)" fill="#7dd3fc"/>
      <ellipse cx="64" cy="48" rx="11" ry="15" fill="#bae6fd"/>
      <ellipse cx="78" cy="54" rx="10" ry="14" transform="rotate(15 78 54)" fill="#7dd3fc"/>
      <path d="M16 58 Q60 110 104 58 Z" fill="#92400e"/>
      <path d="M22 62 Q60 76 98 62 M26 74 Q60 86 94 74" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="58" rx="44" ry="10" fill="none" stroke="#b45309" stroke-width="5"/>
    </svg>`
  },
  orange: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 22 L64 12" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="76" cy="20" rx="13" ry="7" transform="rotate(-20 76 20)" fill="#22c55e"/>
      <circle cx="60" cy="64" r="38" fill="#f97316"/>
      <circle cx="60" cy="64" r="34" fill="#fb923c" opacity="0.45"/>
      <circle cx="44" cy="48" r="5" fill="#fed7aa" opacity="0.7"/>
      <circle cx="48" cy="64" r="3.6" fill="#1e293b"/>
      <circle cx="72" cy="64" r="3.6" fill="#1e293b"/>
      <path d="M52 75 Q60 82 68 75" stroke="#7c2d12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  parrot: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 26 C38 26 30 48 34 72 L46 106 L58 78 L66 78 C84 78 88 52 76 36 C72 30 66 26 60 26 Z" fill="#22c55e"/>
      <path d="M74 34 C94 34 94 56 76 54 Z" fill="#f97316"/>
      <path d="M40 52 C40 72 60 80 68 62 Z" fill="#16a34a"/>
      <circle cx="64" cy="40" r="8" fill="#ffffff"/>
      <circle cx="66" cy="40" r="4" fill="#0f172a"/>
      <path d="M36 44 Q48 40 52 50" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  queen: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="18,86 14,34 40,56 60,22 80,56 106,34 102,86" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
      <rect x="18" y="80" width="84" height="14" rx="5" fill="#eab308"/>
      <circle cx="14" cy="30" r="7" fill="#ef4444"/>
      <circle cx="60" cy="18" r="8" fill="#38bdf8"/>
      <circle cx="106" cy="30" r="7" fill="#ec4899"/>
      <circle cx="40" cy="87" r="4" fill="#ef4444"/><circle cx="60" cy="87" r="4" fill="#22c55e"/><circle cx="80" cy="87" r="4" fill="#3b82f6"/>
    </svg>`
  },
  rabbit: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="44" cy="32" rx="10" ry="26" transform="rotate(-10 44 32)" fill="#e2e8f0"/>
      <ellipse cx="44" cy="34" rx="5.5" ry="18" transform="rotate(-10 44 34)" fill="#fda4af"/>
      <ellipse cx="76" cy="32" rx="10" ry="26" transform="rotate(10 76 32)" fill="#e2e8f0"/>
      <ellipse cx="76" cy="34" rx="5.5" ry="18" transform="rotate(10 76 34)" fill="#fda4af"/>
      <circle cx="60" cy="72" r="32" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2.5"/>
      <circle cx="47" cy="68" r="4.5" fill="#1e293b" class="anim-blink"/>
      <circle cx="73" cy="68" r="4.5" fill="#1e293b" class="anim-blink"/>
      <circle cx="60" cy="78" r="5" fill="#fb7185"/>
      <path d="M52 86 Q60 92 68 86" stroke="#475569" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  sun: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <g class="anim-spin">
        <g fill="#f59e0b">
          <polygon points="60,4 66,22 54,22"/><polygon points="60,116 66,98 54,98"/>
          <polygon points="4,60 22,54 22,66"/><polygon points="116,60 98,54 98,66"/>
          <polygon points="20,20 36,28 28,36"/><polygon points="100,100 84,92 92,84"/>
          <polygon points="100,20 92,36 84,28"/><polygon points="20,100 28,84 36,92"/>
        </g>
      </g>
      <circle cx="60" cy="60" r="30" fill="#facc15"/>
      <circle cx="49" cy="56" r="4" fill="#78350f"/>
      <circle cx="71" cy="56" r="4" fill="#78350f"/>
      <path d="M48 69 Q60 80 72 69" stroke="#78350f" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  tiger: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="34" r="12" fill="#f97316"/><circle cx="88" cy="34" r="12" fill="#f97316"/>
      <circle cx="60" cy="64" r="36" fill="#fb923c"/>
      <path d="M60 28 L60 42 M46 32 L50 42 M74 32 L70 42 M26 58 L38 60 M94 58 L82 60 M28 70 L40 70 M92 70 L80 70" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="76" rx="18" ry="13" fill="#fff7ed"/>
      <circle cx="46" cy="58" r="4.5" fill="#1e293b"/><circle cx="74" cy="58" r="4.5" fill="#1e293b"/>
      <polygon points="55,68 65,68 60,74" fill="#1e293b"/>
      <path d="M52 80 Q60 85 68 80" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  umbrella: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="18" x2="60" y2="92" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 92 C60 106 42 106 42 94" stroke="#475569" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M12 62 C14 26 106 26 108 62 Q92 52 76 62 Q60 52 44 62 Q28 52 12 62 Z" fill="#ec4899"/>
      <path d="M44 62 Q60 26 76 62 Q60 52 44 62 Z" fill="#facc15"/>
      <circle cx="60" cy="20" r="4" fill="#0f766e"/>
    </svg>`
  },
  van: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="42" width="92" height="44" rx="12" fill="#38bdf8"/>
      <rect x="22" y="50" width="24" height="18" rx="4" fill="#e0f2fe"/>
      <rect x="52" y="50" width="24" height="18" rx="4" fill="#e0f2fe"/>
      <rect x="82" y="50" width="18" height="18" rx="4" fill="#bae6fd"/>
      <rect x="14" y="72" width="92" height="6" fill="#0284c7"/>
      <circle cx="34" cy="88" r="12" fill="#1e293b"/><circle cx="34" cy="88" r="5" fill="#cbd5e1"/>
      <circle cx="84" cy="88" r="12" fill="#1e293b"/><circle cx="84" cy="88" r="5" fill="#cbd5e1"/>
    </svg>`
  },
  watch: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="10" width="32" height="100" rx="10" fill="#0f766e"/>
      <circle cx="60" cy="60" r="32" fill="#f59e0b"/>
      <circle cx="60" cy="60" r="25" fill="#ffffff"/>
      <line x1="60" y1="60" x2="60" y2="42" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="74" y2="66" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="3.5" fill="#1e293b"/>
    </svg>`
  },
  xylophone: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="42" width="88" height="8" rx="4" fill="#78350f"/>
      <rect x="16" y="74" width="88" height="8" rx="4" fill="#78350f"/>
      <rect x="20" y="24" width="14" height="76" rx="6" fill="#ef4444"/>
      <rect x="38" y="30" width="14" height="64" rx="6" fill="#f97316"/>
      <rect x="56" y="36" width="14" height="52" rx="6" fill="#facc15"/>
      <rect x="74" y="42" width="14" height="40" rx="6" fill="#22c55e"/>
      <rect x="92" y="47" width="12" height="30" rx="6" fill="#3b82f6"/>
    </svg>`
  },
  owl: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="66" rx="34" ry="38" fill="#92400e"/>
      <ellipse cx="60" cy="78" rx="22" ry="22" fill="#fde68a"/>
      <polygon points="34,36 44,20 52,36" fill="#78350f"/>
      <polygon points="86,36 76,20 68,36" fill="#78350f"/>
      <circle cx="46" cy="52" r="14" fill="#ffffff"/>
      <circle cx="74" cy="52" r="14" fill="#ffffff"/>
      <circle cx="47" cy="52" r="6" fill="#0f172a" class="anim-blink"/>
      <circle cx="73" cy="52" r="6" fill="#0f172a" class="anim-blink"/>
      <polygon points="54,60 66,60 60,72" fill="#f59e0b"/>
    </svg>`
  },
  drum: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <line x1="22" y1="22" x2="54" y2="46" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <circle cx="22" cy="22" r="6" fill="#fbbf24"/>
      <line x1="98" y1="22" x2="66" y2="46" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <circle cx="98" cy="22" r="6" fill="#fbbf24"/>
      <rect x="20" y="44" width="80" height="50" rx="8" fill="#ef4444"/>
      <polyline points="20,52 34,90 48,52 60,90 72,52 86,90 100,52" fill="none" stroke="#facc15" stroke-width="4"/>
      <ellipse cx="60" cy="44" rx="40" ry="12" fill="#fef3c7" stroke="#ca8a04" stroke-width="3"/>
    </svg>`
  },
  train: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="26" r="8" fill="#e2e8f0"/><circle cx="42" cy="18" r="10" fill="#cbd5e1"/>
      <rect x="22" y="34" width="14" height="22" rx="3" fill="#334155"/>
      <rect x="58" y="34" width="44" height="48" rx="6" fill="#ef4444"/>
      <rect x="66" y="42" width="24" height="20" rx="4" fill="#bae6fd"/>
      <rect x="16" y="54" width="48" height="28" rx="6" fill="#0284c7"/>
      <circle cx="30" cy="86" r="11" fill="#1e293b"/><circle cx="30" cy="86" r="4" fill="#facc15"/>
      <circle cx="62" cy="86" r="11" fill="#1e293b"/><circle cx="62" cy="86" r="4" fill="#facc15"/>
      <circle cx="90" cy="86" r="11" fill="#1e293b"/><circle cx="90" cy="86" r="4" fill="#facc15"/>
    </svg>`
  },
  watermelon: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 46 A48 48 0 0 0 108 46 Z" fill="#16a34a"/>
      <path d="M20 46 A40 40 0 0 0 100 46 Z" fill="#f43f5e"/>
      <g fill="#1e293b">
        <ellipse cx="42" cy="60" rx="3" ry="5"/><ellipse cx="60" cy="66" rx="3" ry="5"/>
        <ellipse cx="78" cy="60" rx="3" ry="5"/><ellipse cx="52" cy="54" rx="2.8" ry="4.5"/>
        <ellipse cx="68" cy="54" rx="2.8" ry="4.5"/>
      </g>
    </svg>`
  },
  duck: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="78" rx="36" ry="22" fill="#facc15"/>
      <circle cx="48" cy="44" r="21" fill="#fde047"/>
      <ellipse cx="26" cy="46" rx="11" ry="6" fill="#f97316"/>
      <circle cx="42" cy="39" r="3.8" fill="#1e293b" class="anim-blink"/>
      <path d="M56 76 Q74 66 84 78 Q70 90 56 76 Z" fill="#eab308"/>
    </svg>`
  },
  house: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="14,56 60,18 106,56" fill="#ef4444"/>
      <rect x="24" y="54" width="72" height="50" rx="4" fill="#fef3c7"/>
      <rect x="50" y="72" width="20" height="32" rx="4" fill="#92400e"/>
      <rect x="30" y="62" width="14" height="14" rx="2" fill="#7dd3fc"/>
      <rect x="76" y="62" width="14" height="14" rx="2" fill="#7dd3fc"/>
    </svg>`
  },
  star: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,12 74,42 108,46 82,69 89,102 60,86 31,102 38,69 12,46 46,42" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="56" r="4" fill="#78350f"/><circle cx="70" cy="56" r="4" fill="#78350f"/>
      <path d="M52 67 Q60 74 68 67" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  cloud: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="64" r="22" fill="#bae6fd"/>
      <circle cx="62" cy="48" r="26" fill="#e0f2fe"/>
      <circle cx="84" cy="64" r="20" fill="#bae6fd"/>
      <rect x="36" y="62" width="48" height="24" rx="12" fill="#e0f2fe"/>
      <ellipse cx="44" cy="98" rx="4" ry="8" fill="#38bdf8"/>
      <ellipse cx="64" cy="102" rx="4" ry="8" fill="#0284c7"/>
      <ellipse cx="82" cy="96" rx="4" ry="8" fill="#38bdf8"/>
    </svg>`
  },
  boat: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="56,16 56,66 94,66" fill="#fb7185"/>
      <polygon points="50,26 50,66 26,66" fill="#facc15"/>
      <line x1="53" y1="16" x2="53" y2="74" stroke="#78350f" stroke-width="4"/>
      <path d="M12 72 L108 72 L92 98 L28 98 Z" fill="#0284c7"/>
      <path d="M8 102 Q30 92 52 102 Q74 112 96 102 Q108 96 116 102" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  pineapple: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 36 L44 10 L58 24 L60 6 L64 24 L78 10 L60 36 Z" fill="#16a34a"/>
      <ellipse cx="60" cy="70" rx="28" ry="34" fill="#f59e0b"/>
      <path d="M40 52 L80 86 M40 86 L80 52 M36 68 L84 68" stroke="#fef08a" stroke-width="3" opacity="0.65"/>
    </svg>`
  },
  lemon: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="62" rx="40" ry="29" transform="rotate(-18 60 62)" fill="#facc15"/>
      <ellipse cx="52" cy="50" rx="14" ry="7" transform="rotate(-18 52 50)" fill="#fef9c3" opacity="0.7"/>
      <ellipse cx="88" cy="36" rx="12" ry="6" transform="rotate(-35 88 36)" fill="#22c55e"/>
    </svg>`
  },
  flag: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <line x1="26" y1="14" x2="26" y2="108" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
      <rect x="29" y="20" width="74" height="17" rx="2" fill="#f97316"/>
      <rect x="29" y="37" width="74" height="17" fill="#ffffff"/>
      <rect x="29" y="54" width="74" height="17" rx="2" fill="#16a34a"/>
      <circle cx="66" cy="45.5" r="6.5" fill="none" stroke="#1d4ed8" stroke-width="2"/>
    </svg>`
  },
  tomato: {
    anim: 'anim-bounce',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="66" r="36" fill="#ef4444"/>
      <polygon points="60,26 48,36 34,30 48,40 60,34 72,40 86,30 72,36" fill="#16a34a"/>
      <ellipse cx="44" cy="54" rx="7" ry="12" transform="rotate(-20 44 54)" fill="#fca5a5" opacity="0.6"/>
      <circle cx="48" cy="68" r="3.6" fill="#1e293b"/><circle cx="72" cy="68" r="3.6" fill="#1e293b"/>
      <path d="M52 78 Q60 85 68 78" stroke="#7f1d1d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  corn: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="56" rx="22" ry="38" fill="#facc15"/>
      <path d="M44 36 L76 36 M40 50 L80 50 M40 64 L80 64 M44 78 L76 78 M60 22 L60 86" stroke="#ca8a04" stroke-width="2" opacity="0.6"/>
      <path d="M60 100 C26 98 18 68 28 46 C42 62 50 78 60 100 Z" fill="#22c55e"/>
      <path d="M60 100 C94 98 102 68 92 46 C78 62 70 78 60 100 Z" fill="#16a34a"/>
    </svg>`
  },
  zebra: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="42" cy="24" rx="8" ry="16" transform="rotate(-14 42 24)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
      <ellipse cx="78" cy="24" rx="8" ry="16" transform="rotate(14 78 24)" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
      <ellipse cx="60" cy="64" rx="32" ry="36" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      <path d="M36 46 L52 50 M84 46 L68 50 M30 62 L46 62 M90 62 L74 62 M60 28 L60 44" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="84" rx="18" ry="13" fill="#334155"/>
      <circle cx="48" cy="58" r="4" fill="#0f172a"/><circle cx="72" cy="58" r="4" fill="#0f172a"/>
      <circle cx="53" cy="82" r="2.5" fill="#94a3b8"/><circle cx="67" cy="82" r="2.5" fill="#94a3b8"/>
    </svg>`
  },
  yak: {
    anim: 'anim-zoom',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 44 C12 36 16 14 34 22" stroke="#fef3c7" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M84 44 C108 36 104 14 86 22" stroke="#fef3c7" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="66" r="36" fill="#451a03"/>
      <path d="M34 50 Q60 34 86 50" stroke="#78350f" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="80" rx="18" ry="12" fill="#d97706"/>
      <circle cx="46" cy="62" r="4" fill="#ffffff"/><circle cx="46" cy="62" r="2" fill="#0f172a"/>
      <circle cx="74" cy="62" r="4" fill="#ffffff"/><circle cx="74" cy="62" r="2" fill="#0f172a"/>
    </svg>`
  },
  conch: {
    anim: 'anim-float',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 68 C22 36 52 20 82 28 C102 34 106 58 92 78 C78 96 42 96 22 68 Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
      <path d="M34 62 Q58 34 86 48 Q74 72 48 76 Q58 58 72 56" stroke="#fb923c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  book: {
    anim: 'anim-wiggle',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="76" height="82" rx="10" fill="#0f766e"/>
      <rect x="28" y="20" width="68" height="82" rx="6" fill="#38bdf8"/>
      <rect x="38" y="34" width="46" height="10" rx="4" fill="#fef08a"/>
      <rect x="38" y="52" width="36" height="6" rx="3" fill="#e0f2fe"/>
      <rect x="38" y="64" width="42" height="6" rx="3" fill="#e0f2fe"/>
      <rect x="20" y="88" width="76" height="10" rx="4" fill="#ffffff"/>
    </svg>`
  }
};

// Map emojis and keywords to custom animated SVG IDs
const EMOJI_TO_SVG = {
  '🍎': 'apple',
  '⚽': 'ball',
  '🐱': 'cat',
  '🐶': 'dog',
  '🐘': 'elephant',
  '🐟': 'fish',
  '🍇': 'grapes',
  '👒': 'hat',
  '🍦': 'icecream',
  '🏺': 'jug',
  '🪁': 'kite',
  '🦁': 'lion',
  '🥭': 'mango',
  '🪺': 'nest',
  '🍊': 'orange',
  '🦜': 'parrot',
  '👑': 'queen',
  '🐰': 'rabbit',
  '🐇': 'rabbit',
  '☀️': 'sun',
  '🐯': 'tiger',
  '☂️': 'umbrella',
  '🚐': 'van',
  '⌚': 'watch',
  '⏰': 'watch',
  '🎵': 'xylophone',
  '🐃': 'yak',
  '🦓': 'zebra',
  '🪷': 'lotus',
  '🦉': 'owl',
  '🥁': 'drum',
  '🚂': 'train',
  '🍉': 'watermelon',
  '🦆': 'duck',
  '🏠': 'house',
  '⭐': 'star',
  '✨': 'star',
  '☁️': 'cloud',
  '⛵': 'boat',
  '🚢': 'boat',
  '🍍': 'pineapple',
  '🍋': 'lemon',
  '🇮🇳': 'flag',
  '🍅': 'tomato',
  '🌽': 'corn',
  '🐚': 'conch',
  '📘': 'book',
  '📚': 'book'
};

const BADGE_PALETTES = [
  ['#fef3c7', '#f59e0b'],
  ['#e0f2fe', '#0284c7'],
  ['#dcfce7', '#16a34a'],
  ['#fce7f3', '#db2777'],
  ['#ffedd5', '#ea580c'],
  ['#f3e8ff', '#9333ea']
];

export function resolveIllustrationId(item) {
  if (item.svgIllustrationId && SVG_SCENES[item.svgIllustrationId]) {
    return item.svgIllustrationId;
  }
  const word = (item.englishMeaning || item.word || '').toLowerCase();
  if (word.includes('pomegranate')) return 'pomegranate';
  if (word.includes('apple')) return 'apple';
  if (word.includes('mango')) return 'mango';
  if (word.includes('lotus')) return 'lotus';
  if (word.includes('kite')) return 'kite';
  if (word.includes('umbrella')) return 'umbrella';
  if (word.includes('elephant')) return 'elephant';
  if (word.includes('rabbit')) return 'rabbit';
  if (word.includes('parrot')) return 'parrot';
  if (word.includes('owl')) return 'owl';
  if (word.includes('drum')) return 'drum';
  if (word.includes('train')) return 'train';
  if (word.includes('watermelon')) return 'watermelon';
  if (word.includes('duck')) return 'duck';
  if (word.includes('house') || word.includes('building')) return 'house';
  if (word.includes('watch') || word.includes('clock')) return 'watch';
  if (word.includes('fish')) return 'fish';
  if (word.includes('tiger')) return 'tiger';
  if (word.includes('lion')) return 'lion';
  if (word.includes('flag')) return 'flag';
  if (word.includes('tomato')) return 'tomato';
  if (word.includes('lemon')) return 'lemon';
  if (word.includes('pineapple')) return 'pineapple';
  if (word.includes('corn') || word.includes('maize')) return 'corn';
  if (word.includes('sun')) return 'sun';
  if (word.includes('cloud')) return 'cloud';
  if (word.includes('boat') || word.includes('ship')) return 'boat';
  if (word.includes('book') || word.includes('scholar')) return 'book';
  if (word.includes('conch')) return 'conch';
  return EMOJI_TO_SVG[item.icon] || null;
}

export function renderIllustrationHtml(item) {
  const id = resolveIllustrationId(item);
  if (id && SVG_SCENES[id]) {
    const scene = SVG_SCENES[id];
    return `<div class="${scene.anim}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${scene.svg}</div>`;
  }
  // Smooth animated illustrated badge fallback for rarer items
  const seed = (item.id || item.char || 'x').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const [bg, ring] = BADGE_PALETTES[seed % BADGE_PALETTES.length];
  const emoji = item.icon || '✨';
  return `<div class="anim-float" style="width:100%;height:100%;position:relative;display:flex;align-items:center;justify-content:center;">
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0;width:100%;height:100%;">
      <circle cx="60" cy="60" r="52" fill="${bg}" stroke="${ring}" stroke-width="5" stroke-dasharray="10 6" opacity="0.9"/>
      <circle cx="60" cy="60" r="40" fill="#ffffff" opacity="0.9"/>
      <circle cx="24" cy="24" r="5" fill="${ring}" opacity="0.6"/>
      <circle cx="96" cy="96" r="4" fill="${ring}" opacity="0.6"/>
      <circle cx="96" cy="26" r="3" fill="${ring}" opacity="0.45"/>
    </svg>
    <span style="position:relative;z-index:2;font-size:clamp(54px,12vw,84px);line-height:1;">${emoji}</span>
  </div>`;
}
