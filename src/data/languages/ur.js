import { UR_DIGITS } from '../strokes/indicDigits.js';
import { UR_STROKES } from '../strokes/urdu.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

// Urdu Alphabet (Alif to Bari Ye) — FULL RTL layout + hand-authored monoline Bezier strokes!
const UR_LETTERS_RAW = [
  ['ا','انار','🍎','Alif','Pomegranate','حروفِ تہجی','pomegranate'],
  ['آ','آم','🥭','Alif Madda','Mango','حروفِ تہجی','mango'],
  ['ب','بلی','🐱','Be','Cat','حروفِ تہجی','cat'],
  ['پ','پتنگ','🪁','Pe','Kite','حروفِ تہجی','kite'],
  ['ت','تربوز','🍉','Te','Watermelon','حروفِ تہجی','watermelon'],
  ['ٹ','ٹماٹر','🍅','Ṭe','Tomato','حروفِ تہجی','tomato'],
  ['ث','ثمر','🍇','Se','Fruit','حروفِ تہجی','grapes'],
  ['ج','جہاز','🚢','Jim','Ship','حروفِ تہجی','boat'],
  ['چ','چڑیا','🐦','Che','Sparrow','حروفِ تہجی'],
  ['ح','حلوہ','🧁','He','Sweet','حروفِ تہجی'],
  ['خ','خرگوش','🐇','Khe','Rabbit','حروفِ تہجی','rabbit'],
  ['د','درخت','🌳','Dal','Tree','حروفِ تہجی'],
  ['ڈ','ڈھول','🥁','Ḍal','Drum','حروفِ تہجی','drum'],
  ['ذ','ذخیرہ','📦','Zal','Treasure','حروفِ تہجی'],
  ['ر','ریل','🚂','Re','Train','حروفِ تہجی','train'],
  ['ڑ','پہاڑ','⛰️','Ṛe','Mountain','حروفِ تہجی'],
  ['ز','زیبرا','🦓','Ze','Zebra','حروفِ تہجی','zebra'],
  ['ژ','ژالہ','🌨️','Zhe','Hail','حروفِ تہجی','cloud'],
  ['س','سیب','🍎','Sin','Apple','حروفِ تہجی','apple'],
  ['ش','شیر','🦁','Shin','Lion','حروفِ تہجی','lion'],
  ['ص','صابن','🧼','Swad','Soap','حروفِ تہجی'],
  ['ض','ضیا','☀️','Zwad','Light','حروفِ تہجی','sun'],
  ['ط','طوطا','🦜','Toe','Parrot','حروفِ تہجی','parrot'],
  ['ظ','ظرف','🏺','Zoe','Vessel','حروفِ تہجی','jug'],
  ['ع','عینک','👓','Ain','Glasses','حروفِ تہجی'],
  ['غ','غبارہ','🎈','Ghain','Balloon','حروفِ تہجی'],
  ['ف','فوارہ','⛲','Fe','Fountain','حروفِ تہجی'],
  ['ق','قلم','🖊️','Qaf','Pen','حروفِ تہجی'],
  ['ک','کتاب','📘','Kaf','Book','حروفِ تہجی','book'],
  ['گ','گیند','⚽','Gaf','Ball','حروفِ تہجی','ball'],
  ['ل','لیموں','🍋','Lam','Lemon','حروفِ تہجی','lemon'],
  ['م','مچھلی','🐟','Mim','Fish','حروفِ تہجی','fish'],
  ['ن','ناشپاتی','🍐','Nun','Pear','حروفِ تہجی'],
  ['ں','ماں','👩','Nun Ghunna','Mother','حروفِ تہجی'],
  ['و','ورق','📄','Wao','Page','حروفِ تہجی'],
  ['ہ','ہاتھی','🐘','He','Elephant','حروفِ تہجی','elephant'],
  ['ء','چائے','🍵','Hamza','Tea','حروفِ تہجی'],
  ['ی','یکہ','🛞','Chhoti Ye','Carriage','حروفِ تہجی'],
  ['ے','تارے','⭐','Bari Ye','Stars','حروفِ تہجی','star']
];

const numItems = buildNumberChunksForLang('ur', UR_DIGITS);

export default {
  code: 'ur',
  name: 'اردو',
  englishName: 'Urdu',
  locale: 'ur-IN',
  dir: 'rtl',
  color: '#4338ca',
  fontFamily: "'Noto Nastaliq Urdu', 'Noto Naskh Arabic', serif",
  rulingType: 'urdu-rtl',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `شاباش ${nm}! بہت اچھا ${it.spokenLabel} لکھا!`,
    (nm, it) => `واہ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `بہت خوب ${nm}!`
  ],
  learnPraise: (nm) => `شاباش ${nm}!`,
  voiceTestPhrase: (nm) => `شاباش ${nm}! آئیں اردو سیکھیں اور لکھیں!`,
  tabs: [
    { key: 'letters', label: 'حروفِ تہجی', cls: 't-orange', isNumber: false },
    ...buildNumberTabs('ur')
  ],
  strokeMaps: {
    letters: UR_STROKES,
    digits: UR_DIGITS
  },
  items: {
    letters: buildIndicLetterItems({
      lang: 'ur',
      category: 'letters',
      rows: UR_LETTERS_RAW,
      strokeMap: UR_STROKES,
      guideType: 'bezier'
    }),
    ...numItems
  }
};
