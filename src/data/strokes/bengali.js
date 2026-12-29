// Natural Bengali (বর্ণমালা) handwriting stroke order:
// - Flowing left-to-right curves drawn FIRST, vertical stem top-to-bottom
// - Matra (মাত্রা / top horizontal bar at y=28) drawn LAST on full-matra letters
// - Partial matra (right segment only) on খ, গ, থ, ধ, ণ, প, শ
// - Open-top (no matra) on ঋ, এ, ঐ, ও, ঔ, ঙ, ঞ
// - Nukta dots (ড়, ঢ়, য়, র) drawn LAST

const BN_MATRA_FULL = 'M 18 28 L 82 28';
const BN_MATRA_RIGHT = 'M 54 28 L 84 28';

const BN_A_BODY = [
  'M 36 44 C 24 44 26 30 38 32 C 50 34 52 54 36 62 C 26 66 26 76 42 74 C 52 72 56 62 56 50 L 68 58',
  'M 68 28 L 68 76'
];
const BN_I_BODY = [
  'M 36 44 C 24 44 26 30 40 32 C 56 34 58 54 40 62 C 30 66 36 74 52 74 L 68 84'
];
const BN_U_BODY = [
  'M 32 28 L 32 54 C 32 74 64 74 64 52 C 64 42 52 40 50 48'
];
const BN_E_BODY = [
  'M 38 40 C 26 40 28 24 42 28 C 56 32 52 62 32 66 C 42 76 62 78 72 68 L 72 28'
];
const BN_O_BODY = [
  'M 34 40 C 30 28 56 26 56 42 C 56 52 42 54 36 52 C 56 52 68 62 60 72 C 50 82 24 76 26 58 C 28 48 40 48 46 56'
];
const BN_BA_BODY = [
  'M 64 38 L 28 58 L 64 72',
  'M 64 28 L 64 76'
];
const BN_DA_BODY = [
  'M 32 28 L 32 56 C 32 76 66 76 66 52 C 66 42 52 44 50 54'
];
const BN_DHA_BODY = [
  'M 32 28 L 32 56 C 32 76 68 76 68 54 C 68 44 52 46 54 58 C 56 66 64 64 64 56'
];
const BN_YA_BODY = [
  'M 28 38 C 38 30 48 40 40 52 C 30 62 42 74 66 62',
  'M 66 28 L 66 76'
];

export const BN_STROKES = {
  // স্বরবর্ণ (11)
  'অ': [...BN_A_BODY, BN_MATRA_FULL],
  'আ': [...BN_A_BODY, 'M 80 28 L 80 76', 'M 18 28 L 86 28'],
  'ই': [...BN_I_BODY, 'M 48 28 C 44 12 66 8 72 20', BN_MATRA_FULL],
  'ঈ': [...BN_I_BODY, 'M 46 28 C 44 12 62 8 68 18 C 72 10 80 14 78 24', BN_MATRA_FULL],
  'উ': [...BN_U_BODY, 'M 44 28 C 40 12 62 10 66 20', BN_MATRA_FULL],
  'ঊ': [...BN_U_BODY, 'M 64 52 C 76 48 80 64 68 70', 'M 44 28 C 40 12 62 10 66 20', BN_MATRA_FULL],
  'ঋ': [
    'M 46 42 L 24 56 L 46 68',
    'M 46 28 L 46 76',
    'M 46 44 C 58 30 78 36 74 52 C 70 64 58 64 64 74 C 68 80 76 76 78 68'
  ],
  'এ': [...BN_E_BODY],
  'ঐ': [...BN_E_BODY, 'M 54 28 C 48 10 70 8 76 22'],
  'ও': [...BN_O_BODY],
  'ঔ': [...BN_O_BODY, 'M 52 28 C 46 10 70 8 76 22'],

  // ব্যঞ্জনবর্ণ (35)
  'ক': [
    'M 52 38 L 24 56 L 52 70',
    'M 52 28 L 52 76',
    'M 52 50 C 64 38 78 44 74 60 C 72 68 62 68 58 60',
    BN_MATRA_FULL
  ],
  'খ': [
    'M 34 38 C 26 32 34 24 44 30 C 50 36 38 48 30 56 C 24 64 36 76 54 70 C 62 68 66 60 68 52',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'গ': [
    'M 32 38 C 48 32 48 52 32 56 C 26 58 28 70 42 70 C 52 70 60 64 68 54',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'ঘ': [
    'M 30 34 C 46 30 48 48 32 56 C 24 62 36 74 66 66',
    'M 66 28 L 66 76',
    BN_MATRA_FULL
  ],
  'ঙ': [
    'M 56 36 C 42 26 26 42 36 58 C 44 70 64 66 62 52 C 60 44 48 44 46 54 C 44 68 58 80 74 72'
  ],
  'চ': [
    'M 30 28 L 30 62 C 30 78 68 74 66 56 C 64 46 46 48 30 54',
    BN_MATRA_FULL
  ],
  'ছ': [
    'M 30 28 L 30 56 C 30 70 52 70 52 54 C 52 44 40 44 38 54',
    'M 52 54 C 70 52 76 68 58 76 C 46 80 34 78 28 70',
    BN_MATRA_FULL
  ],
  'জ': [
    'M 30 28 L 30 52 C 30 70 58 72 60 54 C 60 42 46 42 44 52 C 44 68 62 80 76 70',
    BN_MATRA_FULL
  ],
  'ঝ': [
    'M 50 38 L 24 56 L 50 70',
    'M 50 28 L 50 76',
    'M 50 54 L 68 42 L 74 60 L 66 72',
    BN_MATRA_FULL
  ],
  'ঞ': [
    'M 38 40 C 26 40 28 24 42 28 C 56 32 52 62 32 66 C 40 76 58 76 64 64',
    'M 54 44 C 68 38 78 52 72 68 C 68 76 58 76 54 68'
  ],
  'ট': [
    'M 36 28 L 36 56 C 36 74 68 74 66 54 C 64 44 50 46 48 56',
    'M 48 28 C 44 12 64 10 68 22',
    BN_MATRA_FULL
  ],
  'ঠ': [
    'M 52 28 L 52 42 C 28 42 26 74 52 74 C 76 74 74 42 52 42',
    'M 48 28 C 44 12 64 10 68 22',
    BN_MATRA_FULL
  ],
  'ড': [...BN_DA_BODY, BN_MATRA_FULL],
  'ঢ': [...BN_DHA_BODY, BN_MATRA_FULL],
  'ণ': [
    'M 36 42 C 24 42 24 62 38 62 C 50 62 48 42 36 42',
    'M 44 40 C 56 32 68 40 68 56',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'ত': [
    'M 40 44 C 30 44 32 32 46 34 C 68 38 70 72 44 74 C 28 74 24 60 28 48',
    BN_MATRA_FULL
  ],
  'থ': [
    'M 36 40 C 26 32 36 24 46 30 C 52 36 40 48 32 56 C 26 66 38 76 58 70 C 64 68 68 60 68 52',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'দ': [
    'M 32 28 L 32 58 L 66 44 C 50 56 46 70 64 82',
    BN_MATRA_FULL
  ],
  'ধ': [
    'M 66 36 L 28 54 L 66 70',
    'M 66 28 L 66 76',
    BN_MATRA_RIGHT
  ],
  'ন': [
    'M 38 48 C 44 56 40 66 30 64 C 22 62 22 48 34 48 L 68 48',
    'M 68 28 L 68 76',
    BN_MATRA_FULL
  ],
  'প': [
    'M 28 38 C 44 30 48 48 32 56 C 26 62 36 74 56 70 C 64 68 68 60 68 52',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'ফ': [
    'M 52 38 L 24 54 L 52 68',
    'M 52 28 L 52 76',
    'M 52 50 C 64 40 78 46 74 60 C 72 68 62 68 58 60',
    BN_MATRA_FULL
  ],
  'ব': [...BN_BA_BODY, BN_MATRA_FULL],
  'ভ': [
    'M 42 44 C 32 44 34 32 48 34 C 68 38 72 68 48 74 C 30 78 24 62 30 48',
    'M 38 66 C 48 74 62 78 72 72',
    BN_MATRA_FULL
  ],
  'ম': [
    'M 34 28 L 34 62 C 34 74 22 72 22 60 C 22 52 34 52 68 58',
    'M 68 28 L 68 76',
    BN_MATRA_FULL
  ],
  'য': [...BN_YA_BODY, BN_MATRA_FULL],
  'র': [...BN_BA_BODY, BN_MATRA_FULL, 'DOT 52 84'],
  'ল': [
    'M 32 72 C 20 62 24 44 38 46 C 48 48 48 60 40 62 C 48 48 58 44 68 52',
    'M 68 28 L 68 76',
    BN_MATRA_FULL
  ],
  'শ': [
    'M 28 38 C 36 28 46 38 38 50 C 30 58 24 50 32 44 C 42 36 52 44 46 58 C 42 66 56 68 68 54',
    'M 68 28 L 68 76',
    BN_MATRA_RIGHT
  ],
  'ষ': [...BN_YA_BODY, 'M 36 44 L 62 60', BN_MATRA_FULL],
  'স': [
    'M 32 36 C 46 30 48 48 32 56 C 24 62 32 74 50 68',
    'M 42 54 L 68 54',
    'M 68 28 L 68 76',
    BN_MATRA_FULL
  ],
  'হ': [
    'M 34 40 C 34 28 60 28 60 44 C 60 56 42 58 34 56 C 46 62 56 72 68 82',
    BN_MATRA_FULL
  ],
  'ড়': [...BN_DA_BODY, BN_MATRA_FULL, 'DOT 48 84'],
  'ঢ়': [...BN_DHA_BODY, BN_MATRA_FULL, 'DOT 48 84'],
  'য়': [...BN_YA_BODY, BN_MATRA_FULL, 'DOT 50 84']
};
