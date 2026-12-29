import { ML_DIGITS } from '../strokes/indicDigits.js';
import { ML_STROKES } from '../strokes/malayalam.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const ML_SWAR_RAW = [
  ['അ','അമ്മ','👩','a','Mother','സ്വരാക്ഷരങ്ങൾ'],
  ['ആ','ആന','🐘','aa','Elephant','സ്വരാക്ഷരങ്ങൾ','elephant'],
  ['ഇ','ഇല','🍃','i','Leaf','സ്വരാക്ഷരങ്ങൾ'],
  ['ഈ','ഈച്ച','🪰','ee','Fly','സ്വരാക്ഷരങ്ങൾ'],
  ['ഉ','ഉറുമ്പ്','🐜','u','Ant','സ്വരാക്ഷരങ്ങൾ'],
  ['ഊ','ഊഞ്ഞാൽ','🪁','oo','Swing','സ്വരാക്ഷരങ്ങൾ'],
  ['ഋ','ഋഷി','🧘','ru','Sage','സ്വരാക്ഷരങ്ങൾ'],
  ['എ','എലി','🐭','e','Mouse','സ്വരാക്ഷരങ്ങൾ'],
  ['ഏ','ഏണി','🪜','ae','Ladder','സ്വരാക്ഷരങ്ങൾ'],
  ['ഐ','ഐസ്ക്രീം','🍦','ai','Ice Cream','സ്വരാക്ഷരങ്ങൾ','icecream'],
  ['ഒ','ഒട്ടകം','🐪','o','Camel','സ്വരാക്ഷരങ്ങൾ'],
  ['ഓ','ഓടം','⛵','oo','Boat','സ്വരാക്ഷരങ്ങൾ','boat'],
  ['ഔ','ഔഷധം','💊','au','Medicine','സ്വരാക്ഷരങ്ങൾ']
];

const ML_VYANJAN_RAW = [
  ['ക','കപ്പൽ','🚢','ka','Ship','കവർഗ്ഗം','boat'],
  ['ഖ','ഖഡ്ഗം','⚔️','kha','Sword','കവർഗ്ഗം'],
  ['ഗ','ഗരുഡൻ','🦅','ga','Eagle','കവർഗ്ഗം'],
  ['ഘ','ഘടികാരം','⏰','gha','Clock','കവർഗ്ഗം','watch'],
  ['ങ','മാങ്ങ','🥭','ṅa','Mango','കവർഗ്ഗം','mango'],
  ['ച','ചക്രം','🛞','cha','Wheel','ചവർഗ്ഗം'],
  ['ഛ','ഛത്രം','☂️','chha','Umbrella','ചവർഗ്ഗം','umbrella'],
  ['ജ','ജനൽ','🪟','ja','Window','ചവർഗ്ഗം'],
  ['ഝ','ഝഷം','🐟','jha','Fish','ചവർഗ്ഗം','fish'],
  ['ഞ','ഞണ്ട്','🦀','ña','Crab','ചവർഗ്ഗം'],
  ['ട','ടമാറ്റോ','🍅','ṭa','Tomato','ടവർഗ്ഗം','tomato'],
  ['ഠ','കഠാരം','🗡️','ṭha','Dagger','ടവർഗ്ഗം'],
  ['ഡ','ഡമരു','🥁','ḍa','Drum','ടവർഗ്ഗം','drum'],
  ['ഢ','ഢക്ക','🥁','ḍha','Big Drum','ടവർഗ്ഗം','drum'],
  ['ണ','വീണ','🪕','ṇa','Veena','ടവർഗ്ഗം'],
  ['ത','താമര','🪷','ta','Lotus','തവർഗ്ഗം','lotus'],
  ['ഥ','രഥം','🛞','tha','Chariot','തവർഗ്ഗം'],
  ['ദ','ദീപം','🪔','da','Lamp','തവർഗ്ഗം'],
  ['ധ','ധനുസ്സ്','🏹','dha','Bow','തവർഗ്ഗം'],
  ['ന','നായ','🐶','na','Dog','തവർഗ്ഗം','dog'],
  ['പ','പട്ടം','🪁','pa','Kite','പവർഗ്ഗം','kite'],
  ['ഫ','ഫലം','🍎','pha','Fruit','പവർഗ്ഗം','apple'],
  ['ബ','ബലൂൺ','🎈','ba','Balloon','പവർഗ്ഗം'],
  ['ഭ','ഭൂമി','🌍','bha','Earth','പവർഗ്ഗം'],
  ['മ','മയിൽ','🦚','ma','Peacock','പവർഗ്ഗം'],
  ['യ','യാത്ര','🚂','ya','Journey','മധ്യമം','train'],
  ['ര','രാജാവ്','👑','ra','King','മധ്യമം','queen'],
  ['ല','ലഡ്ഡു','🧁','la','Sweet','മധ്യമം'],
  ['വ','വിമാനം','✈️','va','Aeroplane','മധ്യമം'],
  ['ശ','ശംഖ്','🐚','sha','Conch','ഊഷ്മാവ്','conch'],
  ['ഷ','ഷഡ്ഭുജം','⬡','ṣa','Hexagon','ഊഷ്മാവ്'],
  ['സ','സൂര്യൻ','☀️','sa','Sun','ഊഷ്മാവ്','sun'],
  ['ഹ','ഹംസം','🦢','ha','Swan','ഊഷ്മാവ്'],
  ['ള','തവള','🐸','ḷa','Frog','ദ്രാവിഡം'],
  ['ഴ','പഴം','🍌','zha','Banana','ദ്രാവിഡം'],
  ['റ','പറവ','🐦','ṛa','Bird','ദ്രാവിഡം']
];

const numItems = buildNumberChunksForLang('ml', ML_DIGITS);

export default {
  code: 'ml',
  name: 'മലയാളം',
  englishName: 'Malayalam',
  locale: 'ml-IN',
  dir: 'ltr',
  color: '#0891b2',
  fontFamily: "'Noto Sans Malayalam', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `ശബാഷ് ${nm}! വളരെ നന്നായി ${it.spokenLabel} എഴുതി!`,
    (nm, it) => `കൊള്ളാം ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `അടിപൊളി ${nm}!`
  ],
  learnPraise: (nm) => `ശബാഷ് ${nm}!`,
  voiceTestPhrase: (nm) => `ശബാഷ് ${nm}! മലയാളം പഠിക്കാം, എഴുതാം!`,
  tabs: [
    { key: 'swar', label: 'സ്വരാക്ഷരങ്ങൾ', cls: 't-sky', isNumber: false },
    { key: 'vyanjan', label: 'വ്യഞ്ജനങ്ങൾ', cls: 't-emerald', isNumber: false },
    ...buildNumberTabs('ml')
  ],
  strokeMaps: { digits: ML_DIGITS, letters: ML_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'ml', category: 'swar', rows: ML_SWAR_RAW, strokeMap: ML_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'ml', category: 'vyanjan', rows: ML_VYANJAN_RAW, strokeMap: ML_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
