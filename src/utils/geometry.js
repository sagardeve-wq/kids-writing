// Monoline SVG path parser & unified notebook geometry (ported cleanly from index_4.html)

export function parsePathString(d) {
  if (typeof d !== 'string') return { isDot: false, points: [] };
  if (d.indexOf('DOT') === 0) {
    const nums = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    if (nums.length < 2) return { isDot: true, points: [{ x: 50, y: 50 }] };
    return { isDot: true, points: [{ x: nums[0], y: nums[1] }] };
  }
  const tokens = d.match(/[MLQC]|-?\d+(\.\d+)?/g) || [];
  const pts = [];
  let i = 0;
  let cx = 0;
  let cy = 0;
  let cmd = 'M';
  while (i < tokens.length) {
    if (/^[MLQC]$/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === 'M') {
      cx = parseFloat(tokens[i++]);
      cy = parseFloat(tokens[i++]);
      if (!Number.isNaN(cx) && !Number.isNaN(cy)) pts.push({ x: cx, y: cy });
      cmd = 'L';
    } else if (cmd === 'L') {
      const x2 = parseFloat(tokens[i++]);
      const y2 = parseFloat(tokens[i++]);
      if (Number.isNaN(x2) || Number.isNaN(y2)) continue;
      for (let s = 1; s <= 16; s++) {
        const t = s / 16;
        pts.push({ x: cx + (x2 - cx) * t, y: cy + (y2 - cy) * t });
      }
      cx = x2;
      cy = y2;
    } else if (cmd === 'Q') {
      const qx = parseFloat(tokens[i++]);
      const qy = parseFloat(tokens[i++]);
      const x2 = parseFloat(tokens[i++]);
      const y2 = parseFloat(tokens[i++]);
      if ([qx, qy, x2, y2].some(Number.isNaN)) continue;
      for (let s = 1; s <= 22; s++) {
        const t = s / 22;
        const mt = 1 - t;
        pts.push({
          x: mt * mt * cx + 2 * mt * t * qx + t * t * x2,
          y: mt * mt * cy + 2 * mt * t * qy + t * t * y2
        });
      }
      cx = x2;
      cy = y2;
    } else if (cmd === 'C') {
      const c1x = parseFloat(tokens[i++]);
      const c1y = parseFloat(tokens[i++]);
      const c2x = parseFloat(tokens[i++]);
      const c2y = parseFloat(tokens[i++]);
      const x2 = parseFloat(tokens[i++]);
      const y2 = parseFloat(tokens[i++]);
      if ([c1x, c1y, c2x, c2y, x2, y2].some(Number.isNaN)) continue;
      for (let s = 1; s <= 26; s++) {
        const t = s / 26;
        const mt = 1 - t;
        pts.push({
          x: mt * mt * mt * cx + 3 * mt * mt * t * c1x + 3 * mt * t * t * c2x + t * t * t * x2,
          y: mt * mt * mt * cy + 3 * mt * mt * t * c1y + 3 * mt * t * t * c2y + t * t * t * y2
        });
      }
      cx = x2;
      cy = y2;
    } else {
      i++;
    }
  }
  return { isDot: false, points: pts };
}

export function polylineLength(pts) {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return len;
}

export function resamplePolyline(points, spacing, minDots = 6) {
  if (!points || points.length <= 1) return points ? points.slice() : [];
  const total = polylineLength(points);
  let effSpacing = spacing;
  const targetMin = minDots || 6;
  if (total > 0 && total / effSpacing < targetMin - 1) {
    effSpacing = Math.max(4, total / (targetMin - 1));
  }

  const out = [points[0]];
  let carry = 0;
  for (let i = 1; i < points.length; i++) {
    let p0 = points[i - 1];
    const p1 = points[i];
    let dx = p1.x - p0.x;
    let dy = p1.y - p0.y;
    let segLen = Math.hypot(dx, dy);
    if (segLen < 0.001) continue;
    while (carry + segLen >= effSpacing) {
      const t = (effSpacing - carry) / segLen;
      const nx = p0.x + dx * t;
      const ny = p0.y + dy * t;
      out.push({ x: nx, y: ny });
      p0 = { x: nx, y: ny };
      dx = p1.x - p0.x;
      dy = p1.y - p0.y;
      segLen = Math.hypot(dx, dy);
      carry = 0;
    }
    carry += segLen;
  }
  const last = points[points.length - 1];
  const prev = out[out.length - 1];
  if (Math.hypot(last.x - prev.x, last.y - prev.y) > effSpacing * 0.25) {
    out.push(last);
  }
  return out;
}

// Large-scale Maths square boxes (big single digit & tall side-by-side 2-digit boxes)
export function getMathsBoxes(numChars, w, h) {
  const padX = Math.max(10, w * 0.035);
  const padY = Math.max(12, h * 0.045);
  const availW = w - padX * 2;
  const availH = h - padY * 2;
  if (numChars <= 1) {
    const s = Math.min(availW * 0.94, availH * 0.96);
    return [{ x: (w - s) / 2, y: (h - s) / 2, w: s, h: s }];
  }
  const gap = Math.max(8, Math.min(14, w * 0.025));
  const bw = Math.min((availW - gap) / 2, availH * 0.88);
  const bh = Math.min(availH * 0.92, bw * 1.32);
  const totalW = bw * 2 + gap;
  const sx = (w - totalW) / 2;
  const sy = (h - bh) / 2;
  return [
    { x: sx, y: sy, w: bw, h: bh },
    { x: sx + bw + gap, y: sy, w: bw, h: bh }
  ];
}

// Unified authentic school notebook ruling layout across all 13 languages
export function getNotebookLayout(lang, tab, w, h, rulingType = 'headline') {
  if (tab === 'ABC') {
    // Capital letters sit inside y: 10..64; scale 4-line block to fill ~86% of canvas height
    const s = Math.min((w - 24) / 0.68, (h * 0.86) / 0.81);
    const totalH = 0.81 * s;
    const topY = (h - totalH) / 2;
    return {
      kind: '4line-cap',
      s,
      ox: (w - s) / 2,
      oy: topY - 0.10 * s,
      lines: [
        { y: topY, color: '#f87171', lw: 2.6 },
        { y: topY + 0.27 * s, color: '#60a5fa', lw: 2.2 },
        { y: topY + 0.54 * s, color: '#3b82f6', lw: 2.4 },
        { y: topY + 0.81 * s, color: '#f87171', lw: 2.2 }
      ]
    };
  }

  if (tab === 'abc') {
    // Nursery 4-line layout: roomy middle x-height band (27u) with 1:1 round aspect ratio
    // Ascender (10..37) -> 20u, x-height (37..64) -> 27u, descender (64..91) -> 20u => 67u total
    const unit = Math.min((w - 28) / 56.0, (h * 0.88) / 67.0);
    const ascH = 20 * unit;
    const xhH = 27 * unit;
    const descH = 20 * unit;
    const totalH = ascH + xhH + descH;
    const topY = (h - totalH) / 2;
    const mid1Y = topY + ascH;
    const mid2Y = mid1Y + xhH;
    const botY = mid2Y + descH;
    return {
      kind: '4line-small',
      unit,
      cx: w / 2,
      topY,
      mid1Y,
      mid2Y,
      botY,
      ascH,
      xhH,
      descH,
      lines: [
        { y: topY, color: '#f87171', lw: 2.4 },
        { y: mid1Y, color: '#60a5fa', lw: 2.2 },
        { y: mid2Y, color: '#3b82f6', lw: 2.4 },
        { y: botY, color: '#f87171', lw: 2.2 }
      ]
    };
  }

  if (lang === 'ur' || rulingType === 'urdu-rtl') {
    // Urdu RTL baseline + midline horizontal ruling
    const s = Math.min((w - 24) / 0.78, (h - 20) / 0.78);
    const ox = w / 2 - 0.50 * s;
    const oy = h / 2 - 0.50 * s;
    return {
      kind: 'urdu-rtl',
      s,
      ox,
      oy,
      topY: oy + 0.24 * s,
      midY: oy + 0.52 * s,
      baseY: oy + 0.72 * s,
      descY: oy + 0.88 * s
    };
  }

  // Indian scripts 2-line / headline school notebook
  const s = Math.min((w - 24) / 0.72, (h - 20) / 0.78);
  const ox = w / 2 - 0.53 * s;
  const oy = h / 2 - 0.48 * s;
  return {
    kind: rulingType === 'curved' ? '2line-indic' : '2line-dev',
    s,
    ox,
    oy,
    topY: oy + 0.28 * s,
    botY: oy + 0.76 * s,
    matraY: oy + 0.88 * s
  };
}

export function mapPointToLayout(p, lay) {
  if (lay.kind === '4line-small') {
    let py;
    if (p.y <= 37) {
      py = lay.topY + ((p.y - 10) / 27) * lay.ascH;
    } else if (p.y <= 64) {
      py = lay.mid1Y + ((p.y - 37) / 27) * lay.xhH;
    } else {
      py = lay.mid2Y + ((p.y - 64) / 27) * lay.descH;
    }
    return {
      x: lay.cx + (p.x - 50) * lay.unit,
      y: py
    };
  }
  return {
    x: lay.ox + (p.x / 100) * lay.s,
    y: lay.oy + (p.y / 100) * lay.s
  };
}

export function mapDigitPoint(p, box) {
  // Uniform zoom inside box so digit fills ~84% of box width/height without distortion
  const scale = Math.min((box.w * 0.84) / 56, (box.h * 0.84) / 68);
  return {
    x: box.x + box.w / 2 + (p.x - 50) * scale,
    y: box.y + box.h / 2 + (p.y - 50) * scale
  };
}
