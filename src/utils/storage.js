const KEYS = {
  NAME_EN: 'kwn_name_en',
  NAME_DEVA: 'kwn_name_deva',
  STARS: 'kwn_stars',
  DONE: 'kwn_done',
  PRO: 'kwn_pro_unlocked',
  SLOW: 'kwn_slow_mode',
  MODE: 'kwn_mode',
  LANG: 'kwn_lang',
  MUSIC: 'kwn_music_on'
};

export function loadSavedState() {
  const defaults = {
    childNameEn: 'Rutvi',
    childNameDeva: 'रुत्वी',
    totalStars: 0,
    completedIds: new Set(),
    isProUnlocked: false,
    slowMode: false,
    mode: 'learn',
    lang: 'en',
    musicOn: true
  };
  try {
    const sEn = localStorage.getItem(KEYS.NAME_EN);
    const sDv = localStorage.getItem(KEYS.NAME_DEVA);
    if (sEn !== null) defaults.childNameEn = sEn;
    if (sDv !== null) defaults.childNameDeva = sDv;
    defaults.totalStars = parseInt(localStorage.getItem(KEYS.STARS) || '0', 10) || 0;
    const doneArr = JSON.parse(localStorage.getItem(KEYS.DONE) || '[]');
    if (Array.isArray(doneArr)) defaults.completedIds = new Set(doneArr);
    defaults.isProUnlocked = localStorage.getItem(KEYS.PRO) === '1';
    defaults.slowMode = localStorage.getItem(KEYS.SLOW) === '1';
    const savedMode = localStorage.getItem(KEYS.MODE);
    if (savedMode === 'learn' || savedMode === 'write') defaults.mode = savedMode;
    const savedLang = localStorage.getItem(KEYS.LANG);
    if (savedLang) defaults.lang = savedLang;
    const savedMusic = localStorage.getItem(KEYS.MUSIC);
    if (savedMusic === '0') defaults.musicOn = false;
  } catch (_err) {
    // Private browsing or blocked storage fallback
  }
  return defaults;
}

export function saveState(state) {
  try {
    localStorage.setItem(KEYS.NAME_EN, state.childNameEn);
    localStorage.setItem(KEYS.NAME_DEVA, state.childNameDeva);
    localStorage.setItem(KEYS.STARS, String(state.totalStars));
    localStorage.setItem(KEYS.DONE, JSON.stringify(Array.from(state.completedIds)));
    localStorage.setItem(KEYS.PRO, state.isProUnlocked ? '1' : '0');
    localStorage.setItem(KEYS.SLOW, state.slowMode ? '1' : '0');
    localStorage.setItem(KEYS.MODE, state.mode);
    localStorage.setItem(KEYS.LANG, state.lang);
    localStorage.setItem(KEYS.MUSIC, state.musicOn ? '1' : '0');
  } catch (_err) {
    // Ignore storage write errors
  }
}
