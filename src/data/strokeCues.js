// Geometry-aware rhythmic 2–4 word Stroke Chants!
// Matches EVERY chant directly to the ACTUAL stroke shape/direction being drawn
// (zero mismatched generic "आधा गोला!" on straight lines!).
import { parsePathString } from '../utils/geometry.js';

export const EN_CAP_CUES = {
  A: ['Slide down left!', 'Slide down right!', 'Bridge across!'],
  B: ['Stick straight down!', 'Two round bumps!'],
  C: ['Curve like a moon!'],
  D: ['Stick straight down!', 'Big round belly!'],
  E: ['Stick straight down!', 'Top line across!', 'Middle line across!', 'Bottom line across!'],
  F: ['Stick straight down!', 'Top line across!', 'Middle line across!'],
  G: ['Big open curve,', 'tuck line in!'],
  H: ['Left stick down!', 'Right stick down!', 'Bridge in middle!'],
  I: ['Stick straight down!', 'Hat on top!', 'Shoes on bottom!'],
  J: ['Down and hook!', 'Hat on top!'],
  K: ['Stick straight down!', 'Kick in, kick out!'],
  L: ['Down, then slide right!'],
  M: ['Stick down!', 'Down, up, straight down!'],
  N: ['Stick down!', 'Slant down, straight up!'],
  O: ['Round from the top!'],
  P: ['Stick straight down!', 'Top round bump!'],
  Q: ['Round from the top!', 'Little tail out!'],
  R: ['Stick straight down!', 'Bump, then kick out!'],
  S: ['Curve left, curve right!'],
  T: ['Stick straight down!', 'Roof across top!'],
  U: ['Down, scoop, straight up!'],
  V: ['Slide down, slide up!'],
  W: ['Down, up, down, up!'],
  X: ['Slide down right!', 'Cross down left!'],
  Y: ['Little V on top!', 'Stick straight down!'],
  Z: ['Across, slant, across!']
};

export const EN_SMALL_CUES = {
  a: ['Magic c, up, down!'],
  b: ['Down, bounce, round belly!'],
  c: ['Little curved moon!'],
  d: ['Magic c, tall up, down!'],
  e: ['Across, loop around!'],
  f: ['Hook down tall!', 'Cross the middle!'],
  g: ['Magic c, dive, hook!'],
  h: ['Down, bounce, one hump!'],
  i: ['Short stick down!', 'Boop a dot!'],
  j: ['Down and hook!', 'Boop a dot!'],
  k: ['Tall stick down!', 'Kick in, kick out!'],
  l: ['Tall straight stick!'],
  m: ['Down, hump, and hump!'],
  n: ['Down, bounce, one hump!'],
  o: ['Little round wheel!'],
  p: ['Dive down, bounce belly!'],
  q: ['Magic c, dive straight!'],
  r: ['Down, bounce, little wave!'],
  s: ['Tiny wiggly snake!'],
  t: ['Down and curl!', 'Little cross bar!'],
  u: ['Down, scoop, back down!'],
  v: ['Slide down, slide up!'],
  w: ['Down, up, down, up!'],
  x: ['Criss!', 'Cross!'],
  y: ['Little slide down!', 'Big slide down!'],
  z: ['Across, zip, across!']
};

export const EN_DIGIT_CUES = {
  '0': ['Round from the top!'],
  '1': ['Straight down like stick!'],
  '2': ['Duck curve, zip across!'],
  '3': ['Hop one, hop two!'],
  '4': ['Down and across!', 'Tall stick down!'],
  '5': ['Down, round belly!', 'Hat on top!'],
  '6': ['Slide down, curl snail!'],
  '7': ['Across, zip down!'],
  '8': ['Make an S, close!'],
  '9': ['Balloon, straight stick down!']
};

export const HI_DIGIT_CUES = {
  '०': ['गोल-गोल पहिया!'],
  '१': ['गोल घूमो, नीचे!'],
  '२': ['घूमो, गाँठ, नीचे!'],
  '३': ['दो गोल, पूँछ नीचे!'],
  '४': ['नीचे, गाँठ, ऊपर!'],
  '५': ['नीचे घूमे, सीधी लकीर!'],
  '६': ['दो मोड़, ऊपर जाओ!'],
  '७': ['घूमो, नीचे मोड़ो!'],
  '८': ['तिरछी लाइन, मुड़ो!'],
  '९': ['छोटा गोला, नीचे डंडी!']
};

export const MR_DIGIT_CUES = {
  '०': ['गोल-गोल चाक!'],
  '१': ['गोल वळून खाली!'],
  '२': ['वळून गाठ, खाली!'],
  '३': ['दोन वळणे, शेपटी खाली!'],
  '४': ['गाठ बांधून वर जा!'],
  '५': ['खाली वाका, सरळ रेष!'],
  '६': ['दोन वाक, वरती!'],
  '७': ['वळून खाली वाका!'],
  '८': ['तिरपी रेष, वळण!'],
  '९': ['छोटा गोल, खाली रेष!']
};

export const UR_DIGIT_CUES = {
  '۰': ['چھوٹا نقطہ!'],
  '۱': ['سیدھا نیچے!'],
  '۲': ['اوپر مڑو!', 'سیدھا نیچے!'],
  '۳': ['دو دندانے!', 'سیدھا نیچے!'],
  '۴': ['نیچے گھماؤ!'],
  '۵': ['گول بنائیں!'],
  '۶': ['دائیں مڑو!', 'سیدھا نیچے!'],
  '۷': ['نیچے، پھر اوپر!'],
  '۸': ['اوپر، پھر نیچے!'],
  '۹': ['گول، نیچے ڈنڈی!']
};

export const LETTER_MNEMONIC_IDS = {
  A: 'tent', M: 'mountains_m', W: 'waves_w', O: 'circle_o', o: 'circle_o',
  C: 'moon_c', c: 'moon_c', S: 'snake', s: 'snake', Z: 'zigzag_z', z: 'zigzag_z'
};

// Analyze actual SVG path geometry to emit an ACCURATE 2-4 word chant matching what the pencil draws!
function analyzeStrokeShape(d) {
  if (typeof d !== 'string') return 'curve';
  if (d.indexOf('DOT') === 0) return 'dot';
  const { points } = parsePathString(d);
  if (points.length < 2) return 'dot';
  let minX = 999, maxX = -999, minY = 999, maxY = -999;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const w = maxX - minX;
  const h = maxY - minY;
  const dx = points[points.length - 1].x - points[0].x;
  const dy = points[points.length - 1].y - points[0].y;
  const straightLen = Math.hypot(dx, dy);

  if (h < 8 && w > 18 && maxY <= 34) return 'roof';
  if (h >= 8 && h <= 18 && w >= 18 && w <= 38 && maxY <= 38 && points.length >= 3) {
    const mid = points[Math.floor(points.length / 2)];
    if (mid.y > points[0].y + 2 && mid.y > points[points.length - 1].y + 2) return 'tick';
  }
  if (h < 9 && w > 12) return dx >= 0 ? 'across_r' : 'across_l';
  if (w < 9 && h > 16) return dy >= 0 ? 'down' : 'up';
  if (straightLen < Math.max(4, Math.min(w, h) * 0.35) && w >= 8 && h >= 8) return 'loop';
  if (dx < -16 && Math.abs(dy) < 28) return 'rtl_sweep';
  return 'curve';
}

const CUE_DICT = {
  hi: {
    dot: 'बिंदी लगाओ!',
    roof: 'ऊपर छत बनाओ!',
    tick: 'ऊपर निशान!',
    across_r: 'आड़ी लकीर खींचो!',
    across_l: 'पीछे आओ!',
    down: 'सीधी डंडी नीचे!',
    up: 'ऊपर जाओ!',
    loop: 'पूरा गोला बनाओ!',
    rtl_sweep: 'घुमाकर लाओ!',
    curve: 'प्यारा वक्र घुमाओ!'
  },
  mr: {
    dot: 'टिंब द्या!',
    roof: 'डोक्यावर रेष!',
    tick: 'वरती खूण!',
    across_r: 'आडवी रेष ओढा!',
    across_l: 'मागे या!',
    down: 'सरळ रेष खाली!',
    up: 'वर जा!',
    loop: 'पूर्ण गोल फिरवा!',
    rtl_sweep: 'वळवून आणा!',
    curve: 'छान वळण घ्या!'
  },
  ur: {
    dot: 'نقطہ لگائیں!',
    roof: 'اوپر مد لگائیں!',
    tick: 'اوپر نشان!',
    across_r: 'بائیں سے دائیں!',
    across_l: 'دائیں سے بائیں!',
    down: 'سیدھا نیچے!',
    up: 'اوپر جائیں!',
    loop: 'گول گھمائیں!',
    rtl_sweep: 'دائیں سے بائیں!',
    curve: 'نرم گولائی!'
  },
  en: {
    dot: 'Boop a dot!',
    roof: 'Top bar across!',
    tick: 'Top tick check!',
    across_r: 'Slide right!',
    across_l: 'Slide left!',
    down: 'Straight down!',
    up: 'Go straight up!',
    loop: 'Go all around!',
    rtl_sweep: 'Curve left!',
    curve: 'Smooth curve!'
  }
};

export function getStrokeCuesForItem(item, langCode) {
  if (item.num) {
    const digits = Array.from(String(item.char));
    const cues = [];
    digits.forEach((d, idx) => {
      if (digits.length === 2) {
        cues.push(idx === 0 ? `Left box: ${item.intlDigit[0]}!` : `Right box: ${item.intlDigit[1]}!`);
      } else if (langCode === 'en') {
        cues.push(...(EN_DIGIT_CUES[d] || ['Trace smoothly!']));
      } else if (langCode === 'hi') {
        cues.push(...(HI_DIGIT_CUES[d] || ['गोल घूमो!']));
      } else if (langCode === 'mr') {
        cues.push(...(MR_DIGIT_CUES[d] || ['हळूच काढा!']));
      } else if (langCode === 'ur') {
        cues.push(...(UR_DIGIT_CUES[d] || ['اوپر سے نیچے!']));
      } else {
        cues.push(EN_DIGIT_CUES[item.intlDigit]?.[0] || `Write ${item.char}!`);
      }
    });
    return cues;
  }

  if (langCode === 'en') {
    if (item.category === 'ABC') return EN_CAP_CUES[item.char] || ['Start at top!'];
    if (item.category === 'abc') return EN_SMALL_CUES[item.char] || ['Start gently!'];
  }

  // Geometry-aware cues strictly matching every actual stroke!
  const dict = CUE_DICT[langCode] || CUE_DICT.en;
  if (Array.isArray(item.strokes) && item.strokes.length > 0) {
    return item.strokes.map((d, idx) => {
      const shape = analyzeStrokeShape(d);
      // Force authentic final headline/matra cue for Hindi/Marathi/Punjabi/Bengali top line
      if (['hi', 'mr', 'pa', 'bn'].includes(langCode) && idx === item.strokes.length - 1 && shape === 'roof') {
        return dict.roof;
      }
      if (langCode === 'te' && shape === 'tick') {
        return dict.tick;
      }
      return dict[shape] || dict.curve;
    });
  }

  if (langCode === 'bn' || langCode === 'pa') {
    return ['Draw left-to-right!', 'Follow curve!', 'Top bar last!'];
  }
  return ['Start here!', 'Follow curve!', 'Finish nicely!'];
}

export function getAirWriteCheer(langCode, childName) {
  const nm = childName || 'Champ';
  if (langCode === 'hi') return `अब हवा में लिखो, ${nm}!`;
  if (langCode === 'mr') return `आता हवेत लिही, ${nm}!`;
  if (langCode === 'ur') return `اب ہوا میں لکھیں، ${nm}!`;
  return `Your turn to air-write, ${nm}!`;
}
