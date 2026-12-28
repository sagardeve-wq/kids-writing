import { DEV_DIGITS, DEV_STROKES } from '../strokes/devanagari.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

// Exact Marathi conventions preserved from index_4.html:
// Swar ending with ऋ, Vyanjan with ळ, क्ष, ज्ञ, ख–खरबूज, घ–घड्याळ, त–तलवार, ळ–बाळ, ribbon-loop ४!
const MR_SWAR_RAW = [
  ['अ','अननस','🍍','a','Pineapple','स्वर','pineapple'],
  ['आ','आई','👩','aa','Mother','स्वर'],
  ['इ','इमारत','🏢','i','Building','स्वर'],
  ['ई','ईडलिंबू','🍋','ee','Citron Lemon','स्वर','lemon'],
  ['उ','उखळ','🥣','u','Mortar','स्वर'],
  ['ऊ','ऊस','🎋','oo','Sugarcane','स्वर'],
  ['ए','एडका','🐏','e','Ram','स्वर'],
  ['ऐ','ऐरावत','🐘','ai','Elephant','स्वर','elephant'],
  ['ओ','ओझेवाला','🎒','o','Porter','स्वर'],
  ['औ','औषध','💊','au','Medicine','स्वर'],
  ['अं','अंगठी','💍','am','Ring','स्वर'],
  ['अः','अः','✨','ah','Visarga','स्वर'],
  ['ऋ','ऋषी','🧘','ri','Sage','स्वर']
];

const MR_VYANJAN_RAW = [
  ['क','कमळ','🪷','ka','Lotus','क वर्ग','lotus'],
  ['ख','खरबूज','🍈','kha','Muskmelon','क वर्ग'],
  ['ग','गणपती','🐘','ga','Ganpati','क वर्ग','elephant'],
  ['घ','घड्याळ','⏰','gha','Clock','क वर्ग','watch'],
  ['ङ','ङ','✨','ṅa','Nasal','क वर्ग'],
  ['च','चमचा','🥄','cha','Spoon','च वर्ग'],
  ['छ','छत्री','☂️','chha','Umbrella','च वर्ग','umbrella'],
  ['ज','जहाज','🚢','ja','Ship','च वर्ग','boat'],
  ['झ','झबले','👗','jha','Frock','च वर्ग'],
  ['ञ','ञ','✨','ña','Nasal','च वर्ग'],
  ['ट','टरबूज','🍉','ṭa','Watermelon','ट वर्ग','watermelon'],
  ['ठ','ठसा','💮','ṭha','Stamp','ट वर्ग'],
  ['ड','डमरू','🥁','ḍa','Damru','ट वर्ग','drum'],
  ['ढ','ढग','☁️','ḍha','Cloud','ट वर्ग','cloud'],
  ['ण','बाण','🏹','ṇa','Arrow','ट वर्ग'],
  ['त','तलवार','⚔️','ta','Sword','त वर्ग'],
  ['थ','थवा','🐦','tha','Flock','त वर्ग'],
  ['द','दरवाजा','🚪','da','Door','त वर्ग'],
  ['ध','धबधबा','🌊','dha','Waterfall','त वर्ग'],
  ['न','नळ','🚰','na','Tap','त वर्ग'],
  ['प','पतंग','🪁','pa','Kite','प वर्ग','kite'],
  ['फ','फळे','🧺','pha','Fruits','प वर्ग'],
  ['ब','बरणी','🫙','ba','Jar','प वर्ग','jug'],
  ['भ','भटजी','🙏','bha','Priest','प वर्ग'],
  ['म','मका','🌽','ma','Corn','प वर्ग','corn'],
  ['य','यज्ञ','🔥','ya','Yajna','अंतःस्थ'],
  ['र','रथ','🛞','ra','Chariot','अंतःस्थ'],
  ['ल','लसूण','🧄','la','Garlic','अंतःस्थ'],
  ['व','वजन','🏋️','va','Weight','अंतःस्थ'],
  ['श','शहामृग','🦩','sha','Ostrich','ऊष्म'],
  ['ष','षट्कोन','⬡','ṣa','Hexagon','ऊष्म'],
  ['स','ससा','🐇','sa','Rabbit','ऊष्म','rabbit'],
  ['ह','हत्ती','🐘','ha','Elephant','ऊष्म','elephant'],
  ['ळ','बाळ','👶','ḷa','Baby','विशेष व संयुक्त'],
  ['क्ष','क्षत्रिय','🛡️','kṣa','Warrior','विशेष व संयुक्त'],
  ['ज्ञ','ज्ञानेश्वर','📘','dnya','Dnyaneshwar','विशेष व संयुक्त','book']
];

const numItems = buildNumberChunksForLang('mr', DEV_DIGITS);

export default {
  code: 'mr',
  name: 'मराठी',
  englishName: 'Marathi',
  locale: 'mr-IN',
  dir: 'ltr',
  color: '#059669',
  fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif",
  rulingType: 'headline',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `शाब्बास ${nm}! खूप छान ${it.spokenLabel} लिहिला!`,
    (nm, it) => `वाह ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `खूप छान ${nm}! शाब्बास!`
  ],
  learnPraise: (nm) => `शाब्बास ${nm}!`,
  voiceTestPhrase: (nm) => `शाब्बास ${nm}! चला शिकूया आणि लिहूया!`,
  tabs: [
    { key: 'swar', label: 'स्वर', cls: 't-emerald', isNumber: false },
    { key: 'vyanjan', label: 'व्यंजने', cls: 't-teal', isNumber: false },
    ...buildNumberTabs('mr')
  ],
  strokeMaps: {
    letters: DEV_STROKES,
    digits: DEV_DIGITS
  },
  items: {
    swar: buildIndicLetterItems({
      lang: 'mr',
      category: 'swar',
      rows: MR_SWAR_RAW,
      strokeMap: DEV_STROKES,
      guideType: 'bezier',
      connector: ''
    }),
    vyanjan: buildIndicLetterItems({
      lang: 'mr',
      category: 'vyanjan',
      rows: MR_VYANJAN_RAW,
      strokeMap: DEV_STROKES,
      guideType: 'bezier',
      connector: ''
    }),
    ...numItems
  }
};
