import { renderIllustrationHtml } from './illustrations.js';
import { getMnemonicShape, renderFriendlyPencilSvg } from './mnemonicShapes.js';
import { getAirWriteCheer, getStrokeCuesForItem } from '../data/strokeCues.js';
import { getRawStrokesForChar } from './printWorkbook.js';
import { getCustomStrokes } from '../utils/customStrokes.js';
import { getNotebookLayout, getMathsBoxes, parsePathString, mapPointToLayout, mapDigitPoint } from '../utils/geometry.js';
import { audioEngine } from '../utils/audioEngine.js';

function highlightLeadChar(word, letter) {
  if (!word) return '';
  if (!letter) return word;
  if (word.startsWith(letter) || word.toLowerCase().startsWith(letter.toLowerCase())) {
    return `<span class="lead-char">${word.slice(0, letter.length)}</span>${word.slice(letter.length)}`;
  }
  return word;
}

export class LearnStageController {
  constructor(containerEl, callbacks) {
    this.el = containerEl;
    this.cb = callbacks;
    this.learnViewMode = 'both'; // 'both' | 'picture' | 'movie'
    this.activeBeat = 1; // 1 = See, 2 = Watch, 3 = Remember
    this.isPlayingSlide = false;
    this.runToken = 0;
    this.timers = [];
    this.rafId = null;
    this.item = null;
    this.langCfg = null;
    this.tabKey = '';
    this.index = 0;
    this.totalCount = 0;
  }

  setViewMode(mode) {
    this.learnViewMode = mode;
  }

  clearAsync() {
    this.runToken++;
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = [];
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  stopSlideshow() {
    this.isPlayingSlide = false;
    this.clearAsync();
  }

  destroy() {
    this.stopSlideshow();
  }

  addTimer(fn, ms) {
    const id = setTimeout(fn, ms);
    this.timers.push(id);
    return id;
  }

  renderBeatPills(beat) {
    this.activeBeat = beat;
    this.el.querySelectorAll('[data-beat-pill]').forEach((p) => {
      const b = Number(p.getAttribute('data-beat-pill'));
      p.classList.toggle('is-active', b === beat);
      p.classList.toggle('is-done', b < beat);
    });
  }

  attachArcLength(pts) {
    const cumLen = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      cumLen.push(total);
    }
    return { points: pts, cumLen, totalLen: total };
  }

  sampleByArcLength(stroke, frac) {
    const pts = stroke.points;
    if (pts.length <= 1 || stroke.totalLen <= 0.01) return { head: pts[0], upToIdx: 0 };
    const target = Math.max(0, Math.min(1, frac)) * stroke.totalLen;
    let idx = 1;
    while (idx < pts.length - 1 && stroke.cumLen[idx] < target) idx++;
    const prevL = stroke.cumLen[idx - 1];
    const segL = Math.max(0.001, stroke.cumLen[idx] - prevL);
    const t = Math.max(0, Math.min(1, (target - prevL) / segL));
    const head = {
      x: pts[idx - 1].x + (pts[idx].x - pts[idx - 1].x) * t,
      y: pts[idx - 1].y + (pts[idx].y - pts[idx - 1].y) * t
    };
    return { head, upToIdx: idx - 1 };
  }

  buildMemoryStrokes(canvasW, canvasH) {
    const isNum = !!this.item.num;
    const built = [];
    if (isNum) {
      const chars = Array.from(String(this.item.char));
      const boxes = getMathsBoxes(chars.length, canvasW, canvasH);
      chars.forEach((ch, dIdx) => {
        const box = boxes[dIdx];
        const rawList = getRawStrokesForChar(ch, this.langCfg, this.tabKey, this.item);
        rawList.forEach((d) => {
          const parsed = parsePathString(d);
          if (!parsed.points.length) return;
          const mapped = parsed.points.map((p) => mapDigitPoint(p, box));
          built.push({ isDot: parsed.isDot, boxIdx: dIdx, ...this.attachArcLength(mapped) });
        });
      });
    } else {
      const lay = getNotebookLayout(this.langCfg.code, this.tabKey, canvasW, canvasH, this.langCfg.rulingType);
      const rawList = getRawStrokesForChar(this.item.char, this.langCfg, this.tabKey, this.item);
      rawList.forEach((d) => {
        const parsed = parsePathString(d);
        if (!parsed.points.length) return;
        const mapped = parsed.points.map((p) => mapPointToLayout(p, lay));
        built.push({ isDot: parsed.isDot, ...this.attachArcLength(mapped) });
      });
    }
    return built;
  }

  drawMiniRulings(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, w, h);

    if (this.item.num) {
      const chars = Array.from(String(this.item.char));
      const boxes = getMathsBoxes(chars.length, w, h);
      boxes.forEach((b) => {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(b.x, b.y, b.w, b.h, 12);
        else ctx.rect(b.x, b.y, b.w, b.h);
        ctx.fill();
        ctx.stroke();
      });
      return;
    }

    const lay = getNotebookLayout(this.langCfg.code, this.tabKey, w, h, this.langCfg.rulingType);
    if (lay.kind === '4line-cap' || lay.kind === '4line-small') {
      lay.lines.forEach((ln) => {
        ctx.strokeStyle = ln.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, ln.y);
        ctx.lineTo(w, ln.y);
        ctx.stroke();
      });
    } else if (lay.kind === 'urdu-rtl') {
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, lay.baseY);
      ctx.lineTo(w, lay.baseY);
      ctx.stroke();
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(148,163,184,0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, lay.midY);
      ctx.lineTo(w, lay.midY);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, lay.topY);
      ctx.lineTo(w, lay.topY);
      ctx.moveTo(0, lay.botY);
      ctx.lineTo(w, lay.botY);
      ctx.stroke();
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(148,163,184,0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, lay.matraY);
      ctx.lineTo(w, lay.matraY);
      ctx.stroke();
      ctx.restore();
    }

    // Authentic subtle webfont ghost for glyph-fallback Indic scripts so letter shape is 100% faithful
    if (this.item.guideType === 'glyph-fallback') {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 118, 110, 0.14)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(Math.min(w, h) * 0.62)}px ${this.langCfg.fontFamily}`;
      ctx.fillText(this.item.char, w / 2, h / 2 + 2);
      ctx.restore();
    }
  }

  playCountSequence() {
    if (!this.item || !this.item.num) return;
    const n = this.item.num;
    const tokens = this.el.querySelectorAll('.count-token');
    const prog = this.el.querySelector('.count-progress-badge');
    tokens.forEach((tok) => tok.classList.remove('active-count'));
    const stepMs = n <= 10 ? 250 : n <= 20 ? 150 : n <= 35 ? 95 : 65;

    tokens.forEach((tok, idx) => {
      this.addTimer(() => {
        tok.classList.add('active-count');
        if (idx > 0) tokens[idx - 1].classList.remove('active-count');
        if (n <= 24 || idx % 2 === 0 || idx === n - 1) audioEngine.playCountChime(idx);
        if (prog) prog.textContent = `Count: ${idx + 1} / ${n}`;
        if (idx === n - 1) {
          this.addTimer(() => tok.classList.remove('active-count'), 380);
        }
      }, idx * stepMs);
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
    [
      { top: '-10px', left: '14%', sym: '✨' },
      { top: '-8px', right: '14%', sym: '⭐' },
      { bottom: '8%', left: '-10px', sym: '🌟' },
      { bottom: '8%', right: '-10px', sym: '✨' }
    ].forEach((p) => {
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
    setTimeout(() => layer.remove(), 680);
  }

  animateStrokeMovie(token, slowMode, onDone) {
    const canvas = this.el.querySelector('#learnStrokeCanvas');
    const pencilEl = this.el.querySelector('#learnPencilActor');
    const cueEl = this.el.querySelector('#strokeChantCaption');
    if (!canvas) {
      onDone();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(160, Math.round(rect.width || 220));
    const h = Math.max(150, Math.round(rect.height || 180));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const strokes = this.buildMemoryStrokes(w, h);
    if (!strokes.length) {
      onDone();
      return;
    }

    const customOv = !this.item.num ? getCustomStrokes(this.langCfg.code, this.tabKey, this.item.char) : null;
    const cues = customOv
      ? getStrokeCuesForItem({ ...this.item, category: 'custom', strokes: customOv }, this.langCfg.code)
      : (this.item.strokeCues || []);
    const basePxPerSec = slowMode ? 120 : 195; // ~1.6x slower in Slow mode!
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    let sIdx = 0;

    const renderFrame = (doneCount, curStroke, curFrac, isLifting = false) => {
      this.drawMiniRulings(ctx, w, h);

      // Ultra-light memory track underneath (NOT interactive tracing dots)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = Math.max(10, Math.min(16, Math.min(w, h) * 0.068));
      strokes.forEach((st) => {
        if (st.isDot) {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
          ctx.beginPath();
          ctx.arc(st.points[0].x, st.points[0].y, 6.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(st.points[0].x, st.points[0].y);
          for (let i = 1; i < st.points.length; i++) ctx.lineTo(st.points[i].x, st.points[i].y);
          ctx.stroke();
        }
      });
      ctx.restore();

      // Completed strokes (natural vibrant ink)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(9.5, Math.min(14.5, Math.min(w, h) * 0.06));
      ctx.strokeStyle = this.langCfg.color || '#0f766e';
      ctx.fillStyle = this.langCfg.color || '#0f766e';
      for (let i = 0; i < doneCount; i++) {
        const st = strokes[i];
        if (st.isDot) {
          ctx.beginPath();
          ctx.arc(st.points[0].x, st.points[0].y, 7.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(st.points[0].x, st.points[0].y);
          for (let p = 1; p < st.points.length; p++) ctx.lineTo(st.points[p].x, st.points[p].y);
          ctx.stroke();
        }
      }

      // Active animated stroke trail using exact arc-length sampling
      let headPt = null;
      if (curStroke) {
        if (curStroke.isDot) {
          headPt = curStroke.points[0];
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(headPt.x, headPt.y, 7.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const { head, upToIdx } = this.sampleByArcLength(curStroke, curFrac);
          headPt = head;
          if (curFrac > 0.005) {
            ctx.shadowColor = '#f59e0b';
            ctx.shadowBlur = 9;
            ctx.strokeStyle = '#ea580c';
            ctx.beginPath();
            ctx.moveTo(curStroke.points[0].x, curStroke.points[0].y);
            for (let p = 1; p <= upToIdx; p++) ctx.lineTo(curStroke.points[p].x, curStroke.points[p].y);
            ctx.lineTo(head.x, head.y);
            ctx.stroke();
          }
        }

        // Start number badge (fades gently once pencil is well underway so shape stays clean)
        if (curFrac < 0.85) {
          const sPt = curStroke.points[0];
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.fillStyle = '#16a34a';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.4;
          ctx.arc(sPt.x, sPt.y, 11.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 11.5px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(doneCount + 1), sPt.x, sPt.y + 0.5);
        }
      }
      ctx.restore();

      // Move friendly pencil SVG so exact graphite tip touches (headPt.x, headPt.y)
      if (pencilEl) {
        pencilEl.classList.toggle('is-lifting', isLifting);
        if (headPt) {
          pencilEl.classList.remove('hidden');
          pencilEl.style.left = `${(headPt.x / w) * 100}%`;
          pencilEl.style.top = `${(headPt.y / h) * 100}%`;
        } else {
          pencilEl.classList.add('hidden');
        }
      }
    };

    const runStroke = () => {
      if (token !== this.runToken) return;
      if (sIdx >= strokes.length) {
        renderFrame(strokes.length, null, 1, false);
        onDone();
        return;
      }
      const st = strokes[sIdx];
      const cue = cues[sIdx % Math.max(1, cues.length)] || `Stroke ${sIdx + 1}!`;
      if (cueEl) cueEl.textContent = `Stroke ${sIdx + 1}: ${cue}`;
      audioEngine.playPop();

      let speechDone = false;
      this.cb.speakCue(cue, () => {
        speechDone = true;
      });

      const strokeDurMs = st.isDot
        ? slowMode ? 700 : 480
        : Math.max(slowMode ? 1150 : 720, Math.min(slowMode ? 2800 : 1850, (st.totalLen / basePxPerSec) * 1000));

      const started = performance.now();
      const tick = (now) => {
        if (token !== this.runToken) return;
        const linear = Math.min(1, (now - started) / strokeDurMs);
        renderFrame(sIdx, st, easeInOut(linear), false);
        if (linear < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          // Lift pencil smoothly while waiting for spoken chant to conclude
          renderFrame(sIdx + 1, st, 1, true);
          const waitForSpeech = () => {
            if (token !== this.runToken) return;
            if (speechDone || performance.now() - started >= 3400) {
              sIdx++;
              this.addTimer(runStroke, 200);
            } else {
              this.addTimer(waitForSpeech, 110);
            }
          };
          waitForSpeech();
        }
      };
      this.rafId = requestAnimationFrame(tick);
    };

    renderFrame(0, strokes[0], 0, false);
    runStroke();
  }

  runMemorySequence({ slowMode, childName, autoAdvance = false, onSlideshowComplete = null }) {
    this.clearAsync();
    const token = this.runToken;
    const item = this.item;
    if (!item) return;

    const beat1Card = this.el.querySelector('#beat1Panel');
    const beat2Card = this.el.querySelector('#beat2Panel');
    const beat3Card = this.el.querySelector('#beat3Panel');
    const cheerEl = this.el.querySelector('#airWriteCheerText');
    const mode = this.learnViewMode;

    const showOnly = (num) => {
      if (beat1Card) beat1Card.classList.toggle('beat-hidden', num !== 1 && mode !== 'both');
      if (beat2Card) beat2Card.classList.toggle('beat-hidden', num !== 2 && mode === 'picture');
      if (beat3Card) beat3Card.classList.toggle('beat-hidden', num !== 3 && mode === 'picture');
      this.el.querySelectorAll('.beat-card').forEach((c) => c.classList.remove('beat-focus'));
      const active = num === 1 ? beat1Card : num === 2 ? beat2Card : beat3Card;
      active?.classList.add('beat-focus');
      this.renderBeatPills(num);
    };

    const startBeat3 = () => {
      if (token !== this.runToken) return;
      showOnly(3);
      if (item.num && item.num >= 10) {
        this.playCountSequence();
      }
      const cheer = item.mnemonicTip
        ? `${item.mnemonicTip} ${getAirWriteCheer(this.langCfg.code, childName)}`
        : getAirWriteCheer(this.langCfg.code, childName);
      if (cheerEl) cheerEl.textContent = cheer;

      this.cb.speakCue(getAirWriteCheer(this.langCfg.code, childName), () => {
        if (token !== this.runToken) return;
        if (autoAdvance && typeof onSlideshowComplete === 'function') {
          this.addTimer(() => {
            if (token === this.runToken && this.isPlayingSlide) onSlideshowComplete();
          }, 2200);
        }
      });
    };

    const startBeat2 = () => {
      if (token !== this.runToken) return;
      showOnly(2);
      this.animateStrokeMovie(token, slowMode, () => {
        if (token !== this.runToken) return;
        this.addTimer(startBeat3, 280);
      });
    };

    // Start based on view toggle
    if (mode === 'movie') {
      startBeat2();
      return;
    }

    // Beat 1: Recognize (Object + Sound)
    showOnly(1);
    this.triggerSparkle();
    this.cb.speakItem(item, () => {
      if (token !== this.runToken) return;
      if (mode === 'picture') {
        if (autoAdvance && typeof onSlideshowComplete === 'function') {
          this.addTimer(() => {
            if (token === this.runToken && this.isPlayingSlide) onSlideshowComplete();
          }, 2200);
        }
        return;
      }
      this.addTimer(startBeat2, 320);
    });
  }

  renderTensAndOnesHtml(item) {
    const n = item.num;
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    let html = '';

    if (n <= 10) {
      const cols = n <= 5 ? n : 5;
      const tokens = [];
      for (let i = 0; i < n; i++) {
        tokens.push(`<span class="count-token count-enter" style="animation-delay:${i * 22}ms">${item.icon}</span>`);
      }
      html = `<div class="count-row" style="grid-template-columns:repeat(${Math.max(1, cols)}, minmax(24px, 40px))">${tokens.join('')}</div>`;
      return html;
    }

    // 10-50: Tens glowing bundles + Ones in a row of 5
    const bundles = [];
    for (let t = 0; t < tens; t++) {
      const mini = item.icon.repeat(10);
      bundles.push(`<div class="ten-bundle" aria-label="Group of 10"><span class="ten-bundle-tag">10</span><span class="ten-bundle-icons">${mini}</span></div>`);
    }
    const singles = [];
    for (let o = 0; o < ones; o++) {
      singles.push(`<span class="count-token count-enter">${item.icon}</span>`);
    }
    return `
      <div class="tens-wrap">${bundles.join('')}</div>
      ${ones > 0 ? `<div class="ones-wrap"><span class="ones-label">+ ${ones}:</span>${singles.join('')}</div>` : ''}
    `;
  }

  render(item, langCfg, tabKey, index, totalCount) {
    this.clearAsync();
    this.item = item;
    this.langCfg = langCfg;
    this.tabKey = tabKey;
    this.index = index;
    this.totalCount = totalCount;
    if (!item || !langCfg) return;

    const isNum = !!item.num;
    const isUr = langCfg.code === 'ur';
    const isBlank = item.word === item.char;
    const mnemonic = getMnemonicShape(item.mnemonicShapeId);

    const headlineHtml = isNum
      ? `<span class="num-native-big ${isUr ? 'script-ur' : ''}">${item.char}</span>${langCfg.code !== 'en' ? `<span class="num-intl-badge">${item.intlDigit}</span>` : ''}`
      : `<div class="learn-big-glyph ${isUr ? 'script-ur' : ''}" style="color:${langCfg.color}">${item.char}</div>`;

    const wordHtml = isNum
      ? langCfg.code === 'en'
        ? `${item.char} • ${item.word}`
        : `${item.char} • ${item.intlDigit} • ${item.word} • ${item.phonetic}`
      : isBlank
        ? `<span class="${isUr ? 'script-ur' : ''}">${item.char}</span>`
        : `<span class="${isUr ? 'script-ur' : ''}">${highlightLeadChar(item.word, item.char)}</span>`;

    const subMeta = isNum
      ? item.mnemonicTip
      : langCfg.code === 'en'
        ? item.spokenLabel
        : isBlank
          ? item.phonetic
          : `${item.phonetic} • ${item.englishMeaning}`;

    const beat1Art = isNum
      ? `<div class="num-beat1-hero">${headlineHtml}</div>`
      : `<div class="learn-glyph-and-art">${headlineHtml}<div class="learn-svg-frame">${renderIllustrationHtml(item)}</div></div>`;

    const beat3Visual = isNum && item.num >= 10
      ? `<div class="tens-ones-panel">${this.renderTensAndOnesHtml(item)}<div class="count-progress-badge">${item.num} ${item.icon}</div></div>`
      : mnemonic
        ? `<div class="mnemonic-morph-box"><div class="mnemonic-svg anim-wiggle">${mnemonic.svg}</div><div class="mnemonic-tip">${item.mnemonicTip || mnemonic.tip}</div></div>`
        : `<div class="mnemonic-morph-box"><div class="mnemonic-tip">${item.mnemonicTip || 'Air-write big in the sky!'}</div></div>`;

    this.el.innerHTML = `
      <div class="learn-stage memory-stage" dir="${langCfg.dir}">
        <div class="learn-top-meta">
          <span class="learn-group-tag">${langCfg.name} • ${item.group || tabKey}</span>
          <div class="beat-pills" aria-label="Memory steps">
            <span class="beat-pill is-active" data-beat-pill="1">1. See</span>
            <span class="beat-pill" data-beat-pill="2">2. Watch</span>
            <span class="beat-pill" data-beat-pill="3">3. Remember</span>
          </div>
          <span class="learn-tap-hint">${index + 1}/${totalCount}</span>
        </div>

        <div class="memory-grid mode-${this.learnViewMode}" id="learnStageTap">
          <!-- Beat 1: Recognize -->
          <div class="beat-card beat-focus" id="beat1Panel">
            <div class="beat-label">1. See &amp; Hear</div>
            ${beat1Art}
            <div class="learn-word-card">
              <div class="learn-word-native">${wordHtml}</div>
              <div class="learn-word-meta">${subMeta}</div>
            </div>
          </div>

          <!-- Beat 2: Watch How to Write -->
          <div class="beat-card" id="beat2Panel">
            <div class="beat-label">2. Watch How to Write</div>
            <div class="mini-notebook-box">
              <canvas id="learnStrokeCanvas" class="mini-stroke-canvas"></canvas>
              <div id="learnPencilActor" class="pencil-actor hidden">${renderFriendlyPencilSvg()}</div>
            </div>
            <div id="strokeChantCaption" class="chant-caption">${(item.strokeCues && item.strokeCues[0]) || 'Watch the pencil!'}</div>
          </div>

          <!-- Beat 3: Shape-Memory Morph & Bridge to Write -->
          <div class="beat-card" id="beat3Panel">
            <div class="beat-label">3. Remember &amp; Air-Write</div>
            ${beat3Visual}
            <div id="airWriteCheerText" class="air-write-cheer">Trace it big in the air!</div>
            <button type="button" id="tryWritingBridgeBtn" class="btn-3d try-write-btn">✍️ Try Writing It!</button>
          </div>
        </div>
      </div>
    `;

    this.el.querySelector('#tryWritingBridgeBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      audioEngine.ensureCtx();
      this.cb.onSwitchToWrite();
    });

    this.el.querySelector('#learnStageTap')?.addEventListener('click', (e) => {
      if (e.target.closest('#tryWritingBridgeBtn')) return;
      audioEngine.ensureCtx();
      this.cb.onReplayMemory();
    });
  }
}
