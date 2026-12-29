import { TE_DIGITS } from '../strokes/indicDigits.js';
import { TE_STROKES } from '../strokes/telugu.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const TE_SWAR_RAW = [
  ['అ','అమ్మ','👩','a','Mother','అచ్చులు'],
  ['ఆ','ఆవు','🐄','aa','Cow','అచ్చులు'],
  ['ఇ','ఇల్లు','🏠','i','House','అచ్చులు','house'],
  ['ఈ','ఈగ','🪰','ee','Fly','అచ్చులు'],
  ['ఉ','ఉడుత','🐿️','u','Squirrel','అచ్చులు'],
  ['ఊ','ఊయల','🪁','oo','Swing','అచ్చులు'],
  ['ఋ','ఋషి','🧘','ru','Sage','అచ్చులు'],
  ['ఎ','ఎలుక','🐭','e','Mouse','అచ్చులు'],
  ['ఏ','ఏనుగు','🐘','ae','Elephant','అచ్చులు','elephant'],
  ['ఐ','ఐస్ క్రీమ్','🍦','ai','Ice Cream','అచ్చులు','icecream'],
  ['ఒ','ఒంటె','🐪','o','Camel','అచ్చులు'],
  ['ఓ','ఓడ','🚢','oo','Ship','అచ్చులు','boat'],
  ['ఔ','ఔషధం','💊','au','Medicine','అచ్చులు'],
  ['అం','అంగడి','🏪','am','Shop','అచ్చులు'],
  ['అః','అః','✨','aha','Visarga','అచ్చులు']
];

const TE_VYANJAN_RAW = [
  ['క','కమలం','🪷','ka','Lotus','క వర్గం','lotus'],
  ['ఖ','ఖడ్గం','⚔️','kha','Sword','క వర్గం'],
  ['గ','గడియారం','⏰','ga','Clock','క వర్గం','watch'],
  ['ఘ','ఘటం','🏺','gha','Pot','క వర్గం','jug'],
  ['ఙ','ఙ','✨','nga','Nasal','క వర్గం'],
  ['చ','చందమామ','🌙','cha','Moon','చ వర్గం'],
  ['ఛ','ఛత్రి','☂️','chha','Umbrella','చ వర్గం','umbrella'],
  ['జ','జెండా','🇮🇳','ja','Flag','చ వర్గం','flag'],
  ['ఝ','ఝషం','🐟','jha','Fish','చ వర్గం','fish'],
  ['ఞ','ఞ','✨','nya','Nasal','చ వర్గం'],
  ['ట','టమాటా','🍅','ṭa','Tomato','ట వర్గం','tomato'],
  ['ఠ','కంఠం','📿','ṭha','Neck','ట వర్గం'],
  ['డ','డమరుకం','🥁','ḍa','Drum','ట వర్గం','drum'],
  ['ఢ','ఢంకా','🥁','ḍha','Big Drum','ట వర్గం','drum'],
  ['ణ','వీణ','🪕','ṇa','Veena','ట వర్గం'],
  ['త','తాబేలు','🐢','ta','Turtle','త వర్గం'],
  ['థ','రథం','🛞','tha','Chariot','త వర్గం'],
  ['ద','ద్రాక్ష','🍇','da','Grapes','త వర్గం','grapes'],
  ['ధ','ధనుస్సు','🏹','dha','Bow','త వర్గం'],
  ['న','నెమలి','🦚','na','Peacock','త వర్గం'],
  ['ప','పలక','📘','pa','Slate','ప వర్గం','book'],
  ['ఫ','ఫలం','🍎','pha','Fruit','ప వర్గం','apple'],
  ['బ','బంతి','⚽','ba','Ball','ప వర్గం','ball'],
  ['భ','భవనం','🏠','bha','Building','ప వర్గం','house'],
  ['మ','మామిడి','🥭','ma','Mango','ప వర్గం','mango'],
  ['య','యజ్ఞం','🔥','ya','Yajna','అంతస్థాలు'],
  ['ర','రైలు','🚂','ra','Train','అంతస్థాలు','train'],
  ['ల','లడ్డు','🧁','la','Sweet','అంతస్థాలు'],
  ['వ','వంకాయ','🍆','va','Brinjal','అంతస్థాలు'],
  ['శ','శంఖం','🐚','sha','Conch','ఊష్మాలు','conch'],
  ['ష','షట్కోణం','⬡','ṣa','Hexagon','ఊష్మాలు'],
  ['స','సూర్యుడు','☀️','sa','Sun','ఊష్మాలు','sun'],
  ['హ','హంస','🦢','ha','Swan','ఊష్మాలు'],
  ['ళ','తాళం','🔒','ḷa','Lock','అంతస్థాలు'],
  ['క్ష','క్షత్రియుడు','🛡️','kṣa','Warrior','సంయుక్తం']
];

const numItems = buildNumberChunksForLang('te', TE_DIGITS);

export default {
  code: 'te',
  name: 'తెలుగు',
  englishName: 'Telugu',
  locale: 'te-IN',
  dir: 'ltr',
  color: '#0284c7',
  fontFamily: "'Noto Sans Telugu', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `శభాష్ ${nm}! చాలా బాగా ${it.spokenLabel} రాశావు!`,
    (nm, it) => `వాహ్ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `అద్భుతం ${nm}!`
  ],
  learnPraise: (nm) => `శభాష్ ${nm}!`,
  voiceTestPhrase: (nm) => `శభాష్ ${nm}! తెలుగు నేర్చుకుందాం!`,
  tabs: [
    { key: 'swar', label: 'అచ్చులు', cls: 't-sky', isNumber: false },
    { key: 'vyanjan', label: 'హల్లులు', cls: 't-rose', isNumber: false },
    ...buildNumberTabs('te')
  ],
  strokeMaps: { digits: TE_DIGITS, letters: TE_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'te', category: 'swar', rows: TE_SWAR_RAW, strokeMap: TE_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'te', category: 'vyanjan', rows: TE_VYANJAN_RAW, strokeMap: TE_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
