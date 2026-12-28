// Native number words 1–50 + English phonetic hints for all 13 supported languages.
// Hindi 1–20 and Marathi 1–20 preserved verbatim from index_4.html.

export const DIGIT_MAPS = {
  en: ['0','1','2','3','4','5','6','7','8','9'],
  hi: ['०','१','२','३','४','५','६','७','८','९'],
  mr: ['०','१','२','३','४','५','६','७','८','९'],
  bn: ['০','১','২','৩','৪','৫','৬','৭','৮','৯'],
  as: ['০','১','২','৩','৪','৫','৬','৭','৮','৯'],
  te: ['౦','౧','౨','౩','౪','౫','౬','౭','౮','౯'],
  ta: ['௦','௧','௨','௩','௪','௫','௬','௭','௮','௯'],
  gu: ['૦','૧','૨','૩','૪','૫','૬','૭','૮','૯'],
  kn: ['೦','೧','೨','೩','೪','೫','೬','೭','೮','೯'],
  ml: ['൦','൧','൨','൩','൪','൫','൬','൭','൮','൯'],
  pa: ['੦','੧','੨','੩','੪','੫','੬','੭','੮','੯'],
  or: ['୦','୧','୨','୩','୪','୫','୬','୭','୮','୯'],
  ur: ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹']
};

export function toNativeNumeral(lang, n) {
  const map = DIGIT_MAPS[lang] || DIGIT_MAPS.en;
  return String(n).split('').map((d) => map[Number(d)]).join('');
}

export const COUNT_ICONS = ['🍎','⭐','🌸','🎈','🦋','🍓','🐥','🚗','🧁','🐟'];

// Format: [nativeWord, englishPhonetic]
export const NUM_WORDS_50 = {
  en: [
    ['One','One'],['Two','Two'],['Three','Three'],['Four','Four'],['Five','Five'],
    ['Six','Six'],['Seven','Seven'],['Eight','Eight'],['Nine','Nine'],['Ten','Ten'],
    ['Eleven','Eleven'],['Twelve','Twelve'],['Thirteen','Thirteen'],['Fourteen','Fourteen'],['Fifteen','Fifteen'],
    ['Sixteen','Sixteen'],['Seventeen','Seventeen'],['Eighteen','Eighteen'],['Nineteen','Nineteen'],['Twenty','Twenty'],
    ['Twenty-One','21'],['Twenty-Two','22'],['Twenty-Three','23'],['Twenty-Four','24'],['Twenty-Five','25'],
    ['Twenty-Six','26'],['Twenty-Seven','27'],['Twenty-Eight','28'],['Twenty-Nine','29'],['Thirty','Thirty'],
    ['Thirty-One','31'],['Thirty-Two','32'],['Thirty-Three','33'],['Thirty-Four','34'],['Thirty-Five','35'],
    ['Thirty-Six','36'],['Thirty-Seven','37'],['Thirty-Eight','38'],['Thirty-Nine','39'],['Forty','Forty'],
    ['Forty-One','41'],['Forty-Two','42'],['Forty-Three','43'],['Forty-Four','44'],['Forty-Five','45'],
    ['Forty-Six','46'],['Forty-Seven','47'],['Forty-Eight','48'],['Forty-Nine','49'],['Fifty','Fifty']
  ],
  hi: [
    ['एक','Ek'],['दो','Do'],['तीन','Teen'],['चार','Chaar'],['पाँच','Paanch'],
    ['छह','Chhah'],['सात','Saat'],['आठ','Aath'],['नौ','Nau'],['दस','Das'],
    ['ग्यारह','Gyaarah'],['बारह','Baarah'],['तेरह','Terah'],['चौदह','Chaudah'],['पंद्रह','Pandrah'],
    ['सोलह','Solah'],['सत्रह','Satrah'],['अठारह','Athaarah'],['उन्नीस','Unnees'],['बीस','Bees'],
    ['इक्कीस','Ikkees'],['बाईस','Baaees'],['तेईस','Te-ees'],['चौबीस','Chaubees'],['पच्चीस','Pachchees'],
    ['छब्बीस','Chhabbees'],['सत्ताईस','Satta-ees'],['अट्ठाईस','Attha-ees'],['उनतीस','Untees'],['तीस','Tees'],
    ['इकतीस','Ikatees'],['बत्तीस','Battees'],['तैंतीस','Taintees'],['चौंतीस','Chauntees'],['पैंतीस','Paintees'],
    ['छत्तीस','Chhattees'],['सैंतीस','Saintees'],['अड़तीस','Adtees'],['उनतालीस','Untaalees'],['चालीस','Chaalees'],
    ['इकतालीस','Ikataalees'],['बयालीस','Bayaalees'],['तैंतालीस','Taintaalees'],['चवालीस','Chawaalees'],['पैंतालीस','Paintaalees'],
    ['छियालीस','Chhiyaalees'],['सैंतालीस','Saintaalees'],['अड़तालीस','Adtaalees'],['उनचास','Unchaas'],['पचास','Pachaas']
  ],
  mr: [
    ['एक','Ek'],['दोन','Don'],['तीन','Teen'],['चार','Chaar'],['पाच','Paach'],
    ['सहा','Saha'],['सात','Saat'],['आठ','Aath'],['नऊ','Nau'],['दहा','Daha'],
    ['अकरा','Akra'],['बारा','Bara'],['तेरा','Tera'],['चौदा','Chauda'],['पंधरा','Pandhra'],
    ['सोळा','Sola'],['सतरा','Satra'],['अठरा','Athra'],['एकोणीस','Ekonis'],['वीस','Vees'],
    ['एकवीस','Ekvees'],['बावीस','Baavees'],['तेवीस','Tevees'],['चोवीस','Chovees'],['पंचवीस','Panchvees'],
    ['सव्वीस','Savvees'],['सत्तावीस','Sattavees'],['अठ्ठावीस','Atthavees'],['एकोणतीस','Ekontees'],['तीस','Tees'],
    ['एकतीस','Ektees'],['बत्तीस','Battees'],['तेहतीस','Tehtees'],['चौतीस','Chautees'],['पस्तीस','Pastees'],
    ['छत्तीस','Chhattees'],['सदतीस','Sadtees'],['अडतीस','Adtees'],['एकोणचाळीस','Ekonchalis'],['चाळीस','Chalis'],
    ['एकेचाळीस','Ekechalis'],['बेचाळीस','Bechalis'],['त्रेचाळीस','Trechalis'],['चव्वेचाळीस','Chavvechalis'],['पंचेचाळीस','Panchechalis'],
    ['सेहेचाळीस','Sehechalis'],['सत्तेचाळीस','Sattechalis'],['अठ्ठेचाळीस','Atthechalis'],['एकोणपन्नास','Ekonpannas'],['पन्नास','Pannas']
  ],
  bn: [
    ['এক','Ek'],['দুই','Dui'],['তিন','Teen'],['চার','Chaar'],['পাঁচ','Paanch'],
    ['ছয়','Chhoy'],['সাত','Saat'],['আট','Aat'],['নয়','Noy'],['দশ','Dosh'],
    ['এগারো','Egaro'],['বারো','Baro'],['তেরো','Tero'],['চোদ্দো','Choddo'],['পনেরো','Ponero'],
    ['ষোলো','Sholo'],['সতেরো','Shotero'],['আঠারো','Atharo'],['উনিশ','Unish'],['কুড়ি','Kuri'],
    ['একুশ','Ekush'],['বাইশ','Baish'],['তেইশ','Teish'],['চব্বিশ','Chobbish'],['পঁচিশ','Ponchish'],
    ['ছাব্বিশ','Chhabbish'],['সাতাশ','Shatash'],['আটাশ','Atash'],['উনত্রিশ','Untrish'],['ত্রিশ','Trish'],
    ['একত্রিশ','Ektrish'],['বত্রিশ','Botrish'],['তেত্রিশ','Tetrish'],['চৌত্রিশ','Choutrish'],['পঁয়ত্রিশ','Poytrish'],
    ['ছত্রিশ','Chhotrish'],['সাঁইত্রিশ','Saitrish'],['আটত্রিশ','Attrish'],['উনচল্লিশ','Unchollish'],['চল্লিশ','Chollish'],
    ['একচল্লিশ','Ekchollish'],['বিয়াল্লিশ','Biyallish'],['তেতাল্লিশ','Tetallish'],['চুয়াল্লিশ','Chuallish'],['পঁয়তাল্লিশ','Poytallish'],
    ['ছেচল্লিশ','Chhechollish'],['সাতচল্লিশ','Satchollish'],['আটচল্লিশ','Atchollish'],['উনপঞ্চাশ','Unponchash'],['পঞ্চাশ','Ponchash']
  ],
  as: [
    ['এক','Ek'],['দুই','Dui'],['তিনি','Tini'],['চাৰি','Sari'],['পাঁচ','Paas'],
    ['ছয়','Soy'],['সাত','Xaat'],['আঠ','Aath'],['ন','No'],['দহ','Doh'],
    ['এঘাৰ','Egharo'],['বাৰ','Baro'],['তেৰ','Tero'],['চৈধ্য','Soidhyo'],['পোন্ধৰ','Pondhoro'],
    ['ষোল্ল','Xollo'],['সোতৰ','Xotoro'],['ওঠৰ','Othoro'],['ঊনৈশ','Unoish'],['বিশ','Bish'],
    ['একৈশ','Ekoish'],['বাইশ','Baish'],['তেইশ','Teish'],['চব্বিশ','Sobbish'],['পঁচিশ','Posish'],
    ['ছাব্বিশ','Sabbish'],['সাতাইশ','Xataish'],['আঠাইশ','Athaish'],['ঊনত্ৰিশ','Unatrish'],['ত্ৰিশ','Trish'],
    ['একত্ৰিশ','Ektrish'],['বত্ৰিশ','Botrish'],['তেত্ৰিশ','Tetrish'],['চৌত্ৰিশ','Soutrish'],['পঁয়ত্ৰিশ','Poytrish'],
    ['ছয়ত্ৰিশ','Soytrish'],['সাতত্ৰিশ','Xaattrish'],['আঠত্ৰিশ','Aathtrish'],['ঊনচল্লিশ','Unasollish'],['চল্লিশ','Sollish'],
    ['একচল্লিশ','Eksollish'],['বিয়াল্লিশ','Biyallish'],['তেতাল্লিশ','Tetallish'],['চৌয়াল্লিশ','Souallish'],['পঁয়তাল্লিশ','Poytallish'],
    ['ছয়চল্লিশ','Soysollish'],['সাতচল্লিশ','Xaatsollish'],['আঠচল্লিশ','Aathsollish'],['ঊনপঞ্চাশ','Unaponchash'],['পঞ্চাশ','Ponchash']
  ],
  te: [
    ['ఒకటి','Okati'],['రెండు','Rendu'],['మూడు','Moodu'],['నాలుగు','Naalugu'],['ఐదు','Aidu'],
    ['ఆరు','Aaru'],['ఏడు','Edu'],['ఎనిమిది','Enimidi'],['తొమ్మిది','Tommidi'],['పది','Padi'],
    ['పదకొండు','Padakondu'],['పన్నెండు','Pannendu'],['పదమూడు','Padamoodu'],['పద్నాలుగు','Padnaalugu'],['పదిహేను','Padihenu'],
    ['పదహారు','Padahaaru'],['పదిహేడు','Padihedu'],['పద్దెనిమిది','Paddenimidi'],['పంతొమ్మిది','Pantommidi'],['ఇరవై','Iravai'],
    ['ఇరవై ఒకటి','Iravai Okati'],['ఇరవై రెండు','Iravai Rendu'],['ఇరవై మూడు','Iravai Moodu'],['ఇరవై నాలుగు','Iravai Naalugu'],['ఇరవై ఐదు','Iravai Aidu'],
    ['ఇరవై ఆరు','Iravai Aaru'],['ఇరవై ఏడు','Iravai Edu'],['ఇరవై ఎనిమిది','Iravai Enimidi'],['ఇరవై తొమ్మిది','Iravai Tommidi'],['ముప్పై','Muppai'],
    ['ముప్పై ఒకటి','Muppai Okati'],['ముప్పై రెండు','Muppai Rendu'],['ముప్పై మూడు','Muppai Moodu'],['ముప్పై నాలుగు','Muppai Naalugu'],['ముప్పై ఐదు','Muppai Aidu'],
    ['ముప్పై ఆరు','Muppai Aaru'],['ముప్పై ఏడు','Muppai Edu'],['ముప్పై ఎనిమిది','Muppai Enimidi'],['ముప్పై తొమ్మిది','Muppai Tommidi'],['నలభై','Nalbhai'],
    ['నలభై ఒకటి','Nalbhai Okati'],['నలభై రెండు','Nalbhai Rendu'],['నలభై మూడు','Nalbhai Moodu'],['నలభై నాలుగు','Nalbhai Naalugu'],['నలభై ఐదు','Nalbhai Aidu'],
    ['నలభై ఆరు','Nalbhai Aaru'],['నలభై ఏడు','Nalbhai Edu'],['నలభై ఎనిమిది','Nalbhai Enimidi'],['నలభై తొమ్మిది','Nalbhai Tommidi'],['యాభై','Yaabhai']
  ],
  ta: [
    ['ஒன்று','Ondru'],['இரண்டு','Irandu'],['மூன்று','Moondru'],['நான்கு','Naanku'],['ஐந்து','Ainthu'],
    ['ஆறு','Aaru'],['ஏழு','Ezhu'],['எட்டு','Ettu'],['ஒன்பது','Onbathu'],['பத்து','Pathu'],
    ['பதினொன்று','Pathinondru'],['பன்னிரண்டு','Pannirandu'],['பதின்மூன்று','Pathinmoondru'],['பதினான்கு','Pathinaanku'],['பதினைந்து','Pathinainthu'],
    ['பதினாறு','Pathinaaru'],['பதினேழு','Pathinezhu'],['பதினெட்டு','Pathinettu'],['பத்தொன்பது','Pathonbathu'],['இருபது','Irupathu'],
    ['இருபத்தொன்று','Irupathondru'],['இருபத்திரண்டு','Irupathirandu'],['இருபத்து மூன்று','Irupathu Moondru'],['இருபத்து நான்கு','Irupathu Naanku'],['இருபத்து ஐந்து','Irupathu Ainthu'],
    ['இருபத்து ஆறு','Irupathu Aaru'],['இருபத்து ஏழு','Irupathu Ezhu'],['இருபத்து எட்டு','Irupathu Ettu'],['இருபத்து ஒன்பது','Irupathu Onbathu'],['முப்பது','Muppathu'],
    ['முப்பத்தொன்று','Muppathondru'],['முப்பத்திரண்டு','Muppathirandu'],['முப்பத்து மூன்று','Muppathu Moondru'],['முப்பத்து நான்கு','Muppathu Naanku'],['முப்பத்து ஐந்து','Muppathu Ainthu'],
    ['முப்பத்து ஆறு','Muppathu Aaru'],['முப்பத்து ஏழு','Muppathu Ezhu'],['முப்பத்து எட்டு','Muppathu Ettu'],['முப்பத்து ஒன்பது','Muppathu Onbathu'],['நாற்பது','Naarpathu'],
    ['நாற்பத்தொன்று','Naarpathondru'],['நாற்பத்திரண்டு','Naarpathirandu'],['நாற்பத்து மூன்று','Naarpathu Moondru'],['நாற்பத்து நான்கு','Naarpathu Naanku'],['நாற்பத்து ஐந்து','Naarpathu Ainthu'],
    ['நாற்பத்து ஆறு','Naarpathu Aaru'],['நாற்பத்து ஏழு','Naarpathu Ezhu'],['நாற்பத்து எட்டு','Naarpathu Ettu'],['நாற்பத்து ஒன்பது','Naarpathu Onbathu'],['ஐம்பது','Aimbathu']
  ],
  gu: [
    ['એક','Ek'],['બે','Be'],['ત્રણ','Tran'],['ચાર','Chaar'],['પાંચ','Paanch'],
    ['છ','Chha'],['સાત','Saat'],['આઠ','Aath'],['નવ','Nav'],['દસ','Das'],
    ['અગિયાર','Agiyaar'],['બાર','Baar'],['તેર','Ter'],['ચૌદ','Chaud'],['પંદર','Pandar'],
    ['સોળ','Sol'],['સત્તર','Sattar'],['અઢાર','Adhaar'],['ઓગણીસ','Oganees'],['વીસ','Vees'],
    ['એકવીસ','Ekvees'],['બાવીસ','Baavees'],['તેવીસ','Tevees'],['ચોવીસ','Chovees'],['પચ્ચીસ','Pachchees'],
    ['છવ્વીસ','Chhavvees'],['સત્તાવીસ','Sattaavees'],['અઠ્ઠાવીસ','Atthaavees'],['ઓગણત્રીસ','Ogantrees'],['ત્રીસ','Trees'],
    ['એકત્રીસ','Ektrees'],['બત્રીસ','Batrees'],['તેત્રીસ','Tetrees'],['ચોત્રીસ','Chotrees'],['પાંત્રીસ','Paantrees'],
    ['છત્રીસ','Chhatrees'],['સાડત્રીસ','Saadtrees'],['આડત્રીસ','Aadtrees'],['ઓગણચાલીસ','Oganchalis'],['ચાલીસ','Chaalis'],
    ['એકતાલીસ','Ektaalis'],['બેતાલીસ','Betaalis'],['તેતાલીસ','Tetaalis'],['ચુંમાલીસ','Chunmaalis'],['પિસ્તાલીસ','Pistaalis'],
    ['છેતાલીસ','Chhetaalis'],['સુડતાલીસ','Sudtaalis'],['અડતાલીસ','Adtaalis'],['ઓગણપચાસ','Oganpachaas'],['પચાસ','Pachaas']
  ],
  kn: [
    ['ಒಂದು','Ondu'],['ಎರಡು','Eradu'],['ಮೂರು','Mooru'],['ನಾಲ್ಕು','Naalku'],['ಐದು','Aidu'],
    ['ಆರು','Aaru'],['ಏಳು','Elu'],['ಎಂಟು','Entu'],['ಒಂಬತ್ತು','Ombattu'],['ಹತ್ತು','Hattu'],
    ['ಹನ್ನೊಂದು','Hannondu'],['ಹನ್ನೆರಡು','Hanneradu'],['ಹದಿಮೂರು','Hadimooru'],['ಹದಿನಾಲ್ಕು','Hadinaalku'],['ಹದಿನೈದು','Hadinaidu'],
    ['ಹದಿನಾರು','Hadinaaru'],['ಹದಿನೇಳು','Hadinelu'],['ಹದಿನೆಂಟು','Hadinentu'],['ಹತ್ತೊಂಬತ್ತು','Hattombattu'],['ಇಪ್ಪತ್ತು','Ippattu'],
    ['ಇಪ್ಪತ್ತೊಂದು','Ippattondu'],['ಇಪ್ಪತ್ತೆರಡು','Ippatteradu'],['ಇಪ್ಪತ್ತಮೂರು','Ippattamooru'],['ಇಪ್ಪತ್ತನಾಲ್ಕು','Ippattanaalku'],['ಇಪ್ಪತ್ತೈದು','Ippattaidu'],
    ['ಇಪ್ಪತ್ತಾರು','Ippattaaru'],['ಇಪ್ಪತ್ತೇಳು','Ippattelu'],['ಇಪ್ಪತ್ತೆಂಟು','Ippattentu'],['ಇಪ್ಪತ್ತೊಂಬತ್ತು','Ippattombattu'],['ಮೂವತ್ತು','Moovattu'],
    ['ಮೂವತ್ತೊಂದು','Moovattondu'],['ಮೂವತ್ತೆರಡು','Moovatteradu'],['ಮೂವತ್ತಮೂರು','Moovattamooru'],['ಮೂವತ್ತನಾಲ್ಕು','Moovattanaalku'],['ಮೂವತ್ತೈದು','Moovattaidu'],
    ['ಮೂವತ್ತಾರು','Moovattaaru'],['ಮೂವತ್ತೇಳು','Moovattelu'],['ಮೂವತ್ತೆಂಟು','Moovattentu'],['ಮೂವತ್ತೊಂಬತ್ತು','Moovattombattu'],['ನಲವತ್ತು','Nalavattu'],
    ['ನಲವತ್ತೊಂದು','Nalavattondu'],['ನಲವತ್ತೆರಡು','Nalavatteradu'],['ನಲವತ್ತಮೂರು','Nalavattamooru'],['ನಲವತ್ತನಾಲ್ಕು','Nalavattanaalku'],['ನಲವತ್ತೈದು','Nalavattaidu'],
    ['ನಲವತ್ತಾರು','Nalavattaaru'],['ನಲವತ್ತೇಳು','Nalavattelu'],['ನಲವತ್ತೆಂಟು','Nalavattentu'],['ನಲವತ್ತೊಂಬತ್ತು','Nalavattombattu'],['ಐವತ್ತು','Aivattu']
  ],
  ml: [
    ['ഒന്ന്','Onnu'],['രണ്ട്','Randu'],['മൂന്ന്','Moonnu'],['നാല്','Naalu'],['അഞ്ച്','Anchu'],
    ['ആറ്','Aaru'],['ഏഴ്','Ezhu'],['എട്ട്','Ettu'],['ഒൻപത്','Onpathu'],['പത്ത്','Pathu'],
    ['പതിനൊന്ന്','Pathinonnu'],['പന്ത്രണ്ട്','Panthrandu'],['പതിമൂന്ന്','Pathimoonnu'],['പതിനാല്','Pathinaalu'],['പതിനഞ്ച്','Pathinanchu'],
    ['പതിനാറ്','Pathinaaru'],['പതിനേഴ്','Pathinezhu'],['പതിനെട്ട്','Pathinettu'],['പത്തൊൻപത്','Pathonpathu'],['ഇരുപത്','Irupathu'],
    ['ഇരുപത്തിയൊന്ന്','Irupathiyonnu'],['ഇരുപത്തിരണ്ട്','Irupathirandu'],['ഇരുപത്തിമൂന്ന്','Irupathimoonnu'],['ഇരുപത്തിനാല്','Irupathinaalu'],['ഇരുപത്തിയഞ്ച്','Irupathiyanchu'],
    ['ഇരുപത്തിയാറ്','Irupathiyaaru'],['ഇരുപത്തിയേഴ്','Irupathiyezhu'],['ഇരുപത്തിയെട്ട്','Irupathiyettu'],['ഇരുപത്തിയൊൻപത്','Irupathiyonpathu'],['മുപ്പത്','Muppathu'],
    ['മുപ്പത്തിയൊന്ന്','Muppathiyonnu'],['മുപ്പത്തിരണ്ട്','Muppathirandu'],['മുപ്പത്തിമൂന്ന്','Muppathimoonnu'],['മുപ്പത്തിനാല്','Muppathinaalu'],['മുപ്പത്തിയഞ്ച്','Muppathiyanchu'],
    ['മുപ്പത്തിയാറ്','Muppathiyaaru'],['മുപ്പത്തിയേഴ്','Muppathiyezhu'],['മുപ്പത്തിയെട്ട്','Muppathiyettu'],['മുപ്പത്തിയൊൻപത്','Muppathiyonpathu'],['നാൽപ്പത്','Naalppathu'],
    ['നാൽപ്പത്തിയൊന്ന്','Naalppathiyonnu'],['നാൽപ്പത്തിരണ്ട്','Naalppathirandu'],['നാൽപ്പത്തിമൂന്ന്','Naalppathimoonnu'],['നാൽപ്പത്തിനാല്','Naalppathinaalu'],['നാൽപ്പത്തിയഞ്ച്','Naalppathiyanchu'],
    ['നാൽപ്പത്തിയാറ്','Naalppathiyaaru'],['നാൽപ്പത്തിയേഴ്','Naalppathiyezhu'],['നാൽപ്പത്തിയെട്ട്','Naalppathiyettu'],['നാൽപ്പത്തിയൊൻപത്','Naalppathiyonpathu'],['അൻപത്','Anpathu']
  ],
  pa: [
    ['ਇੱਕ','Ikk'],['ਦੋ','Do'],['ਤਿੰਨ','Tinn'],['ਚਾਰ','Chaar'],['ਪੰਜ','Panj'],
    ['ਛੇ','Chhe'],['ਸੱਤ','Satt'],['ਅੱਠ','Atth'],['ਨੌਂ','Naun'],['ਦਸ','Das'],
    ['ਗਿਆਰਾਂ','Giyaaraan'],['ਬਾਰਾਂ','Baaraan'],['ਤੇਰਾਂ','Teraan'],['ਚੌਦਾਂ','Chaudaan'],['ਪੰਦਰਾਂ','Pandraan'],
    ['ਸੋਲਾਂ','Solaan'],['ਸਤਾਰਾਂ','Sataaraan'],['ਅਠਾਰਾਂ','Athaaraan'],['ਉੱਨੀ','Unni'],['ਵੀਹ','Veeh'],
    ['ਇੱਕੀ','Ikki'],['ਬਾਈ','Baai'],['ਤੇਈ','Tei'],['ਚੌਵੀ','Chauvi'],['ਪੱਚੀ','Pachchi'],
    ['ਛੱਬੀ','Chhabbi'],['ਸਤਾਈ','Satai'],['ਅਠਾਈ','Athai'],['ਉਣੱਤੀ','Unatti'],['ਤੀਹ','Teeh'],
    ['ਇਕੱਤੀ','Ikatti'],['ਬੱਤੀ','Batti'],['ਤੇਤੀ','Teti'],['ਚੌਂਤੀ','Chaunti'],['ਪੈਂਤੀ','Painti'],
    ['ਛੱਤੀ','Chhatti'],['ਸੈਂਤੀ','Sainti'],['ਅਠੱਤੀ','Atthatti'],['ਉਣਤਾਲੀ','Untaali'],['ਚਾਲੀ','Chaali'],
    ['ਇਕਤਾਲੀ','Iktaali'],['ਬਿਆਲੀ','Biaali'],['ਤਰਤਾਲੀ','Tartaali'],['ਚੁਤਾਲੀ','Chutaali'],['ਪੰਜਤਾਲੀ','Panjtaali'],
    ['ਛਿਆਲੀ','Chhiaali'],['ਸੰਤਾਲੀ','Santaali'],['ਅਠਤਾਲੀ','Athtaali'],['ਉਣੰਜਾ','Unanja'],['ਪੰਜਾਹ','Panjaah']
  ],
  or: [
    ['ଏକ','Eka'],['ଦୁଇ','Dui'],['ତିନି','Tini'],['ଚାରି','Chari'],['ପାଞ୍ଚ','Paancha'],
    ['ଛଅ','Chhaa'],['ସାତ','Saata'],['ଆଠ','Aatha'],['ନଅ','Naa'],['ଦଶ','Dasha'],
    ['ଏଗାର','Egara'],['ବାର','Bara'],['ତେର','Tera'],['ଚଉଦ','Chauda'],['ପନ୍ଦର','Pandara'],
    ['ଷୋହଳ','Sohala'],['ସତର','Satara'],['ଅଠର','Athara'],['ଉଣେଇଶ','Uneisha'],['କୋଡ଼ିଏ','Kodie'],
    ['ଏକୋଇଶ','Ekoisha'],['ବାଇଶ','Baisha'],['ତେଇଶ','Teisha'],['ଚବିଶ','Chabisha'],['ପଚିଶ','Pachisha'],
    ['ଛବିଶ','Chhabisha'],['ସତାଇଶ','Sataisha'],['ଅଠାଇଶ','Athaisha'],['ଅଣତିରିଶ','Anatirisha'],['ତିରିଶ','Tirisha'],
    ['ଏକତିରିଶ','Ekatirisha'],['ବତିଶ','Batisha'],['ତେତିଶ','Tetisha'],['ଚଉତିଶ','Chautisha'],['ପଇଁତିରିଶ','Paintirisha'],
    ['ଛତିଶ','Chhatisha'],['ସଇଁତିରିଶ','Saintirisha'],['ଅଠତିରିଶ','Athatirisha'],['ଅଣଚାଳିଶ','Anachalisha'],['ଚାଳିଶ','Chalisha'],
    ['ଏକଚାଳିଶ','Ekachalisha'],['ବୟାଳିଶ','Bayalisha'],['ତେୟାଳିଶ','Teyalisha'],['ଚଉରାଳିଶ','Chouralisha'],['ପଇଁଚାଳିଶ','Painchalisha'],
    ['ଛୟାଳିଶ','Chhayalisha'],['ସତଚାଳିଶ','Satchalisha'],['ଅଠଚାଳିଶ','Athachalisha'],['ଅଣଚାଶ','Anachasha'],['ପଚାଶ','Pachasha']
  ],
  ur: [
    ['ایک','Ek'],['دو','Do'],['تین','Teen'],['چار','Chaar'],['پانچ','Paanch'],
    ['چھ','Chhe'],['سات','Saat'],['آٹھ','Aath'],['نو','Nau'],['দس'.replace('দ','د'),'Das'],
    ['گیارہ','Gyaarah'],['بارہ','Baarah'],['تیرہ','Terah'],['چودہ','Chaudah'],['پندرہ','Pandrah'],
    ['سولہ','Solah'],['سترہ','Satrah'],['اٹھارہ','Athaarah'],['انیس','Unnees'],['بیس','Bees'],
    ['اکیس','Ikkees'],['بائیس','Baaees'],['تئیس','Te-ees'],['چوبیس','Chaubees'],['پچیس','Pachchees'],
    ['چھبیس','Chhabbees'],['ستائیس','Satta-ees'],['اٹھائیس','Attha-ees'],['انتیس','Untees'],['تیس','Tees'],
    ['اکتیس','Ikatees'],['بتیس','Battees'],['تینتیس','Taintees'],['چونتیس','Chauntees'],['پینتیس','Paintees'],
    ['چھتیس','Chhattees'],['سینتیس','Saintees'],['اڑتیس','Adtees'],['انتالیس','Untaalees'],['چالیس','Chaalees'],
    ['اکتالیس','Ikataalees'],['بیالیس','Bayaalees'],['تینتالیس','Taintaalees'],['چوالیس','Chawaalees'],['پینتالیس','Paintaalees'],
    ['چھیالیس','Chhiyaalees'],['سینتالیس','Saintaalees'],['اڑتالیس','Adtaalees'],['انچاس','Unchaas'],['پچاس','Pachaas']
  ]
};
// Fix Urdu 10 cleanly
NUM_WORDS_50.ur[9] = ['دس', 'Das'];
