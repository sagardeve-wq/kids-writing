import { getNotebookLayout, getMathsBoxes } from '../utils/geometry.js';
import {
  buildPixelStrokesForItem,
  TraceSession,
  getNextUnhitIndex
} from '../utils/tracingEngine.js';
import { getRawStrokesForChar } from './printWorkbook.js';
import { audioEngine } from '../utils/audioEngine.js';

export class WriteNotebookController {
  constructor(containerEl, callbacks) {
    this.el = containerEl;
    this.cb = callbacks;
    this.wrap = null;
    this.canvas = null;
    this.ctx = null;
    this.canvasW = 320;
    this.canvasH = 320;
    this.dpr = 1;
    this.currentColor = '#ef4444';
    this.guideStyle = 'dotted'; // 'dotted' | 'light'
    this.rainbowHue = 0;
    this.session = new TraceSession([], 320, 320, '#ef4444');
    this.item = null;
    this.langCfg = null;
    this.tabKey = '';
    this.demoAnimating = false;
    this.demoDotPos = null;
    this.demoFrameId = null;
    this.badgePulseUntil = 0;
    this.badgePulseRaf = null;
    this.hintStatusTimer = null;
    this.ro = null;

    this.mountDom();
  }

  mountDom() {
    this.el.innerHTML = `
      <div class="prompt-strip" id="writePromptStrip">
        <button type="button" id="promptSpeakArea" class="prompt-left">
          <span id="writeItemIcon" class="prompt-icon">🍎</span>
          <div class="prompt-text-wrap">
            <div class="prompt-title">
              <span id="writeItemTitle">A • Apple</span>
              <span id="writeFallbackBadge" class="guide-badge-fallback hidden">Auto guide</span>
            </div>
            <div id="strokeStatus" class="stroke-status">Stroke 1 of 3</div>
          </div>
        </button>
        <button type="button" id="writeSpeakBtn" class="btn-3d speak-btn">🔊 Speak</button>
      </div>
      <div id="writeCountStrip" class="write-count-strip hidden"></div>
      <div id="notebookWrap">
        <canvas id="notebookCanvas"></canvas>
      </div>
      <div id="celebrateBanner" class="hidden" role="status" aria-live="polite">
        <div class="celeb-header">
          <span id="celebIcon" class="celeb-icon">🌟</span>
          <div style="min-width:0">
            <div id="celebTitle" class="celeb-title">Shabash!</div>
            <div id="celebSub" class="celeb-sub">You wrote it!</div>
          </div>
        </div>
        <div class="celeb-actions">
          <button type="button" id="celebAgainBtn" class="btn-3d celeb-btn-again">Write Again 🔄</button>
          <button type="button" id="celebNextBtn" class="btn-3d celeb-btn-next">Next ➡️</button>
        </div>
      </div>
    `;

    this.wrap = this.el.querySelector('#notebookWrap');
    this.canvas = this.el.querySelector('#notebookCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

    this.el.querySelector('#promptSpeakArea')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      this.cb.onSpeak();
    });
    this.el.querySelector('#writeSpeakBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      this.cb.onSpeak();
    });
    this.el.querySelector('#celebAgainBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      this.resetCurrent();
    });
    this.el.querySelector('#celebNextBtn')?.addEventListener('click', () => {
      audioEngine.ensureCtx();
      this.cb.onNext();
    });

    this.bindPointerEvents();

    if (typeof ResizeObserver !== 'undefined' && this.wrap) {
      this.ro = new ResizeObserver(() => this.resizeCanvas(false));
      this.ro.observe(this.wrap);
    }
    window.addEventListener('resize', () => this.resizeCanvas(false));
  }

  isNumberTab() {
    return this.tabKey === '123' || this.tabKey === 'num' || /^n\d+_\d+$/.test(this.tabKey);
  }

  setColor(color) {
    this.currentColor = color;
    this.session.color = color;
    this.renderCanvas();
  }

  toggleGuideStyle() {
    this.guideStyle = this.guideStyle === 'dotted' ? 'light' : 'dotted';
    this.renderCanvas();
    return this.guideStyle;
  }

  loadItem(item, langCfg, tabKey) {
    this.stopDemo();
    this.item = item;
    this.langCfg = langCfg;
    this.tabKey = tabKey;

    const banner = this.el.querySelector('#celebrateBanner');
    if (banner) banner.classList.add('hidden');

    const strip = this.el.querySelector('#writePromptStrip');
    if (strip) strip.setAttribute('dir', langCfg.dir);

    const iconEl = this.el.querySelector('#writeItemIcon');
    const titleEl = this.el.querySelector('#writeItemTitle');
    const fallbackBadge = this.el.querySelector('#writeFallbackBadge');
    const countStrip = this.el.querySelector('#writeCountStrip');

    if (iconEl) iconEl.textContent = item.icon || '✏️';
    if (titleEl) titleEl.textContent = item.title;
    if (fallbackBadge) {
      fallbackBadge.classList.toggle('hidden', item.guideType !== 'glyph-fallback');
    }

    if (countStrip) {
      if (item.num) {
        const preview = item.num <= 12
          ? item.icon.repeat(item.num)
          : `${item.icon.repeat(5)}  …  (${item.num} ${item.icon})`;
        countStrip.textContent = langCfg.code === 'en'
          ? `${item.char} • ${item.word} — ${preview}`
          : `${item.char} • ${item.intlDigit} • ${item.word} (${item.phonetic}) — ${preview}`;
        countStrip.classList.remove('hidden');
      } else {
        countStrip.classList.add('hidden');
      }
    }

    this.resizeCanvas(true);
  }

  resetCurrent() {
    this.stopDemo();
    const banner = this.el.querySelector('#celebrateBanner');
    if (banner) banner.classList.add('hidden');
    this.rebuildStrokes();
    this.renderCanvas();
  }

  rebuildStrokes() {
    if (!this.item || !this.langCfg) return;
    const built = buildPixelStrokesForItem({
      item: this.item,
      lang: this.langCfg.code,
      tab: this.tabKey,
      rulingType: this.langCfg.rulingType,
      canvasW: this.canvasW,
      canvasH: this.canvasH,
      color: this.currentColor,
      getCharStrokes: (ch, _lang, tab, it) => getRawStrokesForChar(ch, this.langCfg, tab, it)
    });
    this.session = new TraceSession(built, this.canvasW, this.canvasH, this.currentColor);
    this.updateStrokeStatus();
  }

  resizeCanvas(forceRebuild = false) {
    if (!this.wrap || !this.canvas || !this.ctx) return;
    const rect = this.wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    // Ignore < 2px mobile browser-bar jitter so drawing progress is never wiped mid-letter
    const sizeChanged =
      Math.abs(rect.width - this.canvasW) >= 2 || Math.abs(rect.height - this.canvasH) >= 2;
    if (!forceRebuild && !sizeChanged && this.session.strokes.length > 0) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvasW = rect.width;
    this.canvasH = rect.height;
    this.canvas.width = Math.round(this.canvasW * this.dpr);
    this.canvas.height = Math.round(this.canvasH * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.rebuildStrokes();
    this.renderCanvas();
  }

  drawNotebookRulings() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvasW, this.canvasH);
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, this.canvasW, this.canvasH);

    if (this.isNumberTab()) {
      const gridStep = Math.max(28, Math.min(this.canvasW, this.canvasH) / 9);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gridStep; x < this.canvasW; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, this.canvasH);
      }
      for (let y = gridStep; y < this.canvasH; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(this.canvasW, y);
      }
      ctx.stroke();

      const chars = Array.from(String(this.item ? this.item.char : '1'));
      const boxes = getMathsBoxes(chars.length, this.canvasW, this.canvasH);
      boxes.forEach((box) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(box.x, box.y, box.w, box.h, 16);
        else ctx.rect(box.x, box.y, box.w, box.h);
        ctx.fill();
        ctx.stroke();
      });
      return;
    }

    const lay = getNotebookLayout(
      this.langCfg ? this.langCfg.code : 'en',
      this.tabKey,
      this.canvasW,
      this.canvasH,
      this.langCfg ? this.langCfg.rulingType : 'headline'
    );

    if (lay.kind === '4line-cap' || lay.kind === '4line-small') {
      lay.lines.forEach((ln) => {
        ctx.strokeStyle = ln.color;
        ctx.lineWidth = ln.lw;
        ctx.beginPath();
        ctx.moveTo(0, ln.y);
        ctx.lineTo(this.canvasW, ln.y);
        ctx.stroke();
      });
    } else if (lay.kind === 'urdu-rtl') {
      // Urdu baseline + dashed midline horizontal ruling
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, lay.baseY);
      ctx.lineTo(this.canvasW, lay.baseY);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, lay.midY);
      ctx.lineTo(this.canvasW, lay.midY);
      ctx.stroke();
      ctx.restore();
    } else {
      // Authentic 2-line / headline Indian school notebook
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, lay.topY);
      ctx.lineTo(this.canvasW, lay.topY);
      ctx.moveTo(0, lay.botY);
      ctx.lineTo(this.canvasW, lay.botY);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, lay.matraY);
      ctx.lineTo(this.canvasW, lay.matraY);
      ctx.stroke();
      ctx.restore();
    }

    // For glyph-fallback Indic letters, show faint real webfont glyph underneath so shape stays 100% authentic
    if (this.item && this.item.guideType === 'glyph-fallback' && !this.isNumberTab()) {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 118, 110, 0.14)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.round(Math.min(this.canvasW, this.canvasH) * 0.56)}px ${this.langCfg.fontFamily}`;
      ctx.fillText(this.item.char, this.canvasW / 2, this.canvasH / 2 + 4);
      ctx.restore();
    }
  }

  drawSmoothPath(pts) {
    if (!pts || !pts.length) return;
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
  }

  renderCanvas() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.drawNotebookRulings();

    const strokes = this.session.strokes;
    const strokeWidth = Math.max(15, Math.min(26, Math.min(this.canvasW, this.canvasH) * 0.056));
    const dotRadius = Math.max(5.0, Math.min(7.5, Math.min(this.canvasW, this.canvasH) * 0.019));

    // Optional Light solid underlay beneath crisp dots
    if (this.guideStyle === 'light') {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = strokeWidth * 1.1;
      strokes.forEach((st) => {
        if (st.isDot) {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.30)';
          ctx.beginPath();
          ctx.arc(st.points[0].x, st.points[0].y, strokeWidth * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          this.drawSmoothPath(st.points);
        }
      });
      ctx.restore();
    }

    strokes.forEach((st, idx) => {
      if (st.completed) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (st.color === 'rainbow') {
          const grad = ctx.createLinearGradient(0, 0, this.canvasW, this.canvasH);
          grad.addColorStop(0, '#ef4444');
          grad.addColorStop(0.25, '#f59e0b');
          grad.addColorStop(0.5, '#16a34a');
          grad.addColorStop(0.75, '#2563eb');
          grad.addColorStop(1, '#9333ea');
          ctx.strokeStyle = grad;
          ctx.fillStyle = grad;
        } else {
          ctx.strokeStyle = st.color;
          ctx.fillStyle = st.color;
        }
        ctx.lineWidth = strokeWidth;
        if (st.isDot) {
          ctx.beginPath();
          ctx.arc(st.points[0].x, st.points[0].y, strokeWidth * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else {
          this.drawSmoothPath(st.points);
        }
        ctx.restore();
        return;
      }

      const isActive = idx === this.session.activeStrokeIdx && !this.session.isLetterComplete;

      st.dots.forEach((pt, dIdx) => {
        const isHit = st.hitFlags[dIdx];
        ctx.beginPath();
        if (isHit) {
          ctx.fillStyle =
            this.currentColor === 'rainbow'
              ? `hsl(${(dIdx * 18 + this.rainbowHue) % 360}, 90%, 52%)`
              : this.currentColor;
          ctx.arc(pt.x, pt.y, strokeWidth * 0.48, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = isActive ? '#0284c7' : '#94a3b8';
          ctx.arc(pt.x, pt.y, isActive ? dotRadius * 1.12 : dotRadius * 0.88, 0, Math.PI * 2);
        }
        ctx.fill();
      });

      if (isActive && !st.isDot) {
        let maxHit = -1;
        for (let k = 0; k < st.hitFlags.length; k++) {
          if (st.hitFlags[k]) maxHit = k;
        }
        if (maxHit >= 1) {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.lineWidth = strokeWidth;
          ctx.strokeStyle =
            this.currentColor === 'rainbow'
              ? `hsl(${this.rainbowHue % 360}, 90%, 52%)`
              : this.currentColor;
          ctx.beginPath();
          ctx.moveTo(st.dots[0].x, st.dots[0].y);
          for (let k = 1; k <= maxHit; k++) ctx.lineTo(st.dots[k].x, st.dots[k].y);
          ctx.stroke();
          ctx.restore();
        }

        // Directional chevron arrow(s) cleanly ahead of current position (avoids overlapping retraces on b/d/h/m/n/p/q/r/u)
        if (st.dots.length >= 6) {
          const arrowIndices = [];
          const nextArrow = Math.min(st.dots.length - 2, Math.max(1, maxHit + 3));
          arrowIndices.push(nextArrow);
          if (st.dots.length >= 16 && nextArrow + 6 < st.dots.length - 1) {
            arrowIndices.push(nextArrow + 6);
          }
          arrowIndices.forEach((midIdx) => {
            if (midIdx <= maxHit || midIdx >= st.dots.length - 1) return;
            const pA = st.dots[midIdx];
            const pB = st.dots[midIdx + 1];
            const ang = Math.atan2(pB.y - pA.y, pB.x - pA.x);
            ctx.save();
            ctx.translate(pA.x, pA.y);
            ctx.rotate(ang);
            ctx.strokeStyle = '#0369a1';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(-7, -6);
            ctx.lineTo(3, 0);
            ctx.lineTo(-7, 6);
            ctx.stroke();
            ctx.restore();
          });
        }

        // Small star target at stroke end
        const sPt = st.dots[0];
        const ePt = st.dots[st.dots.length - 1];
        if (Math.hypot(ePt.x - sPt.x, ePt.y - sPt.y) > 40) {
          ctx.save();
          ctx.font = '18px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('⭐', ePt.x, ePt.y);
          ctx.restore();
        }
      }
    });

    // Numbered green start/resume badge
    if (!this.session.isLetterComplete && strokes[this.session.activeStrokeIdx]) {
      const st = strokes[this.session.activeStrokeIdx];
      const nextIdx = getNextUnhitIndex(st);
      const badgePt = st.dots[nextIdx] || st.dots[0];
      const badgeR = Math.max(17, Math.min(24, Math.min(this.canvasW, this.canvasH) * 0.054));
      const now = Date.now();
      const pulsing = now < this.badgePulseUntil;
      const pulseScale = pulsing ? 1.25 + 0.35 * Math.sin(now / 55) : 1.0;

      ctx.beginPath();
      ctx.fillStyle = pulsing ? 'rgba(249, 115, 22, 0.32)' : 'rgba(34, 197, 94, 0.24)';
      ctx.arc(badgePt.x, badgePt.y, badgeR * 1.48 * pulseScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = pulsing ? '#f97316' : '#22c55e';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.arc(badgePt.x, badgePt.y, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `800 ${Math.round(badgeR * 1.02)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(this.session.activeStrokeIdx + 1), badgePt.x, badgePt.y + 1);
    }

    // Read-only animated Demo pointer
    if (this.demoAnimating && this.demoDotPos) {
      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = 'rgba(236, 72, 153, 0.28)';
      ctx.arc(this.demoDotPos.x, this.demoDotPos.y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = '#ec4899';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.arc(this.demoDotPos.x, this.demoDotPos.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  updateStrokeStatus() {
    const el = this.el.querySelector('#strokeStatus');
    if (!el) return;
    el.classList.remove('hint');
    if (this.session.isLetterComplete) {
      el.textContent = '✨ Completed!';
      el.classList.add('done');
    } else {
      el.textContent = `Stroke ${this.session.activeStrokeIdx + 1} of ${Math.max(1, this.session.strokes.length)}`;
      el.classList.remove('done');
    }
  }

  triggerStartBadgeHint() {
    this.badgePulseUntil = Date.now() + 750;
    const stEl = this.el.querySelector('#strokeStatus');
    if (stEl && !this.session.isLetterComplete) {
      stEl.textContent = `Start on green circle ${this.session.activeStrokeIdx + 1}!`;
      stEl.classList.add('hint');
      clearTimeout(this.hintStatusTimer);
      this.hintStatusTimer = setTimeout(() => {
        if (!this.session.isLetterComplete) this.updateStrokeStatus();
      }, 950);
    }
    if (this.badgePulseRaf) cancelAnimationFrame(this.badgePulseRaf);
    const tick = () => {
      this.renderCanvas();
      if (Date.now() < this.badgePulseUntil && !this.session.isLetterComplete) {
        this.badgePulseRaf = requestAnimationFrame(tick);
      } else {
        this.badgePulseRaf = null;
        this.renderCanvas();
      }
    };
    this.badgePulseRaf = requestAnimationFrame(tick);
  }

  showCelebration(childName) {
    const banner = this.el.querySelector('#celebrateBanner');
    const cIcon = this.el.querySelector('#celebIcon');
    const cTitle = this.el.querySelector('#celebTitle');
    const cSub = this.el.querySelector('#celebSub');
    if (cIcon && this.item) cIcon.textContent = this.item.icon || '🌟';
    if (cTitle && this.langCfg) {
      cTitle.textContent = `🌟 ${this.langCfg.learnPraise(childName)}`;
    }
    if (cSub && this.item) {
      cSub.textContent = this.langCfg.code === 'en'
        ? `You wrote ${this.item.spokenLabel}!`
        : this.item.title;
    }
    if (banner) banner.classList.remove('hidden');
  }

  stopDemo() {
    this.demoAnimating = false;
    this.demoDotPos = null;
    if (this.demoFrameId) {
      cancelAnimationFrame(this.demoFrameId);
      this.demoFrameId = null;
    }
  }

  playDemo() {
    this.stopDemo();
    const strokes = this.session.strokes;
    if (!strokes.length) return;
    this.demoAnimating = true;
    let sIdx = 0;
    let pIdx = 0;
    let lastTime = 0;

    const step = (ts) => {
      if (!this.demoAnimating) return;
      if (!lastTime) lastTime = ts;
      if (ts - lastTime >= 35) {
        lastTime = ts;
        const st = strokes[sIdx];
        if (!st) {
          this.stopDemo();
          this.renderCanvas();
          return;
        }
        this.demoDotPos = st.dots[pIdx] || st.dots[0];
        this.renderCanvas();
        pIdx++;
        if (pIdx >= st.dots.length) {
          pIdx = 0;
          sIdx++;
        }
      }
      this.demoFrameId = requestAnimationFrame(step);
    };
    this.demoFrameId = requestAnimationFrame(step);
  }

  bindPointerEvents() {
    if (!this.canvas) return;
    const getPt = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvas.addEventListener(
      'pointerdown',
      (e) => {
        e.preventDefault();
        audioEngine.ensureCtx();
        this.stopDemo();
        try {
          this.canvas.setPointerCapture(e.pointerId);
        } catch (_err) {}
        const res = this.session.pointerDown(getPt(e), e.pointerId);
        if (res.event === 'wrong_start') {
          this.triggerStartBadgeHint();
        } else if (res.event === 'stroke_complete') {
          audioEngine.playStrokePop();
          this.updateStrokeStatus();
          this.renderCanvas();
        } else if (res.event === 'letter_complete') {
          this.updateStrokeStatus();
          this.renderCanvas();
          const name = this.cb.onLetterComplete(this.item);
          this.showCelebration(name);
        } else if (res.event === 'armed') {
          if (res.hit) audioEngine.playSparkle();
          this.renderCanvas();
        }
      },
      { passive: false }
    );

    this.canvas.addEventListener(
      'pointermove',
      (e) => {
        if (!this.session.isDrawing || !this.session.strokeArmed) return;
        e.preventDefault();
        const res = this.session.pointerMove(getPt(e), e.pointerId);
        if (res.event === 'progress') {
          this.rainbowHue = (this.rainbowHue + 10) % 360;
          audioEngine.playSparkle();
          this.renderCanvas();
        } else if (res.event === 'stroke_complete') {
          audioEngine.playStrokePop();
          this.updateStrokeStatus();
          this.renderCanvas();
        } else if (res.event === 'letter_complete') {
          this.updateStrokeStatus();
          this.renderCanvas();
          const name = this.cb.onLetterComplete(this.item);
          this.showCelebration(name);
        }
      },
      { passive: false }
    );

    const end = (e) => this.session.pointerUp(e.pointerId);
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);
  }
}
