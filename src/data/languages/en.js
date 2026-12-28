import { EN_CAP, EN_SMALL, EN_DIGITS } from '../strokes/en.js';
import { buildNumberChunksForLang, buildNumberTabs } from './builder.js';
import { getStrokeCuesForItem, LETTER_MNEMONIC_IDS } from '../strokeCues.js';
import { MNEMONIC_SHAPES } from '../../components/mnemonicShapes.js';

const EN_PHONICS = [
  ['A','Apple','🍎','a','apple'],['B','Ball','⚽','b','ball'],['C','Cat','🐱','c','cat'],
  ['D','Dog','🐶','d','dog'],['E','Elephant','🐘','e','elephant'],['F','Fish','🐟','f','fish'],
  ['G','Grapes','🍇','g','grapes'],['H','Hat','👒','h','hat'],['I','Ice Cream','🍦','i','icecream'],
  ['J','Jug','🏺','j','jug'],['K','Kite','🪁','k','kite'],['L','Lion','🦁','l','lion'],
  ['M','Mango','🥭','m','mango'],['N','Nest','🪺','n','nest'],['O','Orange','🍊','o','orange'],
  ['P','Parrot','🦜','p','parrot'],['Q','Queen','👑','q','queen'],['R','Rabbit','🐰','r','rabbit'],
  ['S','Sun','☀️','s','sun'],['T','Tiger','🐯','t','tiger'],['U','Umbrella','☂️','u','umbrella'],
  ['V','Van','🚐','v','van'],['W','Watch','⌚','w','watch'],['X','Xylophone','🎵','x','xylophone'],
  ['Y','Yak','🐃','y','yak'],['Z','Zebra','🦓','z','zebra']
];

const numItems = buildNumberChunksForLang('en', EN_DIGITS, 'Write');

export default {
  code: 'en',
  name: 'English',
  englishName: 'English',
  locale: 'en-IN',
  dir: 'ltr',
  color: '#4f46e5',
  fontFamily: "'Fredoka', 'Nunito', system-ui, sans-serif",
  rulingType: '4line',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `Shabash ${nm}! You wrote ${it.spokenLabel}!`,
    (nm, it) => `Very good ${nm}! Awesome ${it.spokenLabel}!`,
    (nm, it) => `Well done ${nm}! ${it.extraPhrase || it.spokenLabel}!`
  ],
  learnPraise: (nm) => `Great job, ${nm}!`,
  voiceTestPhrase: (nm) => `Shabash ${nm}! Let us learn and write!`,
  tabs: [
    { key: 'ABC', label: 'ABC', cls: 't-rose', isNumber: false },
    { key: 'abc', label: 'abc', cls: 't-sky', isNumber: false },
    ...buildNumberTabs('en')
  ],
  strokeMaps: {
    ABC: EN_CAP,
    abc: EN_SMALL,
    digits: EN_DIGITS
  },
  items: {
    ABC: EN_PHONICS.map((p) => {
      const mId = LETTER_MNEMONIC_IDS[p[0]] || null;
      const item = {
        id: `en-ABC-${p[0]}`,
        char: p[0],
        group: 'Capital A–Z',
        category: 'ABC',
        intlDigit: '',
        word: p[1],
        englishMeaning: p[1],
        phonetic: p[0],
        icon: p[2],
        svgIllustrationId: p[4],
        mnemonicShapeId: mId,
        mnemonicTip: mId && MNEMONIC_SHAPES[mId] ? MNEMONIC_SHAPES[mId].tip : `Follow the glowing pencil for ${p[0]}!`,
        title: `${p[0]} • ${p[1]}`,
        spokenLabel: `Capital ${p[0]}`,
        extraPhrase: `${p[0]} for ${p[1]}`,
        ttsText: `${p[0]} for ${p[1]}`,
        fallbackTtsText: `${p[0]} for ${p[1]}`,
        promptSpeech: `Write Capital ${p[0]}! ${p[0]} for ${p[1]}!`,
        guideType: 'bezier',
        strokes: EN_CAP[p[0]]
      };
      item.strokeCues = getStrokeCuesForItem(item, 'en');
      return item;
    }),
    abc: EN_PHONICS.map((p) => {
      const lc = p[0].toLowerCase();
      const mId = LETTER_MNEMONIC_IDS[lc] || null;
      const item = {
        id: `en-abc-${lc}`,
        char: lc,
        group: 'Small a–z',
        category: 'abc',
        intlDigit: '',
        word: p[1],
        englishMeaning: p[1],
        phonetic: lc,
        icon: p[2],
        svgIllustrationId: p[4],
        mnemonicShapeId: mId,
        mnemonicTip: mId && MNEMONIC_SHAPES[mId] ? MNEMONIC_SHAPES[mId].tip : `Follow the glowing pencil for ${lc}!`,
        title: `${lc} • ${p[1]}`,
        spokenLabel: `Small ${lc}`,
        extraPhrase: `${lc} for ${p[1]}`,
        ttsText: `${lc} for ${p[1]}`,
        fallbackTtsText: `${lc} for ${p[1]}`,
        promptSpeech: `Write Small ${lc}! ${lc} for ${p[1]}!`,
        guideType: 'bezier',
        strokes: EN_SMALL[lc]
      };
      item.strokeCues = getStrokeCuesForItem(item, 'en');
      return item;
    }),
    ...numItems
  }
};
