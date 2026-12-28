// Native number words 1–50 + English phonetic hints strictly for the 10 kept languages.
// Hindi 1–20 and Marathi 1–20 preserved verbatim from index_4.html.

export const DIGIT_MAPS = {
  en: ['0','1','2','3','4','5','6','7','8','9'],
  hi: ['०','१','२','३','४','५','६','७','८','९'],
  mr: ['०','१','२','३','४','५','६','७','८','९'],
  te: ['౦','౧','౨','౩','౪','౫','౬','౭','౮','౯'],
  ta: ['௦','௧','௨','௩','௪','௫','௬','௭','௮','௯'],
  pa: ['੦','੧','੨','੩','੪','੫','੬','੭','੮','੯'],
  gu: ['૦','૧','૨','૩','૪','૫','૬','૭','૮','૯'],
  ml: ['൦','൧','൨','൩','൪','൫','൬','൭','൮','൯'],
  ur: ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'],
  bn: ['০','১','২','৩','৪','৫','৬','৭','৮','৯']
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
  ur: [
    ['ایک','Ek'],['دو','Do'],['تین','Teen'],['چار','Chaar'],['پانچ','Paanch'],
    ['چھ','Chhe'],['سات','Saat'],['آٹھ','Aath'],['نو','Nau'],['دس','Das'],
    ['گیارہ','Gyaarah'],['بارہ','Baarah'],['تیرہ','Terah'],['چودہ','Chaudah'],['پندرہ','Pandrah'],
    ['سولہ','Solah'],['سترہ','Satrah'],['اٹھارہ','Athaarah'],['انیس','Unnees'],['بیس','Bees'],
    ['اکیس','Ikkees'],['بائیس','Baaees'],['تئیس','Te-ees'],['چوبیس','Chaubees'],['پچیس','Pachchees'],
    ['چھبیس','Chhabbees'],['ستائیس','Satta-ees'],['اٹھائیس','Attha-ees'],['انتیس','Untees'],['تیس','Tees'],
    ['اکتیس','Ikatees'],['بتیس','Battees'],['تینتیس','Taintees'],['چونتیس','Chauntees'],['پینتیس','Paintees'],
    ['چھتیس','Chhattees'],['سینتیس','Saintees'],['اڑتیس','Adtees'],['انتالیس','Untaalees'],['چالیس','Chaalees'],
    ['اکتالیس','Ikataalees'],['بیالیس','Bayaalees'],['تینتالیس','Taintaalees'],['چوالیس','Chawaalees'],['پینتالیس','Paintaalees'],
    ['چھیالیس','Chhiyaalees'],['سینتالیس','Saintaalees'],['اڑتالیس','Adtaalees'],['انچاس','Unchaas'],['پچاس','Pachaas']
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
  ]
};
