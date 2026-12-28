import { DEV_DIGITS, DEV_STROKES } from '../strokes/devanagari.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const HI_SWAR_RAW = [
  ['अ','अनार','🍎','a','Pomegranate','स्वर','pomegranate'],
  ['आ','आम','🥭','aa','Mango','स्वर','mango'],
  ['इ','इमली','🫘','i','Tamarind','स्वर'],
  ['ई','ईख','🎋','ee','Sugarcane','स्वर'],
  ['उ','उल्लू','🦉','u','Owl','स्वर','owl'],
  ['ऊ','ऊन','🧶','oo','Wool','स्वर'],
  ['ऋ','ऋषि','🧘','ri','Sage','स्वर'],
  ['ए','एड़ी','🦶','e','Heel','स्वर'],
  ['ऐ','ऐनक','👓','ai','Glasses','स्वर'],
  ['ओ','ओखली','🥣','o','Mortar','स्वर'],
  ['औ','औषधि','💊','au','Medicine','स्वर'],
  ['अं','अंगूर','🍇','am','Grapes','स्वर','grapes'],
  ['अः','अः नमः','🙏','ah','Visarga','स्वर']
];

const HI_VYANJAN_RAW = [
  ['क','कमल','🪷','ka','Lotus','क वर्ग','lotus'],
  ['ख','खरगोश','🐇','kha','Rabbit','क वर्ग','rabbit'],
  ['ग','गाय','🐄','ga','Cow','क वर्ग'],
  ['घ','घड़ी','⏰','gha','Clock','क वर्ग','watch'],
  ['ङ','ङ','✨','ṅa','Nasal','क वर्ग'],
  ['च','चरखा','🎡','cha','Spinning Wheel','च वर्ग'],
  ['छ','छतरी','☂️','chha','Umbrella','च वर्ग','umbrella'],
  ['ज','जहाज','⛵','ja','Ship','च वर्ग','boat'],
  ['झ','झंडा','🇮🇳','jha','Flag','च वर्ग','flag'],
  ['ञ','ञ','✨','ña','Nasal','च वर्ग'],
  ['ट','टमाटर','🍅','ṭa','Tomato','ट वर्ग','tomato'],
  ['ठ','ठप्पा','💮','ṭha','Stamp','ट वर्ग'],
  ['ड','डमरू','🥁','ḍa','Damru','ट वर्ग','drum'],
  ['ढ','ढोल','🥁','ḍha','Drum','ट वर्ग','drum'],
  ['ण','बाण','🏹','ṇa','Arrow','ट वर्ग'],
  ['त','तरबूज','🍉','ta','Watermelon','त वर्ग','watermelon'],
  ['थ','थर्मस','🧴','tha','Thermos','त वर्ग'],
  ['द','दवात','🖋️','da','Inkpot','त वर्ग'],
  ['ध','धनुष','🏹','dha','Bow','त वर्ग'],
  ['न','नल','🚰','na','Tap','त वर्ग'],
  ['प','पतंग','🪁','pa','Kite','प वर्ग','kite'],
  ['फ','फल','🧺','pha','Fruits','प वर्ग'],
  ['ब','बतख','🦆','ba','Duck','प वर्ग','duck'],
  ['भ','भवन','🏠','bha','House','प वर्ग','house'],
  ['म','मछली','🐟','ma','Fish','प वर्ग','fish'],
  ['य','यज्ञ','🔥','ya','Yajna','अंतःस्थ'],
  ['र','रेल','🚂','ra','Train','अंतःस्थ','train'],
  ['ल','लट्टू','🪀','la','Spinning Top','अंतःस्थ'],
  ['व','वर्षा','🌧️','va','Rain','अंतःस्थ','cloud'],
  ['श','शंख','🐚','sha','Conch','ऊष्म','conch'],
  ['ष','षट्कोण','⬡','ṣa','Hexagon','ऊष्म'],
  ['स','साबुन','🧼','sa','Soap','ऊष्म'],
  ['ह','हिरण','🦌','ha','Deer','ऊष्म'],
  ['क्ष','क्षत्रिय','🛡️','kṣa','Warrior','संयुक्त अक्षर'],
  ['त्र','त्रिशूल','🔱','tra','Trident','संयुक्त अक्षर'],
  ['ज्ञ','ज्ञानी','📚','gya','Scholar','संयुक्त अक्षर','book']
];

const numItems = buildNumberChunksForLang('hi', DEV_DIGITS);

export default {
  code: 'hi',
  name: 'हिन्दी',
  englishName: 'Hindi',
  locale: 'hi-IN',
  dir: 'ltr',
  color: '#ea580c',
  fontFamily: "'Noto Sans Devanagari', 'Nirmala UI', sans-serif",
  rulingType: 'headline',
  guideSummary: 'bezier',
  praiseTemplates: [
    (nm, it) => `शाबाश ${nm}! बहुत बढ़िया ${it.spokenLabel} लिखा!`,
    (nm, it) => `वाह ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `बहुत अच्छे ${nm}! शाबाश!`
  ],
  learnPraise: (nm) => `शाबाश ${nm}!`,
  voiceTestPhrase: (nm) => `शाबाश ${nm}! चलो सीखते और लिखते हैं!`,
  tabs: [
    { key: 'swar', label: 'स्वर', cls: 't-orange', isNumber: false },
    { key: 'vyanjan', label: 'व्यंजन', cls: 't-rose', isNumber: false },
    ...buildNumberTabs('hi')
  ],
  strokeMaps: {
    letters: DEV_STROKES,
    digits: DEV_DIGITS
  },
  items: {
    swar: buildIndicLetterItems({
      lang: 'hi',
      category: 'swar',
      rows: HI_SWAR_RAW,
      strokeMap: DEV_STROKES,
      guideType: 'bezier',
      connector: 'से'
    }),
    vyanjan: buildIndicLetterItems({
      lang: 'hi',
      category: 'vyanjan',
      rows: HI_VYANJAN_RAW,
      strokeMap: DEV_STROKES,
      guideType: 'bezier',
      connector: 'से'
    }),
    ...numItems
  }
};
