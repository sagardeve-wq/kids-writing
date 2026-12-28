// Deterministic single-line centerline extraction (Zhang-Suen thinning) on an offscreen Canvas
// for regional Indic glyphs marked "guideType": "glyph-fallback".
// Produces crisp single-line dotted SVG path strings ("M x y L x y ...") in 0..100 coordinates.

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

function traceSkeletonPaths(skel, w, h) {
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
  // Prefer starting at endpoints (deg === 1), top-left first
  rawPts.sort((a, b) => (a.deg === 1 ? 0 : 1) - (b.deg === 1 ? 0 : 1) || a.y - b.y || a.x - b.x);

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
        // Prefer smooth direction continuation and cardinal steps
        const align = (prevDx * dx + prevDy * dy);
        const card = (dx === 0 || dy === 0) ? 0.4 : 0;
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

    if (chain.length >= 4) {
      strokes.push(chain);
    }
  }

  // Merge tiny trailing spurs into clean simplified polylines (limit to <= 7 strokes for toddler friendliness)
  strokes.sort((a, b) => b.length - a.length);
  const kept = strokes.slice(0, 7);

  // Also ensure dots (e.g. nukta/bindu) aren't lost if total strokes empty
  if (kept.length === 0 && rawPts.length > 0) {
    kept.push(rawPts.slice(0, 12).map((p) => ({ x: p.x, y: p.y })));
  }

  return kept;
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

  // Gentle smoothing
  const smoothed = chain.map((p, i) => {
    if (i === 0 || i === chain.length - 1) return p;
    return {
      x: (chain[i - 1].x + p.x * 2 + chain[i + 1].x) / 4,
      y: (chain[i - 1].y + p.y * 2 + chain[i + 1].y) / 4
    };
  });

  // Subsample to ~22 points max per stroke
  const step = Math.max(1, Math.floor(smoothed.length / 22));
  const sampled = [];
  for (let i = 0; i < smoothed.length; i += step) sampled.push(mapPt(smoothed[i]));
  const last = mapPt(smoothed[smoothed.length - 1]);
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

// Deterministic fallback SVG guide used only in headless Node tests (where Canvas API isn't mounted)
export function getDeterministicFallbackStrokes() {
  return [
    'M 32 30 C 32 22 68 22 68 38 C 68 54 32 54 32 72 L 70 72'
  ];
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
    g.font = `700 ${Math.round(SIZE * 0.62)}px ${fontFamily}`;
    g.direction = isRtl ? 'rtl' : 'ltr';
    g.fillText(char, SIZE / 2, SIZE / 2);

    const data = g.getImageData(0, 0, SIZE, SIZE).data;
    const grid = new Uint8Array(SIZE * SIZE);
    let minX = SIZE;
    let maxX = 0;
    let minY = SIZE;
    let maxY = 0;
    let inkCount = 0;

    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const alpha = data[(y * SIZE + x) * 4 + 3];
        if (alpha > 95) {
          grid[y * SIZE + x] = 1;
          inkCount++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (inkCount < 20) {
      return getDeterministicFallbackStrokes();
    }

    const skel = zhangSuenThin(grid, SIZE, SIZE);
    const chains = traceSkeletonPaths(skel, SIZE, SIZE);

    // Order top-to-bottom, and RTL right-to-left for Urdu or LTR left-to-right for Indic
    chains.sort((a, b) => {
      const topDiff = a[0].y - b[0].y;
      if (Math.abs(topDiff) > 12) return topDiff;
      return isRtl ? b[0].x - a[0].x : a[0].x - b[0].x;
    });

    const bbox = {
      minX,
      maxX,
      minY,
      maxY,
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
