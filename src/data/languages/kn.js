import { KN_DIGITS } from '../strokes/indicDigits.js';
import { buildIndicLetterItems, buildNumberChunksForLang, buildNumberTabs } from './builder.js';

const KN_SWAR_RAW = [
  ['ಅ','ಅಮ್ಮ','👩','a','Mother','ಸ್ವರಗಳು'],
  ['ಆ','ಆನೆ','🐘','aa','Elephant','ಸ್ವರಗಳು','elephant'],
  ['ಇ','ಇಲಿ','🐭','i','Mouse','ಸ್ವರಗಳು'],
  ['ಈ','ಈರುಳ್ಳಿ','🧅','ee','Onion','ಸ್ವರಗಳು'],
  ['ಉ','ಉಡುಗೊರೆ','🎁','u','Gift','ಸ್ವರಗಳು'],
  ['ಊ','ಊಟ','🍽️','oo','Meal','ಸ್ವರಗಳು'],
  ['ಋ','ಋಷಿ','🧘','ru','Sage','ಸ್ವರಗಳು'],
  ['ಎ','ಎಲೆ','🍃','e','Leaf','ಸ್ವರಗಳು'],
  ['ಏ','ಏಣಿ','🪜','ae','Ladder','ಸ್ವರಗಳು'],
  ['ಐ','ಐದು','✋','ai','Five','ಸ್ವರಗಳು'],
  ['ಒ','ಒಂಟೆ','🐪','o','Camel','ಸ್ವರಗಳು'],
  ['ಓ','ಓದು','📖','oo','Read','ಸ್ವರಗಳು','book'],
  ['ಔ','ಔಷಧ','💊','au','Medicine','ಸ್ವರಗಳು'],
  ['ಅಂ','ಅಂಗಿ','👕','am','Shirt','ಸ್ವರಗಳು'],
  ['ಅಃ','ಅಃ','✨','aha','Visarga','ಸ್ವರಗಳು']
];

const KN_VYANJAN_RAW = [
  ['ಕ','ಕಮಲ','🪷','ka','Lotus','ಕ ವರ್ಗ','lotus'],
  ['ಖ','ಖಡ್ಗ','⚔️','kha','Sword','ಕ ವರ್ಗ'],
  ['ಗ','ಗಡಿಯಾರ','⏰','ga','Clock','ಕ ವರ್ಗ','watch'],
  ['ಘ','ಘಂಟೆ','🔔','gha','Bell','ಕ ವರ್ಗ'],
  ['ಙ','ಙ','✨','nga','Nasal','ಕ ವರ್ಗ'],
  ['ಚ','ಚಮಚ','🥄','cha','Spoon','ಚ ವರ್ಗ'],
  ['ಛ','ಛತ್ರಿ','☂️','chha','Umbrella','ಚ ವರ್ಗ','umbrella'],
  ['ಜ','ಜಹಾಜು','🚢','ja','Ship','ಚ ವರ್ಗ','boat'],
  ['ಝ','ಝರಿ','🌊','jha','Stream','ಚ ವರ್ಗ'],
  ['ಞ','ಞ','✨','nya','Nasal','ಚ ವರ್ಗ'],
  ['ಟ','ಟೊಮ್ಯಾಟೊ','🍅','ṭa','Tomato','ಟ ವರ್ಗ','tomato'],
  ['ಠ','ಠಸ್ಸೆ','💮','ṭha','Stamp','ಟ ವರ್ಗ'],
  ['ಡ','ಡಮರು','🥁','ḍa','Drum','ಟ ವರ್ಗ','drum'],
  ['ಢ','ಢಕ್ಕೆ','🥁','ḍha','Big Drum','ಟ ವರ್ಗ','drum'],
  ['ಣ','ಬಾಣ','🏹','ṇa','Arrow','ಟ ವರ್ಗ'],
  ['ತ','ತಬಲ','🥁','ta','Tabla','ತ ವರ್ಗ','drum'],
  ['ಥ','ಥೈಲಿ','🛍️','tha','Bag','ತ ವರ್ಗ'],
  ['ದ','ದೀಪ','🪔','da','Lamp','ತ ವರ್ಗ'],
  ['ಧ','ಧನುಸ್ಸು','🏹','dha','Bow','ತ ವರ್ಗ'],
  ['ನ','ನವಿಲು','🦚','na','Peacock','ತ ವರ್ಗ'],
  ['ಪ','ಪತಂಗ','🪁','pa','Kite','ಪ ವರ್ಗ','kite'],
  ['ಫ','ಫಲ','🍎','pha','Fruit','ಪ ವರ್ಗ','apple'],
  ['ಬ','ಬಾತುಕೋಳಿ','🦆','ba','Duck','ಪ ವರ್ಗ','duck'],
  ['ಭ','ಭವನ','🏠','bha','Building','ಪ ವರ್ಗ','house'],
  ['ಮ','ಮನೆ','🏠','ma','House','ಪ ವರ್ಗ','house'],
  ['ಯ','ಯಜ್ಞ','🔥','ya','Yajna','ಅಂತಸ್ಥ'],
  ['ರ','ರೈಲು','🚂','ra','Train','ಅಂತಸ್ಥ','train'],
  ['ಲ','ಲಡ್ಡು','🧁','la','Sweet','ಅಂತಸ್ಥ'],
  ['ವ','ವಿಮಾನ','✈️','va','Aeroplane','ಅಂತಸ್ಥ'],
  ['ಶ','ಶಂಖ','🐚','sha','Conch','ಊಷ್ಮ','conch'],
  ['ಷ','ಷಟ್ಕೋಣ','⬡','ṣa','Hexagon','ಊಷ್ಮ'],
  ['ಸ','ಸೂರ್ಯ','☀️','sa','Sun','ಊಷ್ಮ','sun'],
  ['ಹ','ಹಂಸ','🦢','ha','Swan','ಊಷ್ಮ'],
  ['ಳ','ಬಳೆ','💍','ḷa','Bangle','ಅಂತಸ್ಥ']
];

const numItems = buildNumberChunksForLang('kn', KN_DIGITS);

export default {
  code: 'kn',
  name: 'ಕನ್ನಡ',
  englishName: 'Kannada',
  locale: 'kn-IN',
  dir: 'ltr',
  color: '#0d9488',
  fontFamily: "'Noto Sans Kannada', 'Nirmala UI', sans-serif",
  rulingType: 'curved',
  guideSummary: 'mixed (digits: bezier, letters: glyph-fallback)',
  praiseTemplates: [
    (nm, it) => `ಶಭಾಷ್ ${nm}! ತುಂಬಾ ಚೆನ್ನಾಗಿ ${it.spokenLabel} ಬರೆದೆ!`,
    (nm, it) => `ವಾಹ್ ${nm}! ${it.extraPhrase || it.spokenLabel}!`,
    (nm) => `ಅದ್ಭುತ ${nm}!`
  ],
  learnPraise: (nm) => `ಶಭಾಷ್ ${nm}!`,
  voiceTestPhrase: (nm) => `ಶಭಾಷ್ ${nm}! ಕನ್ನಡ ಕಲಿಯೋಣ ಮತ್ತು ಬರೆಯೋಣ!`,
  tabs: [
    { key: 'swar', label: 'ಸ್ವರಗಳು', cls: 't-teal', isNumber: false },
    { key: 'vyanjan', label: 'ವ್ಯಂಜನಗಳು', cls: 't-rose', isNumber: false },
    ...buildNumberTabs('kn')
  ],
  strokeMaps: { digits: KN_DIGITS },
  items: {
    swar: buildIndicLetterItems({ lang: 'kn', category: 'swar', rows: KN_SWAR_RAW, guideType: 'glyph-fallback' }),
    vyanjan: buildIndicLetterItems({ lang: 'kn', category: 'vyanjan', rows: KN_VYANJAN_RAW, guideType: 'glyph-fallback' }),
    ...numItems
  }
};
