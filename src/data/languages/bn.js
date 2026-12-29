import { BN_DIGITS } from '../strokes/indicDigits.js';
import { BN_STROKES } from '../strokes/bengali.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const BN_SWAR_RAW = [
  ['অ','অজগর','🐍','o','Python','স্বরবর্ণ'],
  ['আ','আম','🥭','aa','Mango','স্বরবর্ণ','mango'],
  ['ই','ইঁদুর','🐭','i','Mouse','স্বরবর্ণ'],
  ['ঈ','ঈগল','🦅','ee','Eagle','স্বরবর্ণ'],
  ['উ','উট','🐪','u','Camel','স্বরবর্ণ'],
  ['ঊ','ঊষা','🌅','oo','Dawn','স্বরবর্ণ'],
  ['ঋ','ঋষি','🧘','ri','Sage','স্বরবর্ণ'],
  ['এ','একতারা','🪕','e','Ektara','স্বরবর্ণ'],
  ['ঐ','ঐরাবত','🐘','oi','Elephant','স্বরবর্ণ','elephant'],
  ['ও','ওল','🥔','o','Yam','স্বরবর্ণ'],
  ['ঔ','ঔষধ','💊','ou','Medicine','স্বরবর্ণ']
];

const BN_VYANJAN_RAW = [
  ['ক','কমল','🪷','ko','Lotus','ক-বর্গ','lotus'],
  ['খ','খরগোশ','🐇','kho','Rabbit','ক-বর্গ','rabbit'],
  ['গ','গরু','🐄','go','Cow','ক-বর্গ'],
  ['ঘ','ঘড়ি','⏰','gho','Clock','ক-বর্গ','watch'],
  ['ঙ','ঙ','✨','umo','Nasal','ক-বর্গ'],
  ['চ','চাঁদ','🌙','cho','Moon','চ-বর্গ'],
  ['ছ','ছাতা','☂️','chho','Umbrella','চ-বর্গ','umbrella'],
  ['জ','জাহাজ','🚢','jo','Ship','চ-বর্গ','boat'],
  ['ঝ','ঝরনা','🌊','jho','Waterfall','চ-বর্গ'],
  ['ঞ','ঞ','✨','iyo','Nasal','চ-বর্গ'],
  ['ট','টমেটো','🍅','ṭo','Tomato','ট-বর্গ','tomato'],
  ['ঠ','ঠেলাগাড়ি','🛒','ṭho','Cart','ট-বর্গ'],
  ['ড','ডাব','🥥','ḍo','Coconut','ট-বর্গ'],
  ['ঢ','ঢোল','🥁','ḍho','Drum','ট-বর্গ','drum'],
  ['ণ','হরিণ','🦌','ṇo','Deer','ট-বর্গ'],
  ['ত','তরমুজ','🍉','to','Watermelon','ত-বর্গ','watermelon'],
  ['থ','থালা','🍽️','tho','Plate','ত-বর্গ'],
  ['দ','দই','🥣','do','Curd','ত-বর্গ'],
  ['ধ','ধনুক','🏹','dho','Bow','ত-বর্গ'],
  ['ন','নৌকা','⛵','no','Boat','ত-বর্গ','boat'],
  ['প','পাখি','🐦','po','Bird','প-বর্গ'],
  ['ফ','ফুল','🌸','pho','Flower','প-বর্গ'],
  ['ব','বই','📘','bo','Book','প-বর্গ','book'],
  ['ভ','ভালুক','🐻','bho','Bear','প-বর্গ'],
  ['ম','মাছ','🐟','mo','Fish','প-বর্গ','fish'],
  ['য','যন্ত্র','⚙️','jo','Machine','অন্তঃস্থ'],
  ['র','রাজা','👑','ro','King','অন্তঃস্থ','queen'],
  ['ল','লাটিম','🪀','lo','Spinning Top','অন্তঃস্থ'],
  ['শ','শঙ্খ','🐚','sho','Conch','উষ্মবর্ণ','conch'],
  ['ষ','ষাঁড়','🐂','ṣo','Bull','উষ্মবর্ণ'],
  ['স','সিংহ','🦁','so','Lion','উষ্মবর্ণ','lion'],
  ['হ','হাতি','🐘','ho','Elephant','উষ্মবর্ণ','elephant'],
  ['ড়','ঘোড়া','🐴','ṛo','Horse','অতিরিক্ত'],
  ['ঢ়','আষাঢ়','🌧️','ṛho','Monsoon','অতিরিক্ত','cloud'],
  ['য়','ময়ূর','🦚','yo','Peacock','অতিরিক্ত']
];

const numItems = buildNumberChunksForLang('bn', BN_DIGITS);

export default {
  code: 'bn',
  name: 'বাংলা',
  englishName: 'Bengali',
  locale: 'bn-IN',
  dir: 'ltr',
  color: '#d97706',
  fontFamily: "'Noto Sans Bengali', 'Nirmala UI', sans-serif",
  rulingType: 'headline',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `শাবাশ ${nm}! খুব সুন্দর ${it.spokenLabel} লিখেছো!`,
    (nm, it) => `বাহ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `দারুণ করেছো ${nm}!`
  ],
  learnPraise: (nm) => `শাবাশ ${nm}!`,
  voiceTestPhrase: (nm) => `শাবাশ ${nm}! চলো বাংলা শিখি এবং লিখি!`,
  tabs: [
    { key: 'swar', label: 'স্বরবর্ণ', cls: 't-amber', isNumber: false },
    { key: 'vyanjan', label: 'ব্যঞ্জনবর্ণ', cls: 't-rose', isNumber: false },
    ...buildNumberTabs('bn')
  ],
  strokeMaps: { digits: BN_DIGITS, letters: BN_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'bn', category: 'swar', rows: BN_SWAR_RAW, strokeMap: BN_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'bn', category: 'vyanjan', rows: BN_VYANJAN_RAW, strokeMap: BN_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
