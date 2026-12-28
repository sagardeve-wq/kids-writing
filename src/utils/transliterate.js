export const DEVA_REGEX = /[\u0900-\u097F]/;

export const INDIAN_NAME_DICT = {
  rutvi: 'रुत्वी', aarav: 'आरव', aadhya: 'आध्या', ananya: 'अनन्या', aanya: 'आन्या',
  aarohi: 'आरोही', advait: 'अद्वैत', aditya: 'आदित्य', arjun: 'अर्जुन', arnav: 'अर्णव',
  atharv: 'अथर्व', avni: 'अवनी', diya: 'दिया', dev: 'देव', gargi: 'गार्गी',
  ira: 'इरा', ishaan: 'ईशान', ishan: 'ईशान', kabir: 'कबीर', kavya: 'काव्या',
  kiara: 'कियारा', kiaan: 'कियान', khushi: 'खुशी', krishna: 'कृष्णा', meera: 'मीरा',
  mrunal: 'मृणाल', myra: 'मायरा', navya: 'नव्या', ojas: 'ओजस', om: 'ओम',
  ovi: 'ओवी', pari: 'परी', pranjal: 'प्रांजल', prisha: 'प्रिशा', radha: 'राधा',
  reyansh: 'रेयांश', riddhi: 'रिद्धी', riya: 'रिया', rohan: 'रोहन', rudra: 'रुद्र',
  saanvi: 'सान्वी', sanvi: 'सान्वी', sai: 'साई', sara: 'सारा', shanaya: 'शनाया',
  shaurya: 'शौर्य', shivansh: 'शिवांश', shreya: 'श्रेया', siddhi: 'सिद्धी', siya: 'सिया',
  swara: 'स्वरा', swarali: 'स्वराली', tanvi: 'तन्वी', ved: 'वेद', vedant: 'वेदांत',
  vihaan: 'विहान', vivaan: 'विवान', yash: 'यश', anika: 'अनिका', ayansh: 'अयांश',
  dhruv: 'ध्रुव', krish: 'क्रिश', mahi: 'माही', nivaan: 'निवान', pihu: 'पीहू',
  pranav: 'प्रणव', riaan: 'रियान', samaira: 'समायरा', shivay: 'शिवाय', tara: 'तारा',
  vanya: 'वन्या', yuvi: 'युवी', yuvraj: 'युवराज', zoya: 'ज़ोया', aarya: 'आर्या'
};

export function latinToDevanagari(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (DEVA_REGEX.test(raw)) return raw;
  const lower = raw.toLowerCase();
  if (INDIAN_NAME_DICT[lower]) return INDIAN_NAME_DICT[lower];

  const cons = {
    ksh: 'क्ष', gya: 'ज्ञ', chh: 'छ', kh: 'ख', gh: 'घ', ch: 'च', jh: 'झ',
    th: 'थ', dh: 'ध', ph: 'फ', bh: 'भ', sh: 'श',
    k: 'क', g: 'ग', c: 'क', j: 'ज', t: 'त', d: 'द', n: 'न',
    p: 'प', f: 'फ', b: 'ब', m: 'म', y: 'य', r: 'र', l: 'ल',
    v: 'व', w: 'व', s: 'स', h: 'ह', z: 'ज़'
  };
  const vowelsInit = { aa: 'आ', ee: 'ई', oo: 'ऊ', ai: 'ऐ', au: 'औ', a: 'अ', i: 'इ', u: 'उ', e: 'ए', o: 'ओ' };
  const matras = { aa: 'ा', ee: 'ी', oo: 'ू', ai: 'ै', au: 'ौ', a: '', i: 'ि', u: 'ु', e: 'े', o: 'ो' };

  let out = '';
  let i = 0;
  let lastWasCons = false;
  while (i < lower.length) {
    const s3 = lower.slice(i, i + 3);
    const s2 = lower.slice(i, i + 2);
    const s1 = lower[i];
    if (s1 === ' ') {
      out += ' ';
      lastWasCons = false;
      i++;
      continue;
    }
    if (cons[s3]) {
      if (lastWasCons) out += '्';
      out += cons[s3];
      lastWasCons = true;
      i += 3;
      continue;
    }
    if (cons[s2]) {
      if (lastWasCons) out += '्';
      out += cons[s2];
      lastWasCons = true;
      i += 2;
      continue;
    }
    if (vowelsInit[s2]) {
      out += lastWasCons ? matras[s2] : vowelsInit[s2];
      lastWasCons = false;
      i += 2;
      continue;
    }
    if (cons[s1]) {
      if (lastWasCons) out += '्';
      out += cons[s1];
      lastWasCons = true;
      i += 1;
      continue;
    }
    if (vowelsInit[s1]) {
      if (lastWasCons) {
        if (s1 === 'a' && i === lower.length - 1) out += 'ा';
        else if (s1 === 'i' && i === lower.length - 1) out += 'ी';
        else out += matras[s1];
      } else {
        out += vowelsInit[s1];
      }
      lastWasCons = false;
      i += 1;
      continue;
    }
    i++;
  }
  return out || raw;
}

export function devaToLatin(deva) {
  const s = String(deva || '').trim();
  for (const k in INDIAN_NAME_DICT) {
    if (INDIAN_NAME_DICT[k] === s) {
      return k.charAt(0).toUpperCase() + k.slice(1);
    }
  }
  return s;
}
