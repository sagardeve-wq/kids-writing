// Built-in "Record Your Own Hand" Stroke Studio (Welcome Screen / #studio only — toddler-safe!)
// Trace any letter or digit directly over the real Google Noto webfont glyph in your exact 1-stroke hand.
// Saved overrides apply live to Learn Mode, Write Mode, and Printable A4 PDFs, and export cleanly to JSON.

import { LANGUAGES } from '../data/languages/index.js';
import { getNotebookLayout, getMathsBoxes, mapPointToLayout, mapDigitPoint, parsePathString } from '../utils/geometry.js';
import {
  getCustomStrokes,
  setCustomStrokes,
  deleteCustomStrokes,
  clearAllCustomStrokes,
  countCustomStrokes,
  exportCustomStrokesJson,
  importCustomStrokesJson,
  inverseMapFromLayout,
  inverseMapFromDigitBox,
  pointsToSmoothSvgPath
} from '../utils/customStrokes.js';
import { toNativeNumeral } from '../data/numWords.js';

function getStudioTabs(langCfg) {
  const letterTabs = langCfg.tabs
    .filter((t) => !t.isNumber)
    .map((t) => ({ key: t.key, label: t.label, isDigits: false }));
  return [...letterTabs, { key: 'digits', label: 'Digits 0–9', isDigits: true }];
}

function getStudioChars(langCfg, tabKey) {
  if (tabKey === 'digits') {
    return Array.from({ length: 10 }, (_, i) => {
      const ch = toNativeNumeral(langCfg.code, i);
      return { ch, label: `${ch} (${i})`, isDigit: true };
    });
  }
  const items = langCfg.items[tabKey] || [];
  return items.map((it) => ({ ch: it.char, label: it.char, isDigit: false }));
}

function getDefaultStrokes(langCfg, tabKey, ch) {
  if (tabKey === 'ABC') return langCfg.strokeMaps?.ABC?.[ch] || [];
  if (tabKey === 'abc') return langCfg.strokeMaps?.abc?.[ch] || [];
  if (tabKey === 'digits') return langCfg.strokeMaps?.digits?.[ch] || [];
  return langCfg.strokeMaps?.letters?.[ch] || [];
}

export function openStrokeStudioModal(
  backdrop,
  { initialLang = 'en', initialTab = '', showToast, onChanged, onClose, onPracticeChar }
) {
  let langCode = LANGUAGES[initialLang] ? initialLang : 'en';
  let tabKey = initialTab && !/^n\d+_\d+$/.test(initialTab) ? initialTab : getStudioTabs(LANGUAGES[langCode])[0].key;
  let charIdx = 0;
  let recordedStrokes = []; // array of SVG path strings (0..100 space)
  let liveRawPts = []; // active pointer points in canvas CSS px
  let isDrawing = false;
  let glyphOpacity = 0.24;
  let showDefaultGuide = false;
  let previewRaf = null;
  let exportOpen = false;
  let isInitialOpen = true;

  const stopPreview = () => {
    if (previewRaf) {
      cancelAnimationFrame(previewRaf);
      previewRaf = null;
    }
  };
  backdrop.__studioStopPreview = stopPreview;

  const getCtxGeom = (canvasW, canvasH) => {
    const langCfg = LANGUAGES[langCode];
    if (tabKey === 'digits') {
      const box = getMathsBoxes(1, canvasW, canvasH)[0];
      return { isDigit: true, box, lay: null, langCfg };
    }
    const lay = getNotebookLayout(langCode, tabKey, canvasW, canvasH, langCfg.rulingType);
    return { isDigit: false, box: null, lay, langCfg };
  };

  const mapToCanvas = (p, g) => (g.isDigit ? mapDigitPoint(p, g.box) : mapPointToLayout(p, g.lay));
  const mapFromCanvas = (x, y, g) => (g.isDigit ? inverseMapFromDigitBox(x, y, g.box) : inverseMapFromLayout(x, y, g.lay));

  function loadCharDraft() {
    stopPreview();
    const langCfg = LANGUAGES[langCode];
    const chars = getStudioChars(langCfg, tabKey);
    if (charIdx >= chars.length) charIdx = 0;
    const ch = chars[charIdx]?.ch || '';
    const custom = getCustomStrokes(langCode, tabKey, ch);
    recordedStrokes = custom ? custom.slice() : [];
    liveRawPts = [];
  }

  function render() {
    stopPreview();
    const langCfg = LANGUAGES[langCode];
    const tabs = getStudioTabs(langCfg);
    if (!tabs.some((t) => t.key === tabKey)) tabKey = tabs[0].key;
    const chars = getStudioChars(langCfg, tabKey);
    if (charIdx >= chars.length) charIdx = 0;
    const active = chars[charIdx];
    const isCustom = !!getCustomStrokes(langCode, tabKey, active.ch);
    const savedCountLang = countCustomStrokes(langCode);
    const savedCountAll = countCustomStrokes();

    backdrop.classList.remove('hidden');
    backdrop.innerHTML = `
      <div class="modal-card studio-modal-card" role="document">
        <div class="modal-header studio-modal-header">
          <div>
            <h2 class="modal-title" id="studioModalTitle">✍️ Teach in Your Own Handwriting</h2>
            <p class="studio-sub">Write once in your own natural flow — your child learns and traces your exact strokes.</p>
            <p class="studio-saved-meta" aria-live="polite">Saved: <strong>${savedCountLang}</strong> in ${langCfg.englishName} · <strong>${savedCountAll}</strong> total across languages</p>
          </div>
          <button type="button" id="studioCloseBtn" class="modal-close-btn" aria-label="Close Stroke Studio">✕</button>
        </div>

        <ol class="studio-onboard-strip" aria-label="Stroke Studio quick steps">
          <li><span class="studio-step-dot" aria-hidden="true">1</span> Trace over the faint glyph</li>
          <li><span class="studio-step-dot" aria-hidden="true">2</span> Preview &amp; save</li>
          <li><span class="studio-step-dot" aria-hidden="true">3</span> Hand back to your child</li>
        </ol>

        <div class="studio-controls-row">
          <select id="studioLangSel" class="studio-select" aria-label="Choose language">
            ${Object.values(LANGUAGES)
              .map((l) => `<option value="${l.code}"${l.code === langCode ? ' selected' : ''}>${l.name} (${l.englishName})</option>`)
              .join('')}
          </select>
          <div class="studio-tabs" role="group" aria-label="Character category">
            ${tabs
              .map(
                (t) =>
                  `<button type="button" class="studio-tab${t.key === tabKey ? ' active' : ''}" data-stab="${t.key}" aria-pressed="${t.key === tabKey}">${t.label}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="studio-char-strip" id="studioCharStrip" role="group" aria-label="Choose letter or digit">
          ${chars
            .map((c, idx) => {
              const done = !!getCustomStrokes(langCode, tabKey, c.ch);
              return `<button type="button" class="studio-char-btn${idx === charIdx ? ' active' : ''}${done ? ' has-custom' : ''}" data-sidx="${idx}" aria-pressed="${idx === charIdx}" aria-label="${c.label}${done ? ', custom saved' : ''}" style="font-family:${langCfg.fontFamily}">${c.ch}${done ? '<span class="studio-done-dot" aria-hidden="true">✓</span>' : ''}</button>`;
            })
            .join('')}
        </div>

        <div class="studio-body-grid">
          <div class="studio-pad-col">
            <div class="studio-canvas-wrap" id="studioCanvasWrap">
              <canvas id="studioCanvas" aria-label="Handwriting recording pad for ${active.label}"></canvas>
            </div>
            <div class="studio-pad-meta">
              <span class="studio-stroke-badge" id="studioStrokeBadge" aria-live="polite">${recordedStrokes.length} stroke${recordedStrokes.length === 1 ? '' : 's'} ${isCustom ? '· Custom ✓' : '· Draft'}</span>
              <label class="studio-opacity-label">Font <input id="studioOpacity" type="range" min="0" max="60" value="${Math.round(glyphOpacity * 100)}" aria-label="Background guide font opacity" /></label>
              <label class="studio-check-label"><input id="studioDefaultChk" type="checkbox"${showDefaultGuide ? ' checked' : ''} aria-label="Show default app guide overlay" /> App guide</label>
            </div>
          </div>

          <div class="studio-actions-col">
            <div class="studio-active-head">
              <span class="studio-big-char" style="font-family:${langCfg.fontFamily}">${active.label}</span>
              <span class="studio-hint">Draw with your finger or mouse right on the faint glyph. Tap briefly for a dot!</span>
            </div>

            <div class="studio-btn-grid">
              <button type="button" id="studioUndoBtn" class="btn-3d studio-btn studio-btn-muted">↩ Undo</button>
              <button type="button" id="studioClearBtn" class="btn-3d studio-btn studio-btn-muted">🗑 Clear</button>
              <button type="button" id="studioPreviewBtn" class="btn-3d studio-btn studio-btn-sky">▶ Preview</button>
              <button type="button" id="studioResetBtn" class="btn-3d studio-btn studio-btn-rose"${isCustom ? '' : ' disabled'}>↺ Default</button>
            </div>

            <button type="button" id="studioSaveNextBtn" class="btn-3d studio-btn studio-btn-save">💾 Save &amp; Next →</button>
            <button type="button" id="studioPracticeBtn" class="btn-3d studio-btn studio-btn-practice">▶ Try It With My Child</button>

            <div class="studio-nav-row">
              <button type="button" id="studioPrevBtn" class="btn-3d studio-btn-sm">◀ Prev</button>
              <span class="studio-pos" aria-live="polite">${charIdx + 1} / ${chars.length}</span>
              <button type="button" id="studioNextBtn" class="btn-3d studio-btn-sm">Next ▶</button>
            </div>

            <div class="studio-io-row">
              <button type="button" id="studioToggleExportBtn" class="btn-3d studio-btn-sm studio-btn-io" aria-expanded="${exportOpen}">📤 Export / Import JSON</button>
              <button type="button" id="studioClearLangBtn" class="btn-3d studio-btn-sm studio-btn-danger-soft"${savedCountLang ? '' : ' disabled'}>Clear ${langCfg.code.toUpperCase()}</button>
            </div>

            <div id="studioIoPanel" class="studio-io-panel${exportOpen ? '' : ' hidden'}">
              <textarea id="studioJsonBox" class="studio-textarea" rows="5" placeholder='Paste exported JSON here to import...'></textarea>
              <div class="studio-io-actions">
                <button type="button" id="studioCopyJsonBtn" class="btn-3d studio-btn-sm">📋 Copy</button>
                <button type="button" id="studioDownloadJsonBtn" class="btn-3d studio-btn-sm">⬇ Download</button>
                <button type="button" id="studioImportJsonBtn" class="btn-3d studio-btn-sm studio-btn-save-sm">📥 Import</button>
              </div>
              <p class="studio-io-note">Tip: Record your favorite letters on your phone, download/copy the JSON, and share it back anytime to bake them permanently into the app!</p>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = backdrop.querySelector('#studioCanvas');
    const wrap = backdrop.querySelector('#studioCanvasWrap');
    const ctx = canvas.getContext('2d');
    const badge = backdrop.querySelector('#studioStrokeBadge');
    let cw = 300;
    let chPx = 300;

    function syncSize() {
      const r = wrap.getBoundingClientRect();
      cw = Math.max(220, Math.round(r.width || 300));
      chPx = Math.max(220, Math.round(r.height || 300));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = cw * dpr;
      canvas.height = chPx * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawRulingsAndGlyph(g) {
      ctx.clearRect(0, 0, cw, chPx);
      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(0, 0, cw, chPx);

      if (g.isDigit) {
        const b = g.box;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(b.x, b.y, b.w, b.h, 16);
        else ctx.rect(b.x, b.y, b.w, b.h);
        ctx.fill();
        ctx.stroke();
      } else if (g.lay.kind === '4line-cap' || g.lay.kind === '4line-small') {
        g.lay.lines.forEach((ln) => {
          ctx.strokeStyle = ln.color;
          ctx.lineWidth = ln.lw;
          ctx.beginPath();
          ctx.moveTo(0, ln.y);
          ctx.lineTo(cw, ln.y);
          ctx.stroke();
        });
      } else if (g.lay.kind === 'urdu-rtl') {
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, g.lay.baseY);
        ctx.lineTo(cw, g.lay.baseY);
        ctx.stroke();
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = 'rgba(148,163,184,0.6)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, g.lay.midY);
        ctx.lineTo(cw, g.lay.midY);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, g.lay.topY);
        ctx.lineTo(cw, g.lay.topY);
        ctx.moveTo(0, g.lay.botY);
        ctx.lineTo(cw, g.lay.botY);
        ctx.stroke();
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = 'rgba(148,163,184,0.5)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, g.lay.matraY);
        ctx.lineTo(cw, g.lay.matraY);
        ctx.stroke();
        ctx.restore();
      }

      // Real Google Noto webfont glyph underlay
      if (glyphOpacity > 0.01) {
        ctx.save();
        ctx.fillStyle = `rgba(15, 23, 42, ${glyphOpacity.toFixed(2)})`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        let fSize = Math.round(cw * 0.62);
        let gy = chPx / 2;
        if (g.isDigit) {
          fSize = Math.round(g.box.h * 0.72);
          gy = g.box.y + g.box.h / 2 + 2;
        } else if (g.lay.kind === '4line-cap') {
          fSize = Math.round((g.lay.lines[2].y - g.lay.lines[0].y) * 1.38);
          gy = (g.lay.lines[0].y + g.lay.lines[2].y) / 2 + 2;
        } else if (g.lay.kind === '4line-small') {
          const xh = g.lay.lines[2].y - g.lay.lines[1].y;
          fSize = Math.round(xh * 1.9);
          gy = g.lay.lines[2].y - xh * 0.45;
        } else if (g.lay.kind === 'urdu-rtl') {
          gy = (g.lay.topY + g.lay.baseY) / 2 + 2;
          fSize = Math.round((g.lay.baseY - g.lay.topY) * 1.15);
        } else {
          gy = (g.lay.topY + g.lay.botY) / 2 + 2;
          fSize = Math.round((g.lay.botY - g.lay.topY) * 1.25);
        }
        ctx.font = `700 ${fSize}px ${g.langCfg.fontFamily}`;
        ctx.fillText(active.ch, cw / 2, gy);
        ctx.restore();
      }

      // Optional faint default guide overlay
      if (showDefaultGuide) {
        const defaults = getDefaultStrokes(g.langCfg, tabKey, active.ch);
        ctx.save();
        ctx.strokeStyle = 'rgba(234, 88, 12, 0.35)';
        ctx.fillStyle = 'rgba(234, 88, 12, 0.35)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash([4, 6]);
        defaults.forEach((d) => {
          const parsed = parsePathString(d);
          if (!parsed.points.length) return;
          const pts = parsed.points.map((p) => mapToCanvas(p, g));
          if (parsed.isDot) {
            ctx.beginPath();
            ctx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
            ctx.stroke();
          }
        });
        ctx.restore();
      }
    }

    const PALETTE = ['#0f766e', '#2563eb', '#9333ea', '#e11d48', '#d97706'];

    function drawRecorded(g, drawUpTo = null) {
      drawRulingsAndGlyph(g);
      const list = drawUpTo ? drawUpTo.list : recordedStrokes;
      list.forEach((d, idx) => {
        const parsed = parsePathString(d);
        if (!parsed.points.length) return;
        const pts = parsed.points.map((p) => mapToCanvas(p, g));
        const col = PALETTE[idx % PALETTE.length];
        ctx.save();
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (parsed.isDot) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, 6.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const maxPt = drawUpTo && idx === list.length - 1 ? drawUpTo.ptIdx : pts.length - 1;
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i <= maxPt; i++) ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }
        // Start numbered badge
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '800 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1), pts[0].x, pts[0].y + 0.5);
        ctx.restore();
      });

      if (liveRawPts.length > 0) {
        ctx.save();
        ctx.strokeStyle = '#0f766e';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(liveRawPts[0].x, liveRawPts[0].y);
        for (let i = 1; i < liveRawPts.length; i++) ctx.lineTo(liveRawPts[i].x, liveRawPts[i].y);
        ctx.stroke();
        ctx.restore();
      }
      if (badge) {
        badge.textContent = `${recordedStrokes.length} stroke${recordedStrokes.length === 1 ? '' : 's'} ${isCustom ? '· Custom ✓' : '· Draft'}`;
      }
    }

    syncSize();
    const geom = getCtxGeom(cw, chPx);
    drawRecorded(geom);

    function getCanvasPos(ev) {
      const r = canvas.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }

    canvas.addEventListener('pointerdown', (ev) => {
      stopPreview();
      ev.preventDefault();
      canvas.setPointerCapture(ev.pointerId);
      isDrawing = true;
      liveRawPts = [getCanvasPos(ev)];
      drawRecorded(geom);
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (!isDrawing) return;
      ev.preventDefault();
      const pt = getCanvasPos(ev);
      const prev = liveRawPts[liveRawPts.length - 1];
      if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 2.2) {
        liveRawPts.push(pt);
        drawRecorded(geom);
      }
    });
    const finishStroke = () => {
      if (!isDrawing) return;
      isDrawing = false;
      if (liveRawPts.length > 0) {
        const normPts = liveRawPts.map((p) => mapFromCanvas(p.x, p.y, geom));
        const svgD = pointsToSmoothSvgPath(normPts, 1.7);
        if (svgD) recordedStrokes.push(svgD);
      }
      liveRawPts = [];
      drawRecorded(geom);
    };
    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);

    if (isInitialOpen) {
      isInitialOpen = false;
      backdrop.querySelector('#studioCloseBtn')?.focus({ preventScroll: true });
    }

    // Controls
    backdrop.querySelector('#studioCloseBtn')?.addEventListener('click', () => {
      stopPreview();
      if (onClose) {
        onClose();
      } else {
        backdrop.classList.add('hidden');
        if (onChanged) onChanged();
      }
    });
    backdrop.querySelector('#studioLangSel')?.addEventListener('change', (e) => {
      langCode = e.target.value;
      tabKey = getStudioTabs(LANGUAGES[langCode])[0].key;
      charIdx = 0;
      loadCharDraft();
      render();
    });
    backdrop.querySelectorAll('[data-stab]').forEach((b) => {
      b.addEventListener('click', () => {
        tabKey = b.getAttribute('data-stab');
        charIdx = 0;
        loadCharDraft();
        render();
      });
    });
    backdrop.querySelectorAll('[data-sidx]').forEach((b) => {
      b.addEventListener('click', () => {
        charIdx = Number(b.getAttribute('data-sidx'));
        loadCharDraft();
        render();
      });
    });
    backdrop.querySelector('#studioOpacity')?.addEventListener('input', (e) => {
      glyphOpacity = Number(e.target.value) / 100;
      drawRecorded(geom);
    });
    backdrop.querySelector('#studioDefaultChk')?.addEventListener('change', (e) => {
      showDefaultGuide = e.target.checked;
      drawRecorded(geom);
    });
    backdrop.querySelector('#studioUndoBtn')?.addEventListener('click', () => {
      stopPreview();
      recordedStrokes.pop();
      drawRecorded(geom);
    });
    backdrop.querySelector('#studioClearBtn')?.addEventListener('click', () => {
      stopPreview();
      recordedStrokes = [];
      drawRecorded(geom);
    });
    backdrop.querySelector('#studioResetBtn')?.addEventListener('click', () => {
      stopPreview();
      deleteCustomStrokes(langCode, tabKey, active.ch);
      recordedStrokes = [];
      showToast?.(`Reset ${active.ch} to app default.`);
      if (onChanged) onChanged();
      render();
    });
    backdrop.querySelector('#studioPreviewBtn')?.addEventListener('click', () => {
      stopPreview();
      const target = recordedStrokes.length ? recordedStrokes : getDefaultStrokes(langCfg, tabKey, active.ch);
      if (!target.length) return;
      const t0 = performance.now();
      const perStroke = 720;
      const tick = (now) => {
        const el = now - t0;
        const sIdx = Math.floor(el / perStroke);
        if (sIdx >= target.length) {
          drawRecorded(geom, { list: target, ptIdx: 99999 });
          return;
        }
        const frac = (el - sIdx * perStroke) / perStroke;
        const parsed = parsePathString(target[sIdx]);
        const ptIdx = Math.max(0, Math.min(parsed.points.length - 1, Math.floor(frac * parsed.points.length)));
        drawRecorded(geom, { list: target.slice(0, sIdx + 1), ptIdx });
        previewRaf = requestAnimationFrame(tick);
      };
      previewRaf = requestAnimationFrame(tick);
    });
    backdrop.querySelector('#studioSaveNextBtn')?.addEventListener('click', () => {
      if (!recordedStrokes.length) {
        showToast?.('Draw at least 1 stroke first!');
        return;
      }
      setCustomStrokes(langCode, tabKey, active.ch, recordedStrokes);
      showToast?.(`Saved ${active.ch} (${recordedStrokes.length} stroke${recordedStrokes.length === 1 ? '' : 's'})! Live in Learn & Write.`);
      if (onChanged) onChanged();
      if (charIdx < chars.length - 1) charIdx++;
      loadCharDraft();
      render();
    });
    backdrop.querySelector('#studioPracticeBtn')?.addEventListener('click', () => {
      stopPreview();
      if (recordedStrokes.length > 0) {
        const existing = getCustomStrokes(langCode, tabKey, active.ch);
        if (!existing || JSON.stringify(existing) !== JSON.stringify(recordedStrokes)) {
          setCustomStrokes(langCode, tabKey, active.ch, recordedStrokes);
          showToast?.(`Saved ${active.ch}! Opening for your child.`);
        }
      }
      if (onPracticeChar) {
        onPracticeChar({ lang: langCode, tab: tabKey, ch: active.ch });
      } else {
        if (onClose) onClose();
        else backdrop.classList.add('hidden');
        if (onChanged) onChanged();
      }
    });
    backdrop.querySelector('#studioPrevBtn')?.addEventListener('click', () => {
      charIdx = (charIdx - 1 + chars.length) % chars.length;
      loadCharDraft();
      render();
    });
    backdrop.querySelector('#studioNextBtn')?.addEventListener('click', () => {
      charIdx = (charIdx + 1) % chars.length;
      loadCharDraft();
      render();
    });
    backdrop.querySelector('#studioClearLangBtn')?.addEventListener('click', () => {
      clearAllCustomStrokes(langCode);
      recordedStrokes = [];
      showToast?.(`Cleared custom strokes for ${langCfg.englishName}.`);
      if (onChanged) onChanged();
      render();
    });

    const jsonBox = backdrop.querySelector('#studioJsonBox');
    if (exportOpen && jsonBox) {
      jsonBox.value = exportCustomStrokesJson();
    }
    backdrop.querySelector('#studioToggleExportBtn')?.addEventListener('click', (e) => {
      exportOpen = !exportOpen;
      e.currentTarget.setAttribute('aria-expanded', String(exportOpen));
      const panel = backdrop.querySelector('#studioIoPanel');
      panel?.classList.toggle('hidden', !exportOpen);
      if (exportOpen && jsonBox) jsonBox.value = exportCustomStrokesJson();
    });
    backdrop.querySelector('#studioCopyJsonBtn')?.addEventListener('click', async () => {
      const data = exportCustomStrokesJson();
      if (jsonBox) jsonBox.value = data;
      try {
        await navigator.clipboard.writeText(data);
        showToast?.('Copied custom strokes JSON!');
      } catch (_err) {
        jsonBox?.select();
        showToast?.('JSON ready — select & copy.');
      }
    });
    backdrop.querySelector('#studioDownloadJsonBtn')?.addEventListener('click', () => {
      const data = exportCustomStrokesJson();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bharat-kids-custom-strokes-${langCode}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast?.('Downloaded JSON file!');
    });
    backdrop.querySelector('#studioImportJsonBtn')?.addEventListener('click', () => {
      const res = importCustomStrokesJson(jsonBox?.value || '');
      if (res.error) showToast?.(res.error);
      else {
        showToast?.(`Imported ${res.added} custom letter(s)!`);
        if (onChanged) onChanged();
        loadCharDraft();
        render();
      }
    });
  }

  loadCharDraft();
  render();
}
