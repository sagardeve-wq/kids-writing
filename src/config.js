export const APP_CONFIG = {
  APP_NAME: 'Bharat Kids Notebook',
  APP_SUBTITLE: 'Learn & Write • Ages 2–4',
  FREE_LIMIT: 5,
  GUMROAD_URL: 'https://9240450878730.gumroad.com/l/lwsxr',
  PRICE_LABEL: '$19',
  GA_MEASUREMENT_ID: 'G-S7S7DF67X3',
  OG_URL: 'https://kids-writings.vercel.app/',
  // Existing Gumroad encoded unlock digests from index_4.html (no plaintext codes in source)
  UNLOCK_DIGESTS: [
    '11131e09686a686c',
    '091b1d1b086b63',
    '14081311130e',
    '0d08130e1f0a0815',
    '080f0e0c13686a686c'
  ],
  // Optional SHA-256 hex hashes for future custom unlock codes
  UNLOCK_HASHES: []
};

export const CONTACT_INFO = {
  name: 'Sagar Deve',
  initials: 'SD',
  role: 'Kids Educational App & Web Developer',
  phoneDisplay: '+91 9850539500',
  phoneRaw: '919850539500',
  email: 'sagardeve@gmail.com',
  projectChips: [
    'Kids Educational Game',
    'School White-Label App',
    'Business Website',
    'Custom Web App'
  ]
};

export const NUMBER_CHUNKS = [
  { key: 'n1_5', label: '1–5 ★', start: 1, end: 5, isStarter: true },
  { key: 'n1_10', label: '1–10', start: 1, end: 10 },
  { key: 'n11_20', label: '11–20', start: 11, end: 20 },
  { key: 'n21_30', label: '21–30', start: 21, end: 30 },
  { key: 'n31_40', label: '31–40', start: 31, end: 40 },
  { key: 'n41_50', label: '41–50', start: 41, end: 50 }
];

export const CRAYON_COLORS = [
  { value: '#ef4444', label: 'Red' },
  { value: '#2563eb', label: 'Blue' },
  { value: '#16a34a', label: 'Green' },
  { value: '#9333ea', label: 'Purple' },
  { value: '#f97316', label: 'Orange' },
  { value: 'rainbow', label: 'Rainbow Magic' }
];

export const APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" style="width:100%;height:100%;display:block">
  <defs>
    <linearGradient id="bknIconGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fbbf24"/>
      <stop offset="55%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#0f766e"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#bknIconGrad)"/>
  <rect x="22" y="18" width="84" height="92" rx="14" fill="#fffdf7" stroke="#ffffff" stroke-width="4"/>
  <line x1="38" y1="18" x2="38" y2="110" stroke="#fca5a5" stroke-width="3"/>
  <line x1="22" y1="42" x2="106" y2="42" stroke="#93c5fd" stroke-width="2.5"/>
  <line x1="22" y1="64" x2="106" y2="64" stroke="#93c5fd" stroke-width="2.5"/>
  <line x1="22" y1="86" x2="106" y2="86" stroke="#fca5a5" stroke-width="2.5"/>
  <path d="M44 84 Q60 36 86 80" fill="none" stroke="#ec4899" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 11"/>
  <g transform="translate(74,40) rotate(32)">
    <rect x="0" y="0" width="16" height="36" rx="3" fill="#f59e0b" stroke="#1e293b" stroke-width="2.5"/>
    <rect x="0" y="-8" width="16" height="10" rx="3" fill="#f472b6" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="0,36 16,36 8,50" fill="#fde68a" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="5,45 11,45 8,50" fill="#1e293b"/>
  </g>
  <polygon points="28,28 30,33 35,33 31,36 32,41 28,38 24,41 25,36 21,33 26,33" fill="#facc15"/>
  <polygon points="98,24 100,28 104,28 101,31 102,35 98,32 94,35 95,31 92,28 96,28" fill="#facc15"/>
</svg>`;
