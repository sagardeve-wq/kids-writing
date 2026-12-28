import { OR_DIGITS } from '../strokes/indicDigits.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const OR_SWAR_RAW = [
  ['ଅ','ଅଜଗର','🐍','a','Python','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଆ','ଆମ୍ବ','🥭','aa','Mango','ସ୍ୱର ବର୍ଣ୍ଣ','mango'],
  ['ଇ','ଇଟା','🧱','i','Brick','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଈ','ଈଗଲ','🦅','ee','Eagle','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଉ','ଓଟ','🐪','u','Camel','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଊ','ଊଷା','🌅','oo','Dawn','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଋ','ଋଷି','🧘','ru','Sage','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଏ','ଏକତାରା','🪕','e','Ektara','ସ୍ୱର ବର୍ଣ୍ଣ'],
  ['ଐ','ଐରାବତ','🐘','ai','Elephant','ସ୍ୱର ବର୍ଣ୍ଣ','elephant'],
  ['ଓ','ଓଳି','🏺','o','Pot','ସ୍ୱର ବର୍ଣ୍ଣ','jug'],
  ['ଔ','ଔଷଧ','💊','au','Medicine','ସ୍ୱର ବର୍ଣ୍ଣ']
];

const OR_VYANJAN_RAW = [
  ['କ','କମଳ','🪷','ka','Lotus','କ ବର୍ଗ','lotus'],
  ['ଖ','ଖରଗୋଶ','🐇','kha','Rabbit','କ ବର୍ଗ','rabbit'],
  ['ଗ','ଗାଈ','🐄','ga','Cow','କ ବର୍ଗ'],
  ['ଘ','ଘଡ଼ି','⏰','gha','Clock','କ ବର୍ଗ','watch'],
  ['ଙ','ଙ','✨','ṅa','Nasal','କ ବର୍ଗ'],
  ['ଚ','ଚନ୍ଦ୍ର','🌙','cha','Moon','ଚ ବର୍ଗ'],
  ['ଛ','ଛତା','☂️','chha','Umbrella','ଚ ବର୍ଗ','umbrella'],
  ['ଜ','ଜାହାଜ','🚢','ja','Ship','ଚ ବର୍ଗ','boat'],
  ['ଝ','ଝରଣା','🌊','jha','Waterfall','ଚ ବର୍ଗ'],
  ['ଞ','ଞ','✨','ña','Nasal','ଚ ବର୍ଗ'],
  ['ଟ','ଟମାଟୋ','🍅','ṭa','Tomato','ଟ ବର୍ଗ','tomato'],
  ['ଠ','ଠାକୁର','🙏','ṭha','Deity','ଟ ବର୍ଗ'],
  ['ଡ','ଡମ୍ବରୁ','🥁','ḍa','Drum','ଟ ବର୍ଗ','drum'],
  ['ଢ','ଢୋଲ','🥁','ḍha','Big Drum','ଟ ବର୍ଗ','drum'],
  ['ଣ','ହରିଣ','🦌','ṇa','Deer','ଟ ବର୍ଗ'],
  ['ତ','ତରଭୁଜ','🍉','ta','Watermelon','ତ ବର୍ଗ','watermelon'],
  ['ଥ','ଥାଳୀ','🍽️','tha','Plate','ତ ବର୍ଗ'],
  ['ଦ','ଦୀପ','🪔','da','Lamp','ତ ବର୍ଗ'],
  ['ଧ','ଧନୁ','🏹','dha','Bow','ତ ବର୍ଗ'],
  ['ନ','ନୌକା','⛵','na','Boat','ତ ବର୍ଗ','boat'],
  ['ପ','ପତଙ୍ଗ','🪁','pa','Kite','ପ ବର୍ଗ','kite'],
  ['ଫ','ଫୁଲ','🌸','pha','Flower','ପ ବର୍ଗ'],
  ['ବ','ବତକ','🦆','ba','Duck','ପ ବର୍ଗ','duck'],
  ['ଭ','ଭାଲୁ','🐻','bha','Bear','ପ ବର୍ଗ'],
  ['ମ','ମାଛ','🐟','ma','Fish','ପ ବର୍ଗ','fish'],
  ['ଯ','ଯଜ୍ଞ','🔥','ya','Yajna','ଅନ୍ତଃସ୍ଥ'],
  ['ର','ରଥ','🛞','ra','Chariot','ଅନ୍ତଃସ୍ଥ'],
  ['ଲ','ଲଡୁ','🧁','la','Sweet','ଅନ୍ତଃସ୍ଥ'],
  ['ଳ','ଫଳ','🍎','ḷa','Fruit','ଅନ୍ତଃସ୍ଥ','apple'],
  ['ଶ','ଶଙ୍ଖ','🐚','sha','Conch','ଉଷ୍ମ','conch'],
  ['ଷ','ଷଣ୍ଢ','🐂','ṣa','Bull','ଉଷ୍ମ'],
  ['ସ','ସୂର୍ଯ୍ୟ','☀️','sa','Sun','ଉଷ୍ମ','sun'],
  ['ହ','ହାତୀ','🐘','ha','Elephant','ଉଷ୍ମ','elephant']
];

const numItems = buildNumberChunksForLang('or', OR_DIGITS);

export default {
  code: 'or',
  name: 'ଓଡ଼ିଆ',
  englishName: 'Odia',
  locale: 'or-IN',
  dir: 'ltr',
  color: '#be185d',
  fontFamily: "'Noto Sans Oriya', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'mixed (digits: bezier, letters: glyph-fallback)',
  praiseTemplates: [
    (nm, it) => `ଶାବାସ ${nm}! ବହୁତ ଭଲ ${it.spokenLabel} ଲେଖିଛ!`,
    (nm, it) => `ବାଃ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `ଚମତ୍କାର ${nm}!`
  ],
  learnPraise: (nm) => `ଶାବାସ ${nm}!`,
  voiceTestPhrase: (nm) => `ଶାବାସ ${nm}! ଆସ ଓଡ଼ିଆ ଶିଖିବା ଏବଂ ଲେଖିବା!`,
  tabs: [
    { key: 'swar', label: 'ସ୍ୱର ବର୍ଣ୍ଣ', cls: 't-rose', isNumber: false },
    { key: 'vyanjan', label: 'ବ୍ୟଞ୍ଜନ ବର୍ଣ୍ଣ', cls: 't-sky', isNumber: false },
    ...buildNumberTabs('or')
  ],
  strokeMaps: { digits: OR_DIGITS },
  items: {
    swar: buildIndicLetterItems({ lang: 'or', category: 'swar', rows: OR_SWAR_RAW, guideType: 'glyph-fallback' }),
    vyanjan: buildIndicLetterItems({ lang: 'or', category: 'vyanjan', rows: OR_VYANJAN_RAW, guideType: 'glyph-fallback' }),
    ...numItems
  }
};
