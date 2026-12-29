import { NUMBER_CHUNKS } from '../../config.js';
import { NUM_WORDS_50, toNativeNumeral, COUNT_ICONS } from '../numWords.js';
import { getStrokeCuesForItem, LETTER_MNEMONIC_IDS } from '../strokeCues.js';
import { NUMBER_MNEMONIC_TIPS } from '../../components/mnemonicShapes.js';

export function buildNumberChunksForLang(lang, digitStrokesMap, connectWord = '') {
  const words = NUM_WORDS_50[lang] || NUM_WORDS_50.en;
  const result = {};

  // Build canonical 1..50 items once so n1_5 reuses exact 1..5 objects (shared stars & no duplicate IDs)
  const all50 = [];
  for (let n = 1; n <= 50; n++) {
    const [word, phonetic] = words[n - 1];
    const nativeNum = toNativeNumeral(lang, n);
    const icon = COUNT_ICONS[(n - 1) % COUNT_ICONS.length];
    const isEn = lang === 'en';
    const charDigits = Array.from(nativeNum);
    const strokeSeq = charDigits.map(
      (d) => digitStrokesMap[d] || digitStrokesMap[Object.keys(digitStrokesMap)[0]]
    );
    const displayLine = isEn
      ? `${n} • ${word}`
      : `${nativeNum} • ${n} • ${word} • ${phonetic}`;

    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const mnemonicShapeId = n <= 9 ? `digit_${n}` : `digit_${ones}`;
    const mnemonicTip = n <= 9
      ? NUMBER_MNEMONIC_TIPS[String(n)]
      : `${tens} group${tens > 1 ? 's' : ''} of 10${ones ? ` + ${ones}` : ''}!`;

    const draft = {
      id: `${lang}-num-${n}`,
      char: nativeNum,
      num: n,
      intlDigit: String(n),
      group: n <= 10 ? '1–10' : n <= 20 ? '11–20' : n <= 30 ? '21–30' : n <= 40 ? '31–40' : '41–50',
      category: n <= 10 ? 'n1_10' : n <= 20 ? 'n11_20' : n <= 30 ? 'n21_30' : n <= 40 ? 'n31_40' : 'n41_50',
      word,
      englishMeaning: String(n),
      phonetic,
      hint: isEn ? word : `${n} • ${phonetic}`,
      icon,
      svgIllustrationId: null,
      mnemonicShapeId,
      mnemonicTip,
      title: displayLine,
      spokenLabel: isEn ? `Number ${n}` : word,
      extraPhrase: isEn ? `${n}! ${word}!` : `${word}`,
      ttsText: isEn ? `${n}! ${word}!` : `${word}`,
      fallbackTtsText: `${n}, ${phonetic}`,
      promptSpeech: isEn ? `${connectWord ? connectWord + ' ' : ''}number ${n}!` : word,
      guideType: 'bezier',
      strokes: strokeSeq[0] || [],
      digitStrokes: digitStrokesMap
    };
    draft.strokeCues = getStrokeCuesForItem(draft, lang);
    all50.push(draft);
  }

  NUMBER_CHUNKS.forEach((chunk) => {
    result[chunk.key] = all50.slice(chunk.start - 1, chunk.end);
  });

  return result;
}

export function buildIndicLetterItems({
  lang,
  category,
  rows,
  strokeMap = null,
  guideType = 'glyph-fallback',
  connector = ''
}) {
  return rows.map((r) => {
    const char = r[0];
    const word = r[1];
    const icon = r[2];
    const phonetic = r[3];
    const englishMeaning = r[4] || word;
    const varga = r[5] || '';
    const svgIllustrationId = r[6] || null;
    const isBlank = char === word;
    const title = isBlank ? `${char} (${phonetic})` : `${char} • ${word} (${phonetic})`;
    const phrase = isBlank ? char : connector ? `${char} ${connector} ${word}` : `${char} ${word}`;

    const strokes = strokeMap && strokeMap[char] ? strokeMap[char] : null;
    const isDeva = lang === 'hi' || lang === 'mr';
    const isHeadline = lang === 'pa' || lang === 'bn';
    const isUr = lang === 'ur';
    let mnemonicShapeId = LETTER_MNEMONIC_IDS[char] || null;
    let mnemonicTip = 'Watch the pencil path!';
    if (isDeva) {
      mnemonicShapeId = 'dev_roof';
      mnemonicTip = lang === 'hi' ? 'ऊपर की छत आख़िर में बनाओ!' : 'डोक्यावरची रेष शेवटी काढा!';
    } else if (isHeadline) {
      const hasRoofBar = Array.isArray(strokes) && strokes.some((d) => typeof d === 'string' && d.includes('28 L') && d.endsWith('28'));
      const endsWithDot = Array.isArray(strokes) && typeof strokes[strokes.length - 1] === 'string' && strokes[strokes.length - 1].startsWith('DOT');
      if (hasRoofBar) {
        mnemonicShapeId = 'dev_roof';
        if (lang === 'bn' && endsWithDot) {
          mnemonicTip = 'Matra top line, then dot last!';
        } else {
          mnemonicTip = lang === 'pa'
            ? 'Draw curves first — top line last!'
            : 'Draw curves first — matra top line last!';
        }
      } else {
        mnemonicShapeId = 'smooth_coil';
        mnemonicTip = lang === 'pa'
          ? 'Open top — smooth curves, no full bar!'
          : 'Open top — flow smoothly left to right!';
      }
    } else if (lang === 'gu') {
      mnemonicShapeId = 'smooth_coil';
      mnemonicTip = 'No top line — flow in smooth curves!';
    } else if (lang === 'te') {
      const last = strokes && strokes[strokes.length - 1];
      const hasTick = typeof last === 'string' && (last.startsWith('M 34 26') || last.startsWith('M 28 28') || last.startsWith('M 52 24'));
      if (hasTick) {
        mnemonicShapeId = 'te_tick';
        mnemonicTip = 'Round loop first — top tick last!';
      } else {
        mnemonicShapeId = 'smooth_coil';
        mnemonicTip = 'Flow in smooth rounded loops!';
      }
    } else if (lang === 'ta' || lang === 'ml') {
      mnemonicShapeId = 'smooth_coil';
      mnemonicTip = 'Start at the inner eye, glide smoothly!';
    } else if (isUr) {
      mnemonicShapeId = 'rtl_flow';
      mnemonicTip = 'Write right to left!';
    }

    const item = {
      id: `${lang}-${category}-${char}`,
      char,
      group: varga || (category === 'swar' ? 'Vowels' : 'Consonants'),
      varga,
      category,
      intlDigit: '',
      word,
      englishMeaning,
      phonetic,
      hint: phonetic,
      icon,
      svgIllustrationId,
      mnemonicShapeId,
      mnemonicTip,
      title,
      spokenLabel: char,
      extraPhrase: phrase,
      ttsText: phrase,
      fallbackTtsText: isBlank ? phonetic : `${phonetic} for ${englishMeaning}`,
      promptSpeech: phrase,
      guideType: strokes ? 'bezier' : guideType,
      strokes: strokes || []
    };
    item.strokeCues = getStrokeCuesForItem(item, lang);
    return item;
  });
}

export function buildNumberTabs(lang) {
  return NUMBER_CHUNKS.map((chunk, idx) => ({
    key: chunk.key,
    label: chunk.label,
    nativeRange: `${toNativeNumeral(lang, chunk.start)}–${toNativeNumeral(lang, chunk.end)}`,
    cls: chunk.isStarter ? 't-amber' : idx % 2 === 0 ? 't-emerald' : 't-teal',
    isNumber: true
  }));
}
