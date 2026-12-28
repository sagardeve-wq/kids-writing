// Strict Sequential Tracing Engine (decoupled from DOM so automated tests verify exact production rules!)
import {
  parsePathString,
  polylineLength,
  resamplePolyline,
  getMathsBoxes,
  getNotebookLayout,
  mapPointToLayout,
  mapDigitPoint
} from './geometry.js';

export function getTraceRadii(canvasW, canvasH) {
  // Tight enough that one tap NEVER covers an entire letter or jumps strokes
  const hitRadius = Math.max(20, Math.min(32, Math.min(canvasW, canvasH) * 0.068));
  const startRadius = Math.max(28, hitRadius * 1.42);
  return { hitRadius, startRadius };
}

export function getNextUnhitIndex(st) {
  for (let i = 0; i < st.hitFlags.length; i++) {
    if (!st.hitFlags[i]) return i;
  }
  return Math.max(0, st.dots.length - 1);
}

export function buildPixelStrokesForItem({
  item,
  lang,
  tab,
  rulingType,
  canvasW,
  canvasH,
  color = '#ef4444',
  getCharStrokes
}) {
  if (!item) return [];
  const isNum = tab === '123' || tab === 'num' || /^n\d+_\d+$/.test(tab);
  const built = [];
  const spacing = Math.max(10, Math.min(canvasW, canvasH) * 0.032);

  if (isNum) {
    const chars = Array.from(String(item.char));
    const boxes = getMathsBoxes(chars.length, canvasW, canvasH);
    chars.forEach((ch, idx) => {
      const box = boxes[idx];
      const rawList = getCharStrokes(ch, lang, tab, item);
      rawList.forEach((d) => {
        const parsed = parsePathString(d);
        if (!parsed.points.length) return;
        const pxPts = parsed.points.map((p) => mapDigitPoint(p, box));
        const dots = parsed.isDot ? pxPts : resamplePolyline(pxPts, spacing, 6);
        built.push({
          isDot: parsed.isDot,
          points: pxPts,
          dots,
          totalLen: parsed.isDot ? 0 : polylineLength(pxPts),
          dragDist: 0,
          hitFlags: new Array(dots.length).fill(false),
          completed: false,
          color
        });
      });
    });
  } else {
    const lay = getNotebookLayout(lang, tab, canvasW, canvasH, rulingType);
    const rawList = getCharStrokes(item.char, lang, tab, item);
    rawList.forEach((d) => {
      const parsed = parsePathString(d);
      if (!parsed.points.length) return;
      const pxPts = parsed.points.map((p) => mapPointToLayout(p, lay));
      const dots = parsed.isDot ? pxPts : resamplePolyline(pxPts, spacing, 6);
      built.push({
        isDot: parsed.isDot,
        points: pxPts,
        dots,
        totalLen: parsed.isDot ? 0 : polylineLength(pxPts),
        dragDist: 0,
        hitFlags: new Array(dots.length).fill(false),
        completed: false,
        color
      });
    });
  }

  return built;
}

export class TraceSession {
  constructor(strokes, canvasW, canvasH, color = '#ef4444') {
    this.strokes = strokes || [];
    this.canvasW = canvasW;
    this.canvasH = canvasH;
    this.color = color;
    this.activeStrokeIdx = 0;
    this.isLetterComplete = false;
    this.isDrawing = false;
    this.strokeArmed = false;
    this.lastPointerPt = null;
    this.activePointerId = null;
  }

  finishActiveStroke(st) {
    for (let k = 0; k < st.hitFlags.length; k++) st.hitFlags[k] = true;
    st.completed = true;
    st.color = this.color;

    // CRITICAL: require lifting finger before starting the next stroke!
    this.isDrawing = false;
    this.strokeArmed = false;
    this.lastPointerPt = null;
    this.activePointerId = null;

    this.activeStrokeIdx++;
    if (this.activeStrokeIdx >= this.strokes.length) {
      this.isLetterComplete = true;
      return { event: 'letter_complete' };
    }
    return { event: 'stroke_complete', nextStrokeIdx: this.activeStrokeIdx };
  }

  pointerDown(pt, pointerId = 1) {
    if (this.isLetterComplete || !this.strokes[this.activeStrokeIdx]) {
      return { event: 'ignored' };
    }
    const st = this.strokes[this.activeStrokeIdx];
    const radii = getTraceRadii(this.canvasW, this.canvasH);

    if (st.isDot) {
      const dDot = Math.hypot(pt.x - st.dots[0].x, pt.y - st.dots[0].y);
      if (dDot <= radii.startRadius * 1.25) {
        return this.finishActiveStroke(st);
      }
      return { event: 'wrong_start', strokeIdx: this.activeStrokeIdx };
    }

    const nextIdx = getNextUnhitIndex(st);
    const anchorPt = st.dots[nextIdx] || st.dots[0];
    const distAnchor = Math.hypot(pt.x - anchorPt.x, pt.y - anchorPt.y);
    const distStart = Math.hypot(pt.x - st.dots[0].x, pt.y - st.dots[0].y);

    if (distAnchor <= radii.startRadius || (nextIdx <= 1 && distStart <= radii.startRadius)) {
      this.isDrawing = true;
      this.strokeArmed = true;
      this.activePointerId = pointerId;
      this.lastPointerPt = pt;
      let hit = false;
      if (!st.hitFlags[nextIdx] && distAnchor <= radii.startRadius) {
        st.hitFlags[nextIdx] = true;
        hit = true;
      }
      return { event: 'armed', hit };
    }

    return { event: 'wrong_start', strokeIdx: this.activeStrokeIdx };
  }

  pointerMove(pt, pointerId = 1) {
    if (
      !this.isDrawing ||
      !this.strokeArmed ||
      this.isLetterComplete ||
      (this.activePointerId !== null && pointerId !== this.activePointerId) ||
      !this.strokes[this.activeStrokeIdx]
    ) {
      return { event: 'ignored' };
    }
    const st = this.strokes[this.activeStrokeIdx];
    if (st.isDot) return { event: 'ignored' };

    if (this.lastPointerPt) {
      st.dragDist += Math.hypot(pt.x - this.lastPointerPt.x, pt.y - this.lastPointerPt.y);
    }
    this.lastPointerPt = pt;

    const radii = getTraceRadii(this.canvasW, this.canvasH);
    let highestHit = -1;
    for (let i = 0; i < st.hitFlags.length; i++) {
      if (st.hitFlags[i]) highestHit = i;
    }

    // Strictly sequential forward lookahead: only 1–3 dots ahead
    const startLook = highestHit + 1;
    const maxLook = Math.min(st.dots.length - 1, highestHit + 3);
    let newlyHit = false;

    for (let i = startLook; i <= maxLook; i++) {
      const d = Math.hypot(pt.x - st.dots[i].x, pt.y - st.dots[i].y);
      if (d <= radii.hitRadius) {
        for (let j = startLook; j <= i; j++) {
          st.hitFlags[j] = true;
        }
        highestHit = i;
        newlyHit = true;
        break;
      }
    }

    if (!newlyHit) return { event: 'none' };

    let hitCount = 0;
    for (let i = 0; i < st.hitFlags.length; i++) {
      if (st.hitFlags[i]) hitCount++;
    }
    const ratio = st.dots.length ? (hitCount / st.dots.length) : 1;
    const endReached = st.hitFlags[st.dots.length - 1] || (st.dots.length >= 4 && st.hitFlags[st.dots.length - 2]);
    const minDragNeeded = Math.max(12, st.totalLen * 0.35);

    if (ratio >= 0.88 && endReached && st.dragDist >= minDragNeeded) {
      return this.finishActiveStroke(st);
    }

    return { event: 'progress', hitCount, totalDots: st.dots.length, ratio };
  }

  pointerUp(pointerId = 1) {
    if (this.activePointerId !== null && pointerId !== this.activePointerId) return;
    this.isDrawing = false;
    this.strokeArmed = false;
    this.lastPointerPt = null;
    this.activePointerId = null;
  }
}
