import { APP_CONFIG } from '../config.js';
import { parsePathString, getMathsBoxes, getNotebookLayout, mapPointToLayout, mapDigitPoint } from '../utils/geometry.js';
import { extractGlyphCenterlineStrokes } from '../utils/glyphSkeleton.js';
import { trackEvent } from '../utils/analytics.js';
import { getCustomStrokes } from '../utils/customStrokes.js';

export function getRawStrokesForChar(ch, langCfg, tab, item) {
  const custom = getCustomStrokes(langCfg.code, tab, ch);
  if (custom && custom.length > 0) return custom;
  if (tab === 'ABC') return langCfg.strokeMaps?.ABC?.[ch] || [];
  if (tab === 'abc') return langCfg.strokeMaps?.abc?.[ch] || [];
  const isNum = tab === '123' || tab === 'num' || /^n\d+_\d+$/.test(tab);
  if (isNum) {
    return langCfg.strokeMaps?.digits?.[ch] || [];
  }
  if (langCfg.strokeMaps?.letters?.[ch]) {
    return langCfg.strokeMaps.letters[ch];
  }
  if (item && item.strokes && item.strokes.length > 0 && item.char === ch) {
    return item.strokes;
  }
  // Deterministic single-line Canvas centerline extraction for glyph-fallback regional letters
  return extractGlyphCenterlineStrokes(ch, langCfg.fontFamily, langCfg.dir === 'rtl');
}

export function buildCellSvg(item, langCfg, tab, isRef) {
  const ch = item.char;
  const isNum = tab === '123' || tab === 'num' || /^n\d+_\d+$/.test(tab);
  let rulings = '';
  let lay = null;

  if (isNum) {
    const numBoxes = getMathsBoxes(Array.from(String(ch)).length, 100, 100);
    rulings = numBoxes
      .map(
        (b) =>
          `<rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.w.toFixed(1)}" height="${b.h.toFixed(1)}" rx="6" fill="none" stroke="#93c5fd" stroke-width="1.5"/>`
      )
      .join('');
  } else {
    lay = getNotebookLayout(langCfg.code, tab, 100, 100, langCfg.rulingType);
    if (langCfg.code === 'en') {
      rulings = lay.lines
        .map(
          (ln) =>
            `<line x1="0" y1="${ln.y.toFixed(1)}" x2="100" y2="${ln.y.toFixed(1)}" stroke="${ln.color}" stroke-width="1.15"/>`
        )
        .join('');
    } else if (lay.kind === 'urdu-rtl') {
      rulings =
        `<line x1="0" y1="${lay.midY.toFixed(1)}" x2="100" y2="${lay.midY.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>` +
        `<line x1="0" y1="${lay.baseY.toFixed(1)}" x2="100" y2="${lay.baseY.toFixed(1)}" stroke="#60a5fa" stroke-width="1.4"/>`;
    } else {
      rulings =
        `<line x1="0" y1="${lay.topY.toFixed(1)}" x2="100" y2="${lay.topY.toFixed(1)}" stroke="#93c5fd" stroke-width="1.2"/>` +
        `<line x1="0" y1="${lay.botY.toFixed(1)}" x2="100" y2="${lay.botY.toFixed(1)}" stroke="#93c5fd" stroke-width="1.2"/>` +
        `<line x1="0" y1="${lay.matraY.toFixed(1)}" x2="100" y2="${lay.matraY.toFixed(1)}" stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="3 3"/>`;
    }
  }

  let strokesSvg = '';
  const strokeColor = isRef ? '#1e293b' : '#64748b';
  const dashAttr = isRef ? '' : ' stroke-dasharray="1.6 5.4"';

  if (isNum) {
    const chars = Array.from(String(ch));
    const boxes = getMathsBoxes(chars.length, 100, 100);
    chars.forEach((dg, di) => {
      const box = boxes[di];
      const rawList = getRawStrokesForChar(dg, langCfg, tab, item);
      rawList.forEach((d) => {
        const parsed = parsePathString(d);
        if (!parsed.points.length) return;
        const pts = parsed.points.map((p) => mapDigitPoint(p, box));
        if (parsed.isDot) {
          strokesSvg += `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(1)}" r="2.8" fill="${strokeColor}"/>`;
        } else {
          const pathD = pts
            .map((p, pi) => `${pi === 0 ? 'M ' : 'L '}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
            .join(' ');
          strokesSvg += `<path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="${isRef ? '4.0' : '3.4'}" stroke-linecap="round" stroke-linejoin="round"${dashAttr}/>`;
        }
      });
    });
  } else {
    const rawList = getRawStrokesForChar(ch, langCfg, tab, item);
    rawList.forEach((d) => {
      const parsed = parsePathString(d);
      if (!parsed.points.length) return;
      const pts = parsed.points.map((p) => mapPointToLayout(p, lay));
      if (parsed.isDot) {
        strokesSvg += `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(1)}" r="3.0" fill="${strokeColor}"/>`;
      } else {
        const pathD = pts
          .map((p, pi) => `${pi === 0 ? 'M ' : 'L '}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(' ');
        strokesSvg += `<path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="${isRef ? '4.2' : '3.6'}" stroke-linecap="round" stroke-linejoin="round"${dashAttr}/>`;
      }
    });
  }

  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${rulings}${strokesSvg}</svg>`;
}

export function generateAndPrintWorkbook({ langCfg, catKey, scope, isProUnlocked, childName, onAfterClose }) {
  const container = document.getElementById('printWorkbookContainer');
  if (!container || !langCfg) return;

  const allItems = langCfg.items[catKey] || [];
  const itemsToPrint =
    scope === 'full' && isProUnlocked ? allItems : allItems.slice(0, APP_CONFIG.FREE_LIMIT);

  const tabObj = langCfg.tabs.find((t) => t.key === catKey);
  const catTitle = `${langCfg.name} (${langCfg.englishName}) — ${tabObj ? tabObj.label : catKey}`;
  const todayStr = new Date().toLocaleDateString();

  const rowsPerPage = 5;
  let html = '';
  for (let p = 0; p < itemsToPrint.length; p += rowsPerPage) {
    const slice = itemsToPrint.slice(p, p + rowsPerPage);
    const pageNum = Math.floor(p / rowsPerPage) + 1;
    const totalPages = Math.ceil(itemsToPrint.length / rowsPerPage);

    let rowsHtml = '';
    slice.forEach((it) => {
      let cellsHtml = '';
      for (let c = 0; c < 5; c++) {
        const isRef = c === 0;
        cellsHtml += `<div class="print-cell${isRef ? ' is-ref' : ''}">${buildCellSvg(it, langCfg, catKey, isRef)}</div>`;
      }
      const guideNote = it.guideType === 'glyph-fallback' ? 'Auto dotted guide' : 'Trace carefully ✏️';
      rowsHtml += `
        <div class="print-row" dir="${langCfg.dir}">
          <div class="print-row-head"><span>${it.icon || '✨'} ${it.title}</span><span>${guideNote}</span></div>
          <div class="print-cells">${cellsHtml}</div>
        </div>
      `;
    });

    html += `
      <section class="print-page">
        <div class="print-header">
          <div class="print-title-block">
            <h1>${APP_CONFIG.APP_NAME}</h1>
            <p>${catTitle} • Single-Line Dotted Practice Sheet</p>
          </div>
          <div class="print-meta">
            <div>Name: ${childName}</div>
            <div>Date: ${todayStr}</div>
          </div>
        </div>
        <div class="print-rows">${rowsHtml}</div>
        <div class="print-footer">
          <span>Made by Sagar Deve • ${APP_CONFIG.APP_NAME}</span>
          <span>Page ${pageNum} of ${totalPages}</span>
        </div>
      </section>
    `;
  }

  container.innerHTML = html;
  if (typeof onAfterClose === 'function') onAfterClose();
  trackEvent('pdf_print', { lang: langCfg.code, category: catKey, scope });
  setTimeout(() => {
    window.print();
  }, 140);
}
