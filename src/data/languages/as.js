import { BN_DIGITS } from '../strokes/indicDigits.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const AS_SWAR_RAW = [
  ['অ','অজগৰ','🐍','o','Python','স্বৰবৰ্ণ'],
  ['আ','আম','🥭','aa','Mango','স্বৰবৰ্ণ','mango'],
  ['ই','ইটা','🧱','i','Brick','স্বৰবৰ্ণ'],
  ['ঈ','ঈগল','🦅','ee','Eagle','স্বৰবৰ্ণ'],
  ['উ','উট','🐪','u','Camel','স্বৰবৰ্ণ'],
  ['ঊ','ঊষা','🌅','oo','Dawn','স্বৰবৰ্ণ'],
  ['ঋ','ঋষি','🧘','ri','Sage','স্বৰবৰ্ণ'],
  ['এ','একতাৰা','🪕','e','Ektara','স্বৰবৰ্ণ'],
  ['ঐ','ঐৰাৱত','🐘','oi','Elephant','স্বৰবৰ্ণ','elephant'],
  ['ও','ওল','🥔','o','Yam','স্বৰবৰ্ণ'],
  ['ঔ','ঔষধ','💊','ou','Medicine','স্বৰবৰ্ণ']
];

const AS_VYANJAN_RAW = [
  ['ক','কমল','🪷','ko','Lotus','ক-বৰ্গ','lotus'],
  ['খ','খৰগোশ','🐇','kho','Rabbit','ক-বৰ্গ','rabbit'],
  ['গ','গৰু','🐄','go','Cow','ক-বৰ্গ'],
  ['ঘ','ঘড়ী','⏰','gho','Clock','ক-বৰ্গ','watch'],
  ['ঙ','ঙ','✨','umo','Nasal','ক-বৰ্গ'],
  ['চ','চন্দ্ৰ','🌙','so','Moon','চ-বৰ্গ'],
  ['ছ','ছাতী','☂️','soh','Umbrella','চ-বৰ্গ','umbrella'],
  ['জ','জাহাজ','🚢','zo','Ship','চ-বৰ্গ','boat'],
  ['ঝ','ঝৰ্ণা','🌊','zho','Waterfall','চ-বৰ্গ'],
  ['ঞ','ঞ','✨','iyo','Nasal','চ-বৰ্গ'],
  ['ট','টমেটো','🍅','ṭo','Tomato','ট-বৰ্গ','tomato'],
  ['ঠ','ঠেলা','🛒','ṭho','Cart','ট-বৰ্গ'],
  ['ড','ডাব','🥥','ḍo','Coconut','ট-বৰ্গ'],
  ['ঢ','ঢোল','🥁','ḍho','Drum','ট-বৰ্গ','drum'],
  ['ণ','হৰিণ','🦌','ṇo','Deer','ট-বৰ্গ'],
  ['ত','তৰমুজ','🍉','to','Watermelon','ত-বৰ্গ','watermelon'],
  ['থ','থাল','🍽️','tho','Plate','ত-বৰ্গ'],
  ['দ','দৈ','🥣','do','Curd','ত-বৰ্গ'],
  ['ধ','ধনু','🏹','dho','Bow','ত-বৰ্গ'],
  ['ন','নাও','⛵','no','Boat','ত-বৰ্গ','boat'],
  ['প','পখী','🐦','po','Bird','প-বৰ্গ'],
  ['ফ','ফুল','🌸','pho','Flower','প-বৰ্গ'],
  ['ব','বই','📘','bo','Book','প-বৰ্গ','book'],
  ['ভ','ভালুক','🐻','bho','Bear','প-বৰ্গ'],
  ['ম','মাছ','🐟','mo','Fish','প-বৰ্গ','fish'],
  ['য','যন্ত্ৰ','⚙️','zo','Machine','অন্তঃস্থ'],
  ['ৰ','ৰজা','👑','ro','King','অন্তঃস্থ','queen'],
  ['ল','লাটুম','🪀','lo','Top','অন্তঃস্থ'],
  ['ৱ','ৱাহ','✨','wo','Assamese Wa','অন্তঃস্থ'],
  ['শ','শংখ','🐚','xo','Conch','উষ্মবৰ্ণ','conch'],
  ['ষ','ষাঁড়','🐂','xo','Bull','উষ্মবৰ্ণ'],
  ['স','সিংহ','🦁','xo','Lion','উষ্মবৰ্ণ','lion'],
  ['হ','হাতী','🐘','ho','Elephant','উষ্মবৰ্ণ','elephant']
];

const numItems = buildNumberChunksForLang('as', BN_DIGITS);

export default {
  code: 'as',
  name: 'অসমীয়া',
  englishName: 'Assamese',
  locale: 'as-IN',
  dir: 'ltr',
  color: '#15803d',
  fontFamily: "'Noto Sans Bengali', 'Nirmala UI', sans-serif",
  rulingType: 'headline',
  guideSummary: 'mixed (digits: bezier, letters: glyph-fallback)',
  praiseTemplates: [
    (nm, it) => `চাব্বাছ ${nm}! বৰ ধুনীয়া ${it.spokenLabel} লিখিছা!`,
    (nm, it) => `বাহ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `অতি সুন্দৰ ${nm}!`
  ],
  learnPraise: (nm) => `চাব্বাছ ${nm}!`,
  voiceTestPhrase: (nm) => `চাব্বাছ ${nm}! আহা অসমীয়া শিকো আৰু লিখো!`,
  tabs: [
    { key: 'swar', label: 'স্বৰবৰ্ণ', cls: 't-emerald', isNumber: false },
    { key: 'vyanjan', label: 'ব্যঞ্জনবৰ্ণ', cls: 't-teal', isNumber: false },
    ...buildNumberTabs('as')
  ],
  strokeMaps: { digits: BN_DIGITS },
  items: {
    swar: buildIndicLetterItems({ lang: 'as', category: 'swar', rows: AS_SWAR_RAW, guideType: 'glyph-fallback' }),
    vyanjan: buildIndicLetterItems({ lang: 'as', category: 'vyanjan', rows: AS_VYANJAN_RAW, guideType: 'glyph-fallback' }),
    ...numItems
  }
};
