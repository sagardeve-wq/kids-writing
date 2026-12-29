import { TA_DIGITS } from '../strokes/indicDigits.js';
import { TA_STROKES } from '../strokes/tamil.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const TA_SWAR_RAW = [
  ['அ','அம்மா','👩','a','Mother','உயிர் எழுத்துகள்'],
  ['ஆ','ஆடு','🐐','aa','Goat','உயிர் எழுத்துகள்'],
  ['இ','இலை','🍃','i','Leaf','உயிர் எழுத்துகள்'],
  ['ஈ','ஈ','🪰','ee','Fly','உயிர் எழுத்துகள்'],
  ['உ','உலக்கை','🥣','u','Pestle','உயிர் எழுத்துகள்'],
  ['ஊ','ஊஞ்சல்','🪁','oo','Swing','உயிர் எழுத்துகள்'],
  ['எ','எலி','🐭','e','Mouse','உயிர் எழுத்துகள்'],
  ['ஏ','ஏணி','🪜','ae','Ladder','உயிர் எழுத்துகள்'],
  ['ஐ','ஐந்து','✋','ai','Five','உயிர் எழுத்துகள்'],
  ['ஒ','ஒட்டகம்','🐪','o','Camel','உயிர் எழுத்துகள்'],
  ['ஓ','ஓடம்','⛵','oo','Boat','உயிர் எழுத்துகள்','boat'],
  ['ஔ','ஔவை','👵','au','Avvai','உயிர் எழுத்துகள்'],
  ['ஃ','எஃகு','⚔️','ak','Aytham','ஆயுத எழுத்து']
];

const TA_VYANJAN_RAW = [
  ['க','கப்பல்','🚢','ka','Ship','வல்லினம்','boat'],
  ['ச','சக்கரம்','🛞','cha','Wheel','வல்லினம்'],
  ['ட','டமாரம்','🥁','ṭa','Drum','வல்லினம்','drum'],
  ['த','தாமரை','🪷','ta','Lotus','வல்லினம்','lotus'],
  ['ப','பந்து','⚽','pa','Ball','வல்லினம்','ball'],
  ['ற','பறவை','🐦','ṛa','Bird','வல்லினம்'],
  ['ங','அங்ஙனம்','✨','ṅa','Nasal','மெல்லினம்'],
  ['ஞ','ஞாயிறு','☀️','ña','Sun','மெல்லினம்','sun'],
  ['ண','அண்ணன்','👦','ṇa','Brother','மெல்லினம்'],
  ['ந','நாய்','🐶','na','Dog','மெல்லினம்','dog'],
  ['ம','மாம்பழம்','🥭','ma','Mango','மெல்லினம்','mango'],
  ['ன','மீன்','🐟','ṉa','Fish','மெல்லினம்','fish'],
  ['ய','யானை','🐘','ya','Elephant','இடையினம்','elephant'],
  ['ர','ரயில்','🚂','ra','Train','இடையினம்','train'],
  ['ல','லட்டு','🧁','la','Sweet','இடையினம்'],
  ['வ','வானவில்','🌈','va','Rainbow','இடையினம்'],
  ['ழ','பழம்','🍎','zha','Fruit','இடையினம்','apple'],
  ['ள','கிளி','🦜','ḷa','Parrot','இடையினம்','parrot']
];

const numItems = buildNumberChunksForLang('ta', TA_DIGITS);

export default {
  code: 'ta',
  name: 'தமிழ்',
  englishName: 'Tamil',
  locale: 'ta-IN',
  dir: 'ltr',
  color: '#e11d48',
  fontFamily: "'Noto Sans Tamil', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `சபாஷ் ${nm}! மிக நன்றாக ${it.spokenLabel} எழுதினாய்!`,
    (nm, it) => `அருமை ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `மிகவும் நன்று ${nm}!`
  ],
  learnPraise: (nm) => `சபாஷ் ${nm}!`,
  voiceTestPhrase: (nm) => `சபாஷ் ${nm}! தமிழ் கற்போம், எழுதுவோம்!`,
  tabs: [
    { key: 'swar', label: 'உயிர்', cls: 't-rose', isNumber: false },
    { key: 'vyanjan', label: 'மெய் / உயிர்மெய்', cls: 't-orange', isNumber: false },
    ...buildNumberTabs('ta')
  ],
  strokeMaps: { digits: TA_DIGITS, letters: TA_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'ta', category: 'swar', rows: TA_SWAR_RAW, strokeMap: TA_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'ta', category: 'vyanjan', rows: TA_VYANJAN_RAW, strokeMap: TA_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
