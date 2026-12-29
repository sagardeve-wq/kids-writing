// Natural right-to-left (RTL) Perso-Arabic Naskh handwriting stroke paths for Urdu
// All main body strokes flow RIGHT -> LEFT (top-to-bottom where appropriate);
// dots, madda, toe marks, and kaf/gaf slashes are drawn LAST.

const BOAT_WIDE = 'M 80 48 C 80 70 20 70 20 48';
const JIM_BODY = 'M 34 38 C 44 26 70 28 72 38 C 50 42 30 56 36 74 C 42 88 68 88 74 74';
const DAL_BODY = 'M 40 32 C 62 36 70 60 44 70 L 30 70';
const RA_BODY = 'M 64 38 C 66 60 52 76 30 78';
const SIN_BODY = 'M 82 44 C 82 60 68 60 68 46 C 68 60 54 60 54 46 C 54 64 40 82 24 72 C 18 68 18 56 22 50';
const SAD_BODY = 'M 54 54 C 58 34 84 36 82 52 C 78 62 56 62 52 54 C 48 68 38 82 22 72 C 16 66 18 54 22 48';
const TOY_BODY = ['M 44 18 L 44 68', 'M 44 50 C 56 36 80 42 74 58 C 68 70 42 68 24 68'];
const AIN_BODY = 'M 68 30 C 48 24 38 40 56 48 C 34 52 28 74 48 82 C 64 88 76 80 78 72';
const FA_LOOP = 'M 72 48 C 62 48 60 30 74 30 C 84 30 84 46 74 56 C 62 68 24 68 20 52';
const QAF_BODY = 'M 68 42 C 58 42 56 24 68 24 C 78 24 78 44 66 62 C 54 80 28 80 26 56';
const KAF_BODY = ['M 76 36 L 76 62 C 76 70 24 70 24 54', 'M 78 18 L 54 34'];
const LAM_BODY = 'M 68 18 L 68 58 C 68 82 32 82 30 56';
const MIM_BODY = 'M 66 42 C 54 32 46 50 62 54 C 74 56 76 46 66 42 C 48 48 34 62 34 84';
const NOON_BODY = 'M 74 40 C 74 82 26 82 26 42';

export const UR_STROKES = {
  'ا': ['M 50 20 L 50 76'],
  'آ': ['M 50 30 L 50 78', 'M 68 18 Q 58 28 50 20 Q 42 12 32 22'],
  'ب': [BOAT_WIDE, 'DOT 50 78'],
  'پ': [BOAT_WIDE, 'DOT 58 76', 'DOT 42 76', 'DOT 50 86'],
  'ت': [BOAT_WIDE, 'DOT 58 36', 'DOT 42 36'],
  'ٹ': [BOAT_WIDE, 'M 46 20 L 46 34 C 52 28 60 32 54 38 L 42 38'],
  'ث': [BOAT_WIDE, 'DOT 58 38', 'DOT 42 38', 'DOT 50 26'],
  'ج': [JIM_BODY, 'DOT 54 62'],
  'چ': [JIM_BODY, 'DOT 62 60', 'DOT 48 60', 'DOT 55 72'],
  'ح': [JIM_BODY],
  'خ': [JIM_BODY, 'DOT 54 18'],
  'د': [DAL_BODY],
  'ڈ': [DAL_BODY, 'M 46 18 L 46 28 C 52 22 60 26 54 30 L 42 30'],
  'ذ': [DAL_BODY, 'DOT 50 20'],
  'ر': [RA_BODY],
  'ڑ': [RA_BODY, 'M 54 18 L 54 28 C 60 22 68 26 62 30 L 50 30'],
  'ز': [RA_BODY, 'DOT 58 24'],
  'ژ': [RA_BODY, 'DOT 66 28', 'DOT 50 28', 'DOT 58 18'],
  'س': [SIN_BODY],
  'ش': [SIN_BODY, 'DOT 74 34', 'DOT 58 34', 'DOT 66 22'],
  'ص': [SAD_BODY],
  'ض': [SAD_BODY, 'DOT 66 26'],
  'ط': TOY_BODY,
  'ظ': [...TOY_BODY, 'DOT 68 28'],
  'ع': [AIN_BODY],
  'غ': [AIN_BODY, 'DOT 56 18'],
  'ف': [FA_LOOP, 'DOT 72 18'],
  'ق': [QAF_BODY, 'DOT 72 16', 'DOT 56 16'],
  'ک': KAF_BODY,
  'گ': [...KAF_BODY, 'M 80 10 L 56 26'],
  'ل': [LAM_BODY],
  'م': [MIM_BODY],
  'ن': [NOON_BODY, 'DOT 50 48'],
  'ں': [NOON_BODY],
  'و': ['M 60 44 C 46 44 46 26 60 26 C 72 26 70 48 56 64 C 44 76 32 80 24 76'],
  'ہ': ['M 50 28 C 28 32 24 74 50 74 C 76 74 72 32 50 28'],
  'ء': ['M 60 36 C 44 26 36 42 54 48 C 46 58 36 62 30 62'],
  'ی': ['M 66 28 C 42 28 40 50 62 50 C 76 50 68 78 44 82 C 26 84 20 68 28 54'],
  'ے': ['M 72 30 C 56 36 52 50 70 54 L 30 62 C 22 64 24 74 44 74 L 78 72']
};
