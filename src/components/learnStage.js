import { renderIllustrationHtml } from './illustrations.js';
import { audioEngine } from '../utils/audioEngine.js';

function highlightLeadChar(word, letter) {
  if (!word) return '';
  if (!letter) return word;
  const idx = word.indexOf(letter);
  if (idx === 0) {
    return `<span class="lead-char">${word.slice(0, letter.length)}</span>${word.slice(letter.length)}`;
  }
  const lowerIdx = word.toLowerCase().indexOf(letter.toLowerCase());
  if (lowerIdx === 0) {
    return `<span class="lead-char">${word.slice(0, letter.length)}</span>${word.slice(letter.length)}`;
  }
  return word;
}

export class LearnStageController {
  constructor(containerEl, callbacks) {
    this.el = containerEl;
    this.cb = callbacks;
    this.countTimers = [];
    this.isPlayingSlide = false;
    this.slidePauseTimer = null;
    this.viewCounter = 0;
  }

  stopCounting() {
    this.countTimers.forEach((t) => clearTimeout(t));
    this.countTimers = [];
  }

  stopSlideshow() {
    this.isPlayingSlide = false;
    clearTimeout(this.slidePauseTimer);
    this.slidePauseTimer = null;
  }

  destroy() {
    this.stopCounting();
    this.stopSlideshow();
  }

  playCountSequence(item) {
    if (!item || !item.num) return;
    this.stopCounting();
    const total = item.num;
    const tokens = this.el.querySelectorAll('.count-token');
    const prog = this.el.querySelector('.count-progress-badge');
    tokens.forEach((tok) => tok.classList.remove('active-count'));

    // Keep total animation snappy & joyful for large numbers (1..50)
    const stepMs = total <= 10 ? 290 : total <= 20 ? 180 : total <= 30 ? 115 : 80;
    tokens.forEach((tok, idx) => {
      const timer = setTimeout(() => {
        tok.classList.add('active-count');
        if (idx > 0) tokens[idx - 1].classList.remove('active-count');
        if (total <= 25 || idx % 2 === 0 || idx === total - 1) {
          audioEngine.playCountChime(idx);
        }
        if (prog) {
          prog.textContent = `Counting: ${idx + 1} / ${total}`;
        }
        if (idx === total - 1) {
          const endTimer = setTimeout(() => {
            tok.classList.remove('active-count');
          }, 420);
          this.countTimers.push(endTimer);
        }
      }, idx * stepMs);
      this.countTimers.push(timer);
    });
  }

  triggerSparkle() {
    const frame = this.el.querySelector('.learn-svg-frame');
    if (!frame) return;
    frame.classList.remove('svg-tap-pop');
    void frame.offsetWidth;
    frame.classList.add('svg-tap-pop');

    const layer = document.createElement('div');
    layer.className = 'sparkle-layer';
    const positions = [
      { top: '-12px', left: '14%', sym: '✨' },
      { top: '-8px', right: '14%', sym: '⭐' },
      { bottom: '8%', left: '-10px', sym: '🌟' },
      { bottom: '8%', right: '-10px', sym: '✨' }
    ];
    positions.forEach((p) => {
      const s = document.createElement('span');
      s.className = 'sparkle-dot';
      s.textContent = p.sym;
      if (p.top) s.style.top = p.top;
      if (p.bottom) s.style.bottom = p.bottom;
      if (p.left) s.style.left = p.left;
      if (p.right) s.style.right = p.right;
      layer.appendChild(s);
    });
    frame.appendChild(layer);
    setTimeout(() => layer.remove(), 700);
  }

  render(item, langCfg, tabKey, index, totalCount) {
    this.stopCounting();
    if (!item || !langCfg) return;
    const isNum = !!item.num;
    const isUr = langCfg.code === 'ur';

    if (isNum) {
      const n = item.num;
      const cols = n <= 10 ? 5 : 10;
      const rows = [];
      for (let i = 0; i < n; i += cols) {
        const chunk = [];
        for (let j = i; j < Math.min(n, i + cols); j++) {
          chunk.push(
            `<span class="count-token count-enter" style="animation-delay:${Math.min(j * 18, 450)}ms">${item.icon}</span>`
          );
        }
        rows.push(`<div class="count-row cols-${cols}">${chunk.join('')}</div>`);
      }

      const ruleText = langCfg.code === 'en'
        ? `${item.char} • ${item.word}`
        : `${item.char} • ${item.intlDigit} • ${item.word} • ${item.phonetic}`;

      this.el.innerHTML = `
        <div class="learn-stage" id="learnStageTap" role="button" tabindex="0" aria-label="Tap to count ${n}" dir="${langCfg.dir}">
          <div class="learn-top-meta">
            <span class="learn-group-tag">${langCfg.name} • ${item.group}</span>
            <span class="learn-tap-hint">Tap to count &amp; listen 🔊</span>
          </div>
          <div class="learn-num-stage">
            <div class="num-headline-row">
              <span class="num-native-big ${isUr ? 'script-ur' : ''}">${item.char}</span>
              ${langCfg.code !== 'en' ? `<span class="num-intl-badge">${item.intlDigit}</span>` : ''}
            </div>
            <div class="num-rule-line">${ruleText}</div>
            <div class="count-grid-wrap" aria-label="${n} countable objects">
              ${rows.join('')}
            </div>
            <div class="count-progress-badge">${n} ${item.icon}</div>
          </div>
        </div>
      `;

      const stage = this.el.querySelector('#learnStageTap');
      const activate = () => {
        audioEngine.ensureCtx();
        this.playCountSequence(item);
        this.cb.onSpeak(item, false);
      };
      if (stage) {
        stage.addEventListener('click', activate);
        stage.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      }
      return;
    }

    // Letter Learn Mode Stage — ZERO tracing lines or dots
    const isBlank = item.word === item.char;
    const wordHtml = isBlank
      ? `<span class="${isUr ? 'script-ur' : ''}">${item.char}</span>`
      : `<span class="${isUr ? 'script-ur' : ''}">${highlightLeadChar(item.word, item.char)}</span>`;

    const metaText = langCfg.code === 'en'
      ? `${item.spokenLabel}`
      : isBlank
        ? `${item.phonetic}`
        : `${item.phonetic} • ${item.englishMeaning}`;

    this.el.innerHTML = `
      <div class="learn-stage" id="learnStageTap" role="button" tabindex="0" aria-label="Tap to animate and hear ${item.title}" dir="${langCfg.dir}">
        <div class="learn-top-meta">
          <span class="learn-group-tag">${langCfg.name} • ${item.group || tabKey}</span>
          <span class="learn-tap-hint">Tap picture! ✨ (${index + 1}/${totalCount})</span>
        </div>
        <div class="learn-hero-letter-layout">
          <div class="learn-glyph-and-art">
            <div class="learn-big-glyph ${isUr ? 'script-ur' : ''}" style="color:${langCfg.color}">${item.char}</div>
            <div class="learn-svg-frame">${renderIllustrationHtml(item)}</div>
          </div>
          <div class="learn-word-card">
            <div class="learn-word-native">${wordHtml}</div>
            <div class="learn-word-meta">${metaText}</div>
          </div>
        </div>
      </div>
    `;

    const stage = this.el.querySelector('#learnStageTap');
    const activate = () => {
      audioEngine.ensureCtx();
      audioEngine.playPop();
      this.triggerSparkle();
      this.cb.onSpeak(item, false);
    };
    if (stage) {
      stage.addEventListener('click', activate);
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    }
  }
}
