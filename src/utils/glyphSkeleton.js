// Upgraded, simpler, natural-flow centerline extractor for Indic glyph-fallback letters (te, ta, pa, gu, ml, bn).
// Key human-handwriting upgrades over naive skeletonization:
// 1. Pre-smooth alpha threshold removes jagged pixel spurs
// 2. Merges nearby collinear chain endpoints into 1–4 smooth continuous strokes
// 3. Applies Chaikin corner-cutting curve smoothing (fluid hand motion)
// 4. Orders Bengali/Punjabi top headline bar (matra) and dots LAST, matching real writers!

const CACHE = new Map();
const SIZE = 96;

function zhangSuenThin(grid, w, h) {
  const img = new Uint8Array(grid);
  const toClear = [];
  let changed = true;
  let iter = 0;

  while (changed && iter < 40) {
    changed = false;
    iter++;
    for (let pass = 0; pass < 2; pass++) {
      toClear.length = 0;
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const idx = row + x;
          if (!img[idx]) continue;
          const p2 = img[idx - w];
          const p3 = img[idx - w + 1];
          const p4 = img[idx + 1];
          const p5 = img[idx + w + 1];
          const p6 = img[idx + w];
          const p7 = img[idx + w - 1];
          const p8 = img[idx - 1];
          const p9 = img[idx - w - 1];

          const B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (B < 2 || B > 6) continue;
          const A =
            (!p2 && p3 ? 1 : 0) +
            (!p3 && p4 ? 1 : 0) +
            (!p4 && p5 ? 1 : 0) +
            (!p5 && p6 ? 1 : 0) +
            (!p6 && p7 ? 1 : 0) +
            (!p7 && p8 ? 1 : 0) +
            (!p8 && p9 ? 1 : 0) +
            (!p9 && p2 ? 1 : 0);
          if (A !== 1) continue;
          if (pass === 0) {
            if (p2 * p4 * p6 !== 0) continue;
            if (p4 * p6 * p8 !== 0) continue;
          } else {
            if (p2 * p4 * p8 !== 0) continue;
            if (p2 * p6 * p8 !== 0) continue;
          }
          toClear.push(idx);
        }
      }
      if (toClear.length) {
        changed = true;
        for (let i = 0; i < toClear.length; i++) img[toClear[i]] = 0;
      }
    }
  }
  return img;
}

const NEIGHBORS = [
  [1, 0], [0, 1], [-1, 0], [0, -1],
  [1, 1], [-1, 1], [-1, -1], [1, -1]
];

function chaikinSmooth(pts, passes = 2) {
  let out = pts;
  for (let p = 0; p < passes; p++) {
    if (out.length < 3) break;
    const next = [out[0]];
    for (let i = 0; i < out.length - 1; i++) {
      const a = out[i];
      const b = out[i + 1];
      next.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 });
      next.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 });
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
}

function mergeContinuousChains(chains) {
  let list = chains.map((c) => c.slice());
  let mergedAny = true;
  while (mergedAny) {
    mergedAny = false;
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i];
        const b = list[j];
        const aEnd = a[a.length - 1];
        const bStart = b[0];
        const bEnd = b[b.length - 1];
        const aStart = a[0];

        if (Math.hypot(aEnd.x - bStart.x, aEnd.y - bStart.y) <= 9.5) {
          list[i] = a.concat(b);
          list.splice(j, 1);
          mergedAny = true;
          break;
        }
        if (Math.hypot(bEnd.x - aStart.x, bEnd.y - aStart.y) <= 9.5) {
          list[i] = b.concat(a);
          list.splice(j, 1);
          mergedAny = true;
          break;
        }
        if (Math.hypot(aEnd.x - bEnd.x, aEnd.y - bEnd.y) <= 8.5) {
          list[i] = a.concat(b.slice().reverse());
          list.splice(j, 1);
          mergedAny = true;
          break;
        }
      }
      if (mergedAny) break;
    }
  }
  return list;
}

function traceSkeletonPaths(skel, w, h, hasHeadlineBar = false) {
  const visited = new Uint8Array(w * h);
  const degree = (x, y) => {
    let d = 0;
    for (let k = 0; k < 8; k++) {
      const nx = x + NEIGHBORS[k][0];
      const ny = y + NEIGHBORS[k][1];
      if (nx >= 0 && nx < w && ny >= 0 && ny < h && skel[ny * w + nx]) d++;
    }
    return d;
  };

  const rawPts = [];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      if (skel[y * w + x]) rawPts.push({ x, y, deg: degree(x, y) });
    }
  }
  rawPts.sort((a, b) => (a.deg === 1 ? 0 : 1) - (b.deg === 1 ? 0 : 1) || a.x - b.x || a.y - b.y);

  const strokes = [];
  for (const seed of rawPts) {
    const startIdx = seed.y * w + seed.x;
    if (visited[startIdx]) continue;
    const chain = [{ x: seed.x, y: seed.y }];
    visited[startIdx] = 1;
    let cx = seed.x;
    let cy = seed.y;
    let prevDx = 0;
    let prevDy = 0;

    while (true) {
      let best = null;
      let bestScore = -999;
      for (let k = 0; k < 8; k++) {
        const dx = NEIGHBORS[k][0];
        const dy = NEIGHBORS[k][1];
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
        const nIdx = ny * w + nx;
        if (!skel[nIdx] || visited[nIdx]) continue;
        const align = prevDx * dx + prevDy * dy;
        const card = dx === 0 || dy === 0 ? 0.35 : 0;
        const score = align + card;
        if (score > bestScore) {
          bestScore = score;
          best = { x: nx, y: ny, dx, dy };
        }
      }
      if (!best) break;
      visited[best.y * w + best.x] = 1;
      chain.push({ x: best.x, y: best.y });
      prevDx = best.dx;
      prevDy = best.dy;
      cx = best.x;
      cy = best.y;
    }

    if (chain.length >= 7) {
      strokes.push(chain);
    }
  }

  // Merge nearby broken pieces into smooth continuous human strokes
  let merged = mergeContinuousChains(strokes);
  merged.sort((a, b) => b.length - a.length);
  merged = merged.slice(0, 4);

  if (merged.length === 0 && rawPts.length > 0) {
    merged.push(rawPts.slice(0, 12).map((p) => ({ x: p.x, y: p.y })));
  }

  // Natural ordering: body left-to-right FIRST, headline top bar & dots LAST!
  const classifyOrder = (chain) => {
    let minX = w, maxX = 0, minY = h, maxY = 0;
    for (const p of chain) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const bw = maxX - minX;
    const bh = maxY - minY;
    const isTinyDot = bw < 8 && bh < 8;
    const isTopBar = hasHeadlineBar && minY < h * 0.40 && bw > Math.max(20, bh * 2.1);
    // Ensure top bar flows left-to-right
    if (isTopBar && chain[0].x > chain[chain.length - 1].x) {
      chain.reverse();
    }
    return {
      bucket: isTopBar ? 2 : isTinyDot ? 3 : 1,
      minX,
      minY
    };
  };

  merged.sort((a, b) => {
    const ca = classifyOrder(a);
    const cb = classifyOrder(b);
    if (ca.bucket !== cb.bucket) return ca.bucket - cb.bucket;
    return ca.minX - cb.minX || ca.minY - cb.minY;
  });

  return merged;
}

function simplifyAndFormat(chain, bbox) {
  const { minX, minY, spanX, spanY, targetW, targetH, ox, oy } = bbox;
  const scale = Math.min(targetW / Math.max(1, spanX), targetH / Math.max(1, spanY));
  const cx = (minX + bbox.maxX) / 2;
  const cy = (minY + bbox.maxY) / 2;

  const mapPt = (p) => ({
    x: ox + (p.x - cx) * scale,
    y: oy + (p.y - cy) * scale
  });

  const smooth = chaikinSmooth(chain, 2);
  const step = Math.max(1, Math.floor(smooth.length / 26));
  const sampled = [];
  for (let i = 0; i < smooth.length; i += step) sampled.push(mapPt(smooth[i]));
  const last = mapPt(smooth[smooth.length - 1]);
  if (Math.hypot(last.x - sampled[sampled.length - 1].x, last.y - sampled[sampled.length - 1].y) > 1.2) {
    sampled.push(last);
  }
  if (sampled.length === 1) return `DOT ${sampled[0].x.toFixed(1)} ${sampled[0].y.toFixed(1)}`;
  return sampled
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

export function clearGlyphSkeletonCache() {
  CACHE.clear();
}

export function getDeterministicFallbackStrokes() {
  return ['M 32 30 C 32 22 68 22 68 38 C 68 54 32 54 32 72 L 70 72'];
}

export function extractGlyphCenterlineStrokes(char, fontFamily = 'sans-serif', isRtl = false) {
  const key = `${fontFamily}|${char}`;
  if (CACHE.has(key)) return CACHE.get(key);

  if (typeof document === 'undefined' || !document.createElement) {
    return getDeterministicFallbackStrokes();
  }

  try {
    const c = document.createElement('canvas');
    c.width = SIZE;
    c.height = SIZE;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (!g) return getDeterministicFallbackStrokes();

    g.clearRect(0, 0, SIZE, SIZE);
    g.fillStyle = '#000000';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `700 ${Math.round(SIZE * 0.64)}px ${fontFamily}`;
    g.direction = isRtl ? 'rtl' : 'ltr';
    g.fillText(char, SIZE / 2, SIZE / 2);

    const data = g.getImageData(0, 0, SIZE, SIZE).data;
    const grid = new Uint8Array(SIZE * SIZE);
    let minX = SIZE, maxX = 0, minY = SIZE, maxY = 0, inkCount = 0;

    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const alpha = data[(y * SIZE + x) * 4 + 3];
        if (alpha > 110) {
          grid[y * SIZE + x] = 1;
          inkCount++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (inkCount < 20) return getDeterministicFallbackStrokes();

    const hasHeadlineBar = /Bengali|Gurmukhi|Devanagari/i.test(fontFamily);
    const skel = zhangSuenThin(grid, SIZE, SIZE);
    const chains = traceSkeletonPaths(skel, SIZE, SIZE, hasHeadlineBar);

    const bbox = {
      minX, maxX, minY, maxY,
      spanX: maxX - minX,
      spanY: maxY - minY,
      targetW: 62,
      targetH: 52,
      ox: 53,
      oy: 52
    };

    const result = chains.map((ch) => simplifyAndFormat(ch, bbox)).filter(Boolean);
    const finalStrokes = result.length ? result : getDeterministicFallbackStrokes();
    CACHE.set(key, finalStrokes);
    return finalStrokes;
  } catch (_err) {
    return getDeterministicFallbackStrokes();
  }
}
