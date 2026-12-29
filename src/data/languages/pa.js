import { PA_DIGITS } from '../strokes/indicDigits.js';
import { PA_STROKES } from '../strokes/punjabi.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const PA_SWAR_RAW = [
  ['ੳ','ਊਠ','🐪','oora','Camel','ਪਹਿਲੀ ਪੰਗਤੀ'],
  ['ਅ','ਅੰਬ','🥭','aira','Mango','ਪਹਿਲੀ ਪੰਗਤੀ','mango'],
  ['ੲ','ਇੱਟ','🧱','iri','Brick','ਪਹਿਲੀ ਪੰਗਤੀ'],
  ['ਸ','ਸੂਰਜ','☀️','sassa','Sun','ਪਹਿਲੀ ਪੰਗਤੀ','sun'],
  ['ਹ','ਹਾਥੀ','🐘','haha','Elephant','ਪਹਿਲੀ ਪੰਗਤੀ','elephant'],
  ['ਆ','ਆਲੂ','🥔','aa','Potato','ਸਵਰ ਮਾਤਰਾ'],
  ['ਈ','ਈਖ','🎋','ee','Sugarcane','ਸਵਰ ਮਾਤਰਾ'],
  ['ਉ','ਉੱਲੂ','🦉','u','Owl','ਸਵਰ ਮਾਤਰਾ','owl'],
  ['ਊ','ਊਨ','🧶','oo','Wool','ਸਵਰ ਮਾਤਰਾ'],
  ['ਏ','ਏਕਤਾ','🤝','e','Unity','ਸਵਰ ਮਾਤਰਾ'],
  ['ਐ','ਐਨਕ','👓','ai','Glasses','ਸਵਰ ਮਾਤਰਾ'],
  ['ਓ','ਓਖਲੀ','🥣','o','Mortar','ਸਵਰ ਮਾਤਰਾ'],
  ['ਔ','ਔਰਤ','👩','au','Woman','ਸਵਰ ਮਾਤਰਾ']
];

const PA_VYANJAN_RAW = [
  ['ਕ','ਕਬੂਤਰ','🐦','kakka','Pigeon','ਕ ਵਰਗ'],
  ['ਖ','ਖਰਗੋਸ਼','🐇','khakha','Rabbit','ਕ ਵਰਗ','rabbit'],
  ['ਗ','ਗਾਂ','🐄','gagga','Cow','ਕ ਵਰਗ'],
  ['ਘ','ਘਰ','🏠','ghagha','House','ਕ ਵਰਗ','house'],
  ['ਙ','ਙ','✨','nganga','Nasal','ਕ ਵਰਗ'],
  ['ਚ','ਚੰਨ','🌙','chacha','Moon','ਚ ਵਰਗ'],
  ['ਛ','ਛਤਰੀ','☂️','chhachha','Umbrella','ਚ ਵਰਗ','umbrella'],
  ['ਜ','ਜਹਾਜ਼','🚢','jajja','Ship','ਚ ਵਰਗ','boat'],
  ['ਝ','ਝੰਡਾ','🇮🇳','jhajha','Flag','ਚ ਵਰਗ','flag'],
  ['ਞ','ਞ','✨','nyanya','Nasal','ਚ ਵਰਗ'],
  ['ਟ','ਟਮਾਟਰ','🍅','tainka','Tomato','ਟ ਵਰਗ','tomato'],
  ['ਠ','ਠੰਡਾ','🧊','thatha','Cold','ਟ ਵਰਗ'],
  ['ਡ','ਡੱਡੂ','🐸','dadda','Frog','ਟ ਵਰਗ'],
  ['ਢ','ਢੋਲ','🥁','dhadha','Drum','ਟ ਵਰਗ','drum'],
  ['ਣ','ਬਾਣ','🏹','nana','Arrow','ਟ ਵਰਗ'],
  ['ਤ','ਤਰਬੂਜ਼','🍉','tatta','Watermelon','ਤ ਵਰਗ','watermelon'],
  ['ਥ','ਥਰਮਸ','🧴','thatha','Thermos','ਤ ਵਰਗ'],
  ['ਦ','ਦਵਾਤ','🖋️','dadda','Inkpot','ਤ ਵਰਗ'],
  ['ਧ','ਧਨੁਸ਼','🏹','dhadha','Bow','ਤ ਵਰਗ'],
  ['ਨ','ਨਲਕਾ','🚰','nanna','Tap','ਤ ਵਰਗ'],
  ['ਪ','ਪਤੰਗ','🪁','pappa','Kite','ਪ ਵਰਗ','kite'],
  ['ਫ','ਫੁੱਲ','🌸','phapha','Flower','ਪ ਵਰਗ'],
  ['ਬ','ਬੱਤਖ','🦆','babba','Duck','ਪ ਵਰਗ','duck'],
  ['ਭ','ਭਾਲੂ','🐻','bhabha','Bear','ਪ ਵਰਗ'],
  ['ਮ','ਮੱਛੀ','🐟','mamma','Fish','ਪ ਵਰਗ','fish'],
  ['ਯ','ਯੱਗ','🔥','yayya','Yajna','ਅੰਤਿਮ ਵਰਗ'],
  ['ਰ','ਰੇਲ','🚂','rara','Train','ਅੰਤਿਮ ਵਰਗ','train'],
  ['ਲ','ਲੱਟੂ','🪀','lalla','Spinning Top','ਅੰਤਿਮ ਵਰਗ'],
  ['ਵ','ਵਾਜਾ','🎺','vava','Instrument','ਅੰਤਿਮ ਵਰਗ'],
  ['ੜ','ਘੋੜਾ','🐴','rara','Horse','ਅੰਤਿਮ ਵਰਗ']
];

const numItems = buildNumberChunksForLang('pa', PA_DIGITS);

export default {
  code: 'pa',
  name: 'ਪੰਜਾਬੀ',
  englishName: 'Punjabi',
  locale: 'pa-IN',
  dir: 'ltr',
  color: '#ea580c',
  fontFamily: "'Noto Sans Gurmukhi', 'Nirmala UI', sans-serif",
  rulingType: 'headline',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `ਸ਼ਾਬਾਸ਼ ${nm}! ਬਹੁਤ ਵਧੀਆ ${it.spokenLabel} ਲਿਖਿਆ!`,
    (nm, it) => `ਵਾਹ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `ਬਹੁਤ ਵਧੀਆ ${nm}!`
  ],
  learnPraise: (nm) => `ਸ਼ਾਬਾਸ਼ ${nm}!`,
  voiceTestPhrase: (nm) => `ਸ਼ਾਬਾਸ਼ ${nm}! ਆਓ ਪੰਜਾਬੀ ਸਿੱਖੀਏ ਅਤੇ ਲਿਖੀਏ!`,
  tabs: [
    { key: 'swar', label: 'ਸਵਰ / ੳ–ਹ', cls: 't-amber', isNumber: false },
    { key: 'vyanjan', label: 'ਵਿਅੰਜਨ', cls: 't-rose', isNumber: false },
    ...buildNumberTabs('pa')
  ],
  strokeMaps: { digits: PA_DIGITS, letters: PA_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'pa', category: 'swar', rows: PA_SWAR_RAW, strokeMap: PA_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'pa', category: 'vyanjan', rows: PA_VYANJAN_RAW, strokeMap: PA_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
