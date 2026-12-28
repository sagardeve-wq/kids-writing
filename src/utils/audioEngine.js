const MELODY = [
  523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 0,
  523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0
];

// Gentle pentatonic marimba scale for Learn Mode counting 1-50
const MARIMBA_SCALE = [
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51, 1567.98, 1760.0
];

class AudioEngine {
  constructor() {
    this.audioCtx = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.musicOn = true;
    this.isSpeaking = false;
    this.lastSparkleAt = 0;
  }

  ensureCtx() {
    try {
      if (typeof window === 'undefined') return null;
      if (!this.audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) this.audioCtx = new Ctx();
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
    } catch (_err) {
      // Safe no-op
    }
    return this.audioCtx;
  }

  playNote(freq, dur = 0.25, vol = 0.04, type = 'sine', delay = 0) {
    try {
      const ac = this.ensureCtx();
      if (!ac || !freq) return;
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (_err) {
      // Ignore audio errors
    }
  }

  setSpeaking(flag) {
    this.isSpeaking = !!flag;
  }

  setMusicEnabled(enabled) {
    this.musicOn = !!enabled;
    if (this.musicOn) this.startMusic();
    else this.stopMusic();
  }

  startMusic() {
    this.stopMusic();
    if (!this.musicOn) return;
    this.musicTimer = setInterval(() => {
      if (!this.musicOn) return;
      const f = MELODY[this.musicStep % MELODY.length];
      if (f > 0) {
        const vol = this.isSpeaking ? 0.006 : 0.022;
        this.playNote(f, 0.42, vol, 'sine', 0);
      }
      this.musicStep++;
    }, 560);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playSparkle() {
    const now = Date.now();
    if (now - this.lastSparkleAt < 140) return;
    this.lastSparkleAt = now;
    const pool = [659.25, 783.99, 880.0, 1046.5];
    this.playNote(pool[Math.floor(Math.random() * pool.length)], 0.12, 0.04, 'triangle', 0);
  }

  playCountChime(index) {
    const f = MARIMBA_SCALE[index % MARIMBA_SCALE.length];
    this.playNote(f, 0.16, 0.055, 'sine', 0);
    this.playNote(f * 2, 0.08, 0.015, 'triangle', 0);
  }

  playPop() {
    this.playNote(587.33, 0.08, 0.05, 'triangle', 0);
    this.playNote(880.0, 0.12, 0.04, 'sine', 0.04);
  }

  playStrokePop() {
    this.playNote(659.25, 0.14, 0.09, 'triangle', 0);
    this.playNote(880.0, 0.22, 0.09, 'triangle', 0.08);
  }

  playFanfare() {
    this.playNote(523.25, 0.16, 0.11, 'triangle', 0);
    this.playNote(659.25, 0.16, 0.11, 'triangle', 0.11);
    this.playNote(783.99, 0.16, 0.11, 'triangle', 0.22);
    this.playNote(1046.5, 0.48, 0.13, 'triangle', 0.34);
  }
}

export const audioEngine = new AudioEngine();
