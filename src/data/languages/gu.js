import { GU_DIGITS } from '../strokes/indicDigits.js';
import { GU_STROKES } from '../strokes/gujarati.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const GU_SWAR_RAW = [
  ['અ','અજગર','🐍','a','Python','સ્વર'],
  ['આ','આગગાડી','🚂','aa','Train','સ્વર','train'],
  ['ઇ','ઇયળ','🐛','i','Caterpillar','સ્વર'],
  ['ઈ','ઈંડું','🥚','ee','Egg','સ્વર'],
  ['ઉ','ઉંદર','🐭','u','Mouse','સ્વર'],
  ['ઊ','ઊન','🧶','oo','Wool','સ્વર'],
  ['ઋ','ઋષિ','🧘','ru','Sage','સ્વર'],
  ['એ','એરણ','⚒️','e','Anvil','સ્વર'],
  ['ઐ','ઐરાવત','🐘','ai','Elephant','સ્વર','elephant'],
  ['ઓ','ઓશિકું','🛏️','o','Pillow','સ્વર'],
  ['ઔ','ઔષધ','💊','au','Medicine','સ્વર'],
  ['અં','અંગૂઠો','👍','am','Thumb','સ્વર'],
  ['અઃ','અઃ','✨','aha','Visarga','સ્વર']
];

const GU_VYANJAN_RAW = [
  ['ક','કમળ','🪷','ka','Lotus','ક વર્ગ','lotus'],
  ['ખ','ખટારો','🚚','kha','Truck','ક વર્ગ'],
  ['ગ','ગણપતિ','🐘','ga','Ganpati','ક વર્ગ','elephant'],
  ['ઘ','ઘર','🏠','gha','House','ક વર્ગ','house'],
  ['ચ','ચકલી','🐦','cha','Sparrow','ચ વર્ગ'],
  ['છ','છત્રી','☂️','chha','Umbrella','ચ વર્ગ','umbrella'],
  ['જ','જમરુખ','🍐','ja','Guava','ચ વર્ગ'],
  ['ઝ','ઝાડ','🌳','jha','Tree','ચ વર્ગ'],
  ['ટ','ટપાલી','📬','ṭa','Postman','ટ વર્ગ'],
  ['ઠ','ઠળિયો','🌰','ṭha','Seed','ટ વર્ગ'],
  ['ડ','ડગલો','🧥','ḍa','Coat','ટ વર્ગ'],
  ['ઢ','ઢગલો','⛰️','ḍha','Heap','ટ વર્ગ'],
  ['ણ','ફેણ','🐍','ṇa','Hood','ટ વર્ગ'],
  ['ત','તલવાર','⚔️','ta','Sword','ત વર્ગ'],
  ['થ','થાળી','🍽️','tha','Plate','ત વર્ગ'],
  ['દ','દડો','⚽','da','Ball','ત વર્ગ','ball'],
  ['ધ','ધજા','🚩','dha','Flag','ત વર્ગ','flag'],
  ['ન','નગારું','🥁','na','Drum','ત વર્ગ','drum'],
  ['પ','પતંગ','🪁','pa','Kite','પ વર્ગ','kite'],
  ['ફ','ફાનસ','🏮','pha','Lantern','પ વર્ગ'],
  ['બ','બતક','🦆','ba','Duck','પ વર્ગ','duck'],
  ['ભ','ભમરડો','🪀','bha','Spinning Top','પ વર્ગ'],
  ['મ','મરચું','🌶️','ma','Chili','પ વર્ગ'],
  ['ય','યતિ','🧘','ya','Monk','અંતઃસ્થ'],
  ['ર','રમકડું','🧸','ra','Toy','અંતઃસ્થ'],
  ['લ','લખોટી','🔮','la','Marble','અંતઃસ્થ'],
  ['વ','વહાણ','🚢','va','Ship','અંતઃસ્થ','boat'],
  ['શ','શરણાઈ','🎺','sha','Shehnai','ઊષ્મ'],
  ['ષ','ષટ્કોણ','⬡','ṣa','Hexagon','ઊષ્મ'],
  ['સ','સસલું','🐇','sa','Rabbit','ઊષ્મ','rabbit'],
  ['હ','હરણ','🦌','ha','Deer','ઊષ્મ'],
  ['ળ','નળ','🚰','ḷa','Tap','વિશેષ'],
  ['ક્ષ','ક્ષત્રિય','🛡️','kṣa','Warrior','સંયુક્ત'],
  ['જ્ઞ','જ્ઞાની','📚','gya','Scholar','સંયુક્ત','book']
];

const numItems = buildNumberChunksForLang('gu', GU_DIGITS);

export default {
  code: 'gu',
  name: 'ગુજરાતી',
  englishName: 'Gujarati',
  locale: 'gu-IN',
  dir: 'ltr',
  color: '#9333ea',
  fontFamily: "'Noto Sans Gujarati', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `શાબાશ ${nm}! સરસ ${it.spokenLabel} લખ્યું!`,
    (nm, it) => `વાહ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `બહુ સરસ ${nm}!`
  ],
  learnPraise: (nm) => `શાબાશ ${nm}!`,
  voiceTestPhrase: (nm) => `શાબાશ ${nm}! ચાલો ગુજરાતી શીખીએ અને લખીએ!`,
  tabs: [
    { key: 'swar', label: 'સ્વર', cls: 't-orange', isNumber: false },
    { key: 'vyanjan', label: 'વ્યંજન', cls: 't-teal', isNumber: false },
    ...buildNumberTabs('gu')
  ],
  strokeMaps: { digits: GU_DIGITS, letters: GU_STROKES },
  items: {
    swar: buildIndicLetterItems({ lang: 'gu', category: 'swar', rows: GU_SWAR_RAW, strokeMap: GU_STROKES, guideType: 'bezier' }),
    vyanjan: buildIndicLetterItems({ lang: 'gu', category: 'vyanjan', rows: GU_VYANJAN_RAW, strokeMap: GU_STROKES, guideType: 'bezier' }),
    ...numItems
  }
};
