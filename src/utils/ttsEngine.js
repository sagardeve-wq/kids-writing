import { audioEngine } from './audioEngine.js';

const LANG_LOCALES = {
  en: ['en-IN', 'en-GB', 'en-US', 'en'],
  hi: ['hi-IN', 'hi'],
  mr: ['mr-IN', 'hi-IN', 'hi'],
  bn: ['bn-IN', 'bn-BD', 'bn', 'hi-IN'],
  te: ['te-IN', 'te', 'en-IN', 'hi-IN'],
  ta: ['ta-IN', 'ta-SG', 'ta-LK', 'ta', 'en-IN'],
  gu: ['gu-IN', 'gu', 'hi-IN'],
  kn: ['kn-IN', 'kn', 'en-IN', 'hi-IN'],
  ml: ['ml-IN', 'ml', 'en-IN'],
  pa: ['pa-IN', 'pa-PK', 'pa', 'hi-IN'],
  or: ['or-IN', 'or', 'bn-IN', 'hi-IN', 'en-IN'],
  as: ['as-IN', 'as', 'bn-IN', 'hi-IN'],
  ur: ['ur-IN', 'ur-PK', 'ur', 'hi-IN', 'ar']
};

const LANG_NAMES = {
  en: 'English', hi: 'Hindi', mr: 'Marathi', bn: 'Bengali',
  te: 'Telugu', ta: 'Tamil', gu: 'Gujarati', kn: 'Kannada',
  ml: 'Malayalam', pa: 'Punjabi', or: 'Odia', as: 'Assamese', ur: 'Urdu'
};

class TtsEngine {
  constructor() {
    this.cachedVoices = [];
    this.speechTimer = null;
    this.speechDuckFallback = null;
    this.slowMode = false;
    this.onHint = null;
    this.activeSessionId = 0;

    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.loadVoices();
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    } catch (_err) {
      // Headless / unsupported TTS
    }
  }

  setSlowMode(slow) {
    this.slowMode = !!slow;
  }

  setHintListener(fn) {
    this.onHint = fn;
  }

  loadVoices() {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.cachedVoices = window.speechSynthesis.getVoices() || [];
      }
    } catch (_err) {
      this.cachedVoices = [];
    }
  }

  pickVoiceForLang(lang) {
    if (!this.cachedVoices.length) this.loadVoices();
    const prefs = LANG_LOCALES[lang] || LANG_LOCALES.en;
    const primaryPrefix = prefs[0].split('-')[0].toLowerCase();

    for (let i = 0; i < prefs.length; i++) {
      const target = prefs[i].toLowerCase();
      const exact = this.cachedVoices.find((v) => (v.lang || '').toLowerCase() === target);
      if (exact) {
        const isNative = exact.lang.toLowerCase().startsWith(primaryPrefix);
        return { voice: exact, isNative, targetLocale: prefs[0] };
      }
      const prefix = this.cachedVoices.find((v) => (v.lang || '').toLowerCase().startsWith(target));
      if (prefix) {
        const isNative = prefix.lang.toLowerCase().startsWith(primaryPrefix);
        return { voice: prefix, isNative, targetLocale: prefs[0] };
      }
    }
    return {
      voice: this.cachedVoices[0] || null,
      isNative: false,
      targetLocale: prefs[0]
    };
  }

  cancel() {
    this.activeSessionId++;
    clearTimeout(this.speechTimer);
    clearTimeout(this.speechDuckFallback);
    audioEngine.setSpeaking(false);
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_err) {}
  }

  speak(text, lang = 'en', opts = {}) {
    const { fallbackText = '', onEnd = null } = opts;
    const sessionId = ++this.activeSessionId;

    clearTimeout(this.speechTimer);
    clearTimeout(this.speechDuckFallback);
    audioEngine.setSpeaking(false);

    const hasTts = typeof window !== 'undefined' && 'speechSynthesis' in window && !!text;
    if (!hasTts) {
      if (typeof onEnd === 'function') {
        this.speechDuckFallback = setTimeout(() => {
          if (sessionId === this.activeSessionId) onEnd();
        }, 1200);
      }
      return { supported: false, hint: `Voice unavailable on this browser for ${LANG_NAMES[lang] || lang}` };
    }

    try {
      window.speechSynthesis.cancel();
    } catch (_err) {}

    const picked = this.pickVoiceForLang(lang);
    const speakText = (!picked.isNative && fallbackText && !['hi', 'mr', 'en'].includes(lang))
      ? fallbackText
      : text;

    const hintMsg = (!picked.isNative && this.cachedVoices.length > 0)
      ? `Using device voice for ${LANG_NAMES[lang] || lang}`
      : '';

    if (typeof this.onHint === 'function') {
      this.onHint(hintMsg, lang);
    }

    // 80ms debounce after cancel() prevents Android Chrome TTS wobble/glitches
    this.speechTimer = setTimeout(() => {
      if (sessionId !== this.activeSessionId) return;
      try {
        const u = new SpeechSynthesisUtterance(speakText);
        if (picked.voice) {
          u.voice = picked.voice;
          u.lang = (!picked.isNative && fallbackText && !['hi', 'mr', 'en'].includes(lang))
            ? (picked.voice.lang || 'en-IN')
            : picked.targetLocale;
        } else {
          u.lang = picked.targetLocale;
        }

        // Strictly 1.0 pitch prevents Android DSP pitch-shifting warble
        u.pitch = 1.0;
        u.rate = this.slowMode ? 0.80 : (lang === 'en' ? 0.95 : 0.92);

        // Keep active utterance referenced to prevent Android Chrome GC mid-speech
        window.__activeUtterance = u;
        audioEngine.setSpeaking(true);

        let completed = false;
        const finish = () => {
          if (completed) return;
          completed = true;
          clearTimeout(this.speechDuckFallback);
          if (sessionId === this.activeSessionId) {
            audioEngine.setSpeaking(false);
            if (typeof onEnd === 'function') onEnd();
          }
        };

        u.onend = finish;
        u.onerror = finish;
        this.speechDuckFallback = setTimeout(finish, 6500);

        window.speechSynthesis.speak(u);
      } catch (_err) {
        audioEngine.setSpeaking(false);
        if (sessionId === this.activeSessionId && typeof onEnd === 'function') onEnd();
      }
    }, 80);

    return { supported: true, hint: hintMsg, isNative: picked.isNative };
  }
}

export const ttsEngine = new TtsEngine();
