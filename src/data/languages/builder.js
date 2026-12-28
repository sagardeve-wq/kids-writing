import { NUMBER_CHUNKS } from '../../config.js';
import { NUM_WORDS_50, toNativeNumeral, COUNT_ICONS } from '../numWords.js';

export function buildNumberChunksForLang(lang, digitStrokesMap, connectWord = '') {
  const words = NUM_WORDS_50[lang] || NUM_WORDS_50.en;
  const result = {};

  NUMBER_CHUNKS.forEach((chunk) => {
    const list = [];
    for (let n = chunk.start; n <= chunk.end; n++) {
      const [word, phonetic] = words[n - 1];
      const nativeNum = toNativeNumeral(lang, n);
      const icon = COUNT_ICONS[(n - 1) % COUNT_ICONS.length];
      const isEn = lang === 'en';
      const charDigits = Array.from(nativeNum);
      const strokeSeq = charDigits.map((d) => digitStrokesMap[d] || digitStrokesMap[Object.keys(digitStrokesMap)[0]]);
      const displayLine = isEn
        ? `${n} • ${word}`
        : `${nativeNum} • ${n} • ${word} • ${phonetic}`;

      list.push({
        id: `${lang}-num-${n}`,
        char: nativeNum,
        num: n,
        intlDigit: String(n),
        group: chunk.label,
        category: chunk.key,
        word,
        englishMeaning: String(n),
        phonetic,
        hint: isEn ? word : `${n} • ${phonetic}`,
        icon,
        svgIllustrationId: null,
        title: displayLine,
        spokenLabel: isEn ? `Number ${n}` : word,
        extraPhrase: isEn ? `${n}! ${word}!` : `${word}`,
        ttsText: isEn ? `${n}! ${word}!` : `${word}`,
        fallbackTtsText: `${n}, ${phonetic}`,
        promptSpeech: isEn ? `${connectWord ? connectWord + ' ' : ''}number ${n}!` : word,
        guideType: 'bezier',
        strokes: strokeSeq[0] || [],
        digitStrokes: digitStrokesMap
      });
    }
    result[chunk.key] = list;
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
    // [char, word, icon, phonetic, englishMeaning, group?, svgId?]
    const char = r[0];
    const word = r[1];
    const icon = r[2];
    const phonetic = r[3];
    const englishMeaning = r[4] || word;
    const varga = r[5] || '';
    const svgIllustrationId = r[6] || null;
    const isBlank = char === word;
    const title = isBlank
      ? `${char} (${phonetic})`
      : `${char} • ${word} (${phonetic})`;
    const phrase = isBlank
      ? char
      : (connector ? `${char} ${connector} ${word}` : `${char} ${word}`);

    const strokes = strokeMap && strokeMap[char] ? strokeMap[char] : null;
    return {
      id: `${lang}-${category}-${char}`,
      char,
      group: varga || (category === 'swar' ? 'Vowels' : 'Consonants'),
      varga,
      category,
      word,
      englishMeaning,
      phonetic,
      hint: phonetic,
      icon,
      svgIllustrationId,
      title,
      spokenLabel: char,
      extraPhrase: phrase,
      ttsText: phrase,
      fallbackTtsText: isBlank ? phonetic : `${phonetic} for ${englishMeaning}`,
      promptSpeech: phrase,
      guideType: strokes ? 'bezier' : guideType,
      strokes: strokes || []
    };
  });
}

export function buildNumberTabs(lang) {
  return NUMBER_CHUNKS.map((chunk, idx) => ({
    key: chunk.key,
    label: chunk.label,
    nativeRange: `${toNativeNumeral(lang, chunk.start)}–${toNativeNumeral(lang, chunk.end)}`,
    cls: idx % 2 === 0 ? 't-emerald' : 't-teal',
    isNumber: true
  }));
}
