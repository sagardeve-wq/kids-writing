import en from './en.js';
import hi from './hi.js';
import mr from './mr.js';
import te from './te.js';
import ta from './ta.js';
import pa from './pa.js';
import gu from './gu.js';
import ml from './ml.js';
import ur from './ur.js';
import bn from './bn.js';

// Strictly 10 research-backed diaspora languages ordered by priority:
// Base (en, hi, mr) + Tier 1 (te, ta, pa, gu) + Tier 2 (ml, ur, bn)
export const LANGUAGES = {
  en,
  hi,
  mr,
  te,
  ta,
  pa,
  gu,
  ml,
  ur,
  bn
};

export const POPULAR_LANG_CODES = ['en', 'hi', 'mr', 'te', 'ta', 'pa', 'gu'];
export const MORE_LANG_CODES = ['ml', 'ur', 'bn'];
export const LANGUAGE_LIST = Object.values(LANGUAGES);
