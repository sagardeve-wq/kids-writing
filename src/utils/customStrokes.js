// Local custom handwriting stroke store + RDP/Catmull-Rom SVG Bezier fitter
// Safe in headless Node (returns empty / no-op when localStorage is unavailable).

const STORAGE_KEY = 'bkn_custom_strokes_v1';

let memoryCache = null;

function isValidStrokeArray(arr) {
  return (
    Array.isArray(arr) &&
    arr.length > 0 &&
    arr.length <= 24 &&
    arr.every((d) => typeof d === 'string' && /^(M|DOT)\s/.test(d.trim()))
  );
}

export function makeCustomStrokeKey(lang, tab, ch) {
  const isNum = tab === '123' || tab === 'num' || tab === 'digits' || /^n\d+_\d+$/.test(tab || '');
  if (isNum) return `${lang}:digit:${ch}`;
  if (tab === 'ABC' || tab === 'abc') return `${lang}:${tab}:${ch}`;
  return `${lang}:letter:${ch}`;
}

export function loadCustomStrokesMap() {
  if (memoryCache) return memoryCache;
  try {
    if (typeof localStorage === 'undefined') {
      memoryCache = {};
      return memoryCache;
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryCache = {};
      return memoryCache;
    }
    const parsed = JSON.parse(raw);
    memoryCache = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (_err) {
    memoryCache = {};
  }
  return memoryCache;
}

function persistMap(map) {
  memoryCache = map;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    }
  } catch (_err) {}
}

export function getCustomStrokes(lang, tab, ch) {
  const map = loadCustomStrokesMap();
  const key = makeCustomStrokeKey(lang, tab, ch);
  const entry = map[key];
  return isValidStrokeArray(entry) ? entry : null;
}

export function setCustomStrokes(lang, tab, ch, strokes) {
  if (!isValidStrokeArray(strokes)) return false;
  const map = { ...loadCustomStrokesMap() };
  map[makeCustomStrokeKey(lang, tab, ch)] = strokes.map((s) => s.trim());
  persistMap(map);
  return true;
}

export function deleteCustomStrokes(lang, tab, ch) {
  const map = { ...loadCustomStrokesMap() };
  const key = makeCustomStrokeKey(lang, tab, ch);
  if (!(key in map)) return false;
  delete map[key];
  persistMap(map);
  return true;
}

export function clearAllCustomStrokes(langFilter = '') {
  if (!langFilter) {
    persistMap({});
    return;
  }
  const prefix = `${langFilter}:`;
  const next = {};
  for (const [k, v] of Object.entries(loadCustomStrokesMap())) {
    if (!k.startsWith(prefix)) next[k] = v;
  }
  persistMap(next);
}

export function countCustomStrokes(langFilter = '') {
  const map = loadCustomStrokesMap();
  if (!langFilter) return Object.keys(map).length;
  const prefix = `${langFilter}:`;
  return Object.keys(map).filter((k) => k.startsWith(prefix)).length;
}

export function exportCustomStrokesJson(langFilter = '') {
  const map = loadCustomStrokesMap();
  const out = {};
  const prefix = langFilter ? `${langFilter}:` : '';
  for (const k of Object.keys(map).sort()) {
    if (!prefix || k.startsWith(prefix)) out[k] = map[k];
  }
  return JSON.stringify(out, null, 2);
}

export function importCustomStrokesJson(jsonStr) {
  let parsed;
  try {
    parsed = JSON.parse(String(jsonStr || '').trim());
  } catch (_err) {
    return { added: 0, error: 'Invalid JSON format.' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { added: 0, error: 'Expected a JSON object mapping keys to stroke arrays.' };
  }
  const next = { ...loadCustomStrokesMap() };
  let added = 0;
  for (const [k, v] of Object.entries(parsed)) {
    if (/^[a-z]{2}:(ABC|abc|letter|digit):.+/.test(k) && isValidStrokeArray(v)) {
      next[k] = v.map((s) => s.trim());
      added++;
    }
  }
  persistMap(next);
  return { added, error: added === 0 ? 'No valid stroke entries found.' : null };
}

// Inverse coordinate mappers (exact inverses of geometry.js)
export function inverseMapFromLayout(px, py, lay) {
  if (lay.kind === '4line-small') {
    let y;
    if (py <= lay.mid1Y) y = 10 + ((py - lay.topY) / lay.ascH) * 27;
    else if (py <= lay.mid2Y) y = 37 + ((py - lay.mid1Y) / lay.xhH) * 27;
    else y = 64 + ((py - lay.mid2Y) / lay.descH) * 27;
    return {
      x: 50 + (px - lay.cx) / lay.unit,
      y
    };
  }
  return {
    x: ((px - lay.ox) / lay.s) * 100,
    y: ((py - lay.oy) / lay.s) * 100
  };
}

export function inverseMapFromDigitBox(px, py, box) {
  const scale = Math.min((box.w * 0.84) / 56, (box.h * 0.84) / 68);
  return {
    x: 50 + (px - (box.x + box.w / 2)) / scale,
    y: 50 + (py - (box.y + box.h / 2)) / scale
  };
}

// Ramer-Douglas-Peucker simplification for crisp natural handwriting paths
function perpDist(pt, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 0.0001) return Math.hypot(pt.x - a.x, pt.y - a.y);
  const t = Math.max(0, Math.min(1, ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / lenSq));
  return Math.hypot(pt.x - (a.x + t * dx), pt.y - (a.y + t * dy));
}

export function simplifyRDP(points, epsilon = 1.6) {
  if (!points || points.length <= 2) return points ? points.slice() : [];
  let maxDist = 0;
  let idx = 0;
  const end = points.length - 1;
  for (let i = 1; i < end; i++) {
    const d = perpDist(points[i], points[0], points[end]);
    if (d > maxDist) {
      maxDist = d;
      idx = i;
    }
  }
  if (maxDist > epsilon) {
    const left = simplifyRDP(points.slice(0, idx + 1), epsilon);
    const right = simplifyRDP(points.slice(idx), epsilon);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[end]];
}

const fmt = (n) => Math.round(Math.max(2, Math.min(98, n)) * 10) / 10;

// Convert raw recorded 0..100 polyline into smooth Catmull-Rom Cubic Bezier SVG string
export function pointsToSmoothSvgPath(rawPoints, epsilon = 1.7) {
  if (!rawPoints || rawPoints.length === 0) return '';
  let pathLen = 0;
  for (let i = 1; i < rawPoints.length; i++) {
    pathLen += Math.hypot(rawPoints[i].x - rawPoints[i - 1].x, rawPoints[i].y - rawPoints[i - 1].y);
  }
  if (pathLen < 3.5) {
    const last = rawPoints[rawPoints.length - 1];
    return `DOT ${fmt(last.x)} ${fmt(last.y)}`;
  }

  const pts = simplifyRDP(rawPoints, epsilon);
  if (pts.length === 1) return `DOT ${fmt(pts[0].x)} ${fmt(pts[0].y)}`;
  if (pts.length === 2) {
    return `M ${fmt(pts[0].x)} ${fmt(pts[0].y)} L ${fmt(pts[1].x)} ${fmt(pts[1].y)}`;
  }

  const parts = [`M ${fmt(pts[0].x)} ${fmt(pts[0].y)}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    parts.push(`C ${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(p2.x)} ${fmt(p2.y)}`);
  }
  return parts.join(' ');
}
