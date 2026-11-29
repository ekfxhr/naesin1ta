/* 좌표평면·벤다이어그램·함수 그래프 그림 (문제와 개념 읽기에 공통 사용) */
(function (root) {
  'use strict';
  const S = 300, PAD = 16;
  const f1 = v => (Math.round(v * 10) / 10).toString();
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  let uid = 0;

  function plane(sp) {
    const xs = [0], ys = [0];
    (sp.pts || []).forEach(p => { xs.push(p[0]); ys.push(p[1]); });
    (sp.segs || []).forEach(s => { xs.push(s[0], s[2]); ys.push(s[1], s[3]); });
    (sp.circles || []).forEach(c => { xs.push(c[0] - c[2], c[0] + c[2]); ys.push(c[1] - c[2], c[1] + c[2]); });
    (sp.extra || []).forEach(p => { xs.push(p[0]); ys.push(p[1]); });
    let [x0, x1, y0, y1] = sp.range || [Math.min(...xs) - 1.5, Math.max(...xs) + 1.5, Math.min(...ys) - 1.5, Math.max(...ys) + 1.5];
    const span = Math.max(x1 - x0, y1 - y0, 6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    x0 = cx - span / 2; x1 = cx + span / 2; y0 = cy - span / 2; y1 = cy + span / 2;
    const k = (S - 2 * PAD) / span, X = x => PAD + (x - x0) * k, Y = y => S - PAD - (y - y0) * k;
    const step = span <= 14 ? 1 : span <= 28 ? 2 : 5;
    let g = '';
    for (let v = Math.ceil(x0 / step) * step; v <= x1; v += step) g += '<line x1="' + f1(X(v)) + '" x2="' + f1(X(v)) + '" y1="' + PAD + '" y2="' + (S - PAD) + '" class="gg"/>';
    for (let v = Math.ceil(y0 / step) * step; v <= y1; v += step) g += '<line y1="' + f1(Y(v)) + '" y2="' + f1(Y(v)) + '" x1="' + PAD + '" x2="' + (S - PAD) + '" class="gg"/>';
    g += '<line x1="' + PAD + '" x2="' + (S - PAD) + '" y1="' + f1(Y(0)) + '" y2="' + f1(Y(0)) + '" class="gx"/><line y1="' + PAD + '" y2="' + (S - PAD) + '" x1="' + f1(X(0)) + '" x2="' + f1(X(0)) + '" class="gx"/>';
    g += '<text x="' + (S - PAD + 2) + '" y="' + f1(Y(0) - 4) + '" class="gt" text-anchor="end">x</text><text x="' + f1(X(0) + 5) + '" y="' + (PAD + 10) + '" class="gt">y</text><text x="' + f1(X(0) - 4) + '" y="' + f1(Y(0) + 13) + '" class="gt" text-anchor="end">O</text>';
    if (sp.ticks !== false) for (let v = Math.ceil(x0 / step) * step; v <= x1; v += step) if (v && v % (span <= 10 ? step : step * 2) === 0) g += '<text x="' + f1(X(v)) + '" y="' + f1(Y(0) + 13) + '" class="gn" text-anchor="middle">' + v + '</text>';
    const clipLine = (a, b, c) => { // ax + by + c = 0 을 보이는 범위로 자르기
      const P = [];
      if (Math.abs(b) > 1e-9) [x0, x1].forEach(x => { const y = -(a * x + c) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) P.push([x, y]); });
      if (Math.abs(a) > 1e-9) [y0, y1].forEach(y => { const x = -(b * y + c) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) P.push([x, y]); });
      return P.length >= 2 ? [P[0], P[P.length - 1]] : null;
    };
    (sp.circles || []).forEach(c => { g += '<circle cx="' + f1(X(c[0])) + '" cy="' + f1(Y(c[1])) + '" r="' + f1(c[2] * k) + '" class="' + (c[3] || 'gc') + '"/>'; });
    (sp.lines || []).forEach(l => { const s = clipLine(l[0], l[1], l[2]); if (s) g += '<line x1="' + f1(X(s[0][0])) + '" y1="' + f1(Y(s[0][1])) + '" x2="' + f1(X(s[1][0])) + '" y2="' + f1(Y(s[1][1])) + '" class="' + (l[3] || 'gl') + '"/>'; });
    (sp.fns || []).forEach(fn => { let d = '', on = false; const a = Math.max(fn.from ?? x0, x0), b = Math.min(fn.to ?? x1, x1);
      let py = null; for (let i = 0; i <= 240; i++) { const x = a + (b - a) * i / 240, y = fn.f(x); if (!isFinite(y) || y < y0 - span || y > y1 + span || (py !== null && Math.abs(y - py) > span)) { on = false; py = isFinite(y) ? y : null; continue; } py = y; d += (on ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(Math.max(y0 - 1, Math.min(y1 + 1, y)))); on = true; }
      g += '<path d="' + d + '" class="' + (fn.cls || 'gl') + '"/>'; });
    (sp.asym || []).forEach(a => { g += 'x' in a ? '<line x1="' + f1(X(a.x)) + '" x2="' + f1(X(a.x)) + '" y1="' + PAD + '" y2="' + (S - PAD) + '" class="ga"/>' : '<line y1="' + f1(Y(a.y)) + '" y2="' + f1(Y(a.y)) + '" x1="' + PAD + '" x2="' + (S - PAD) + '" class="ga"/>'; });
    (sp.segs || []).forEach(s => { g += '<line x1="' + f1(X(s[0])) + '" y1="' + f1(Y(s[1])) + '" x2="' + f1(X(s[2])) + '" y2="' + f1(Y(s[3])) + '" class="' + (s[4] || 'gs') + '"/>'; });
    (sp.pts || []).forEach(p => { g += '<circle cx="' + f1(X(p[0])) + '" cy="' + f1(Y(p[1])) + '" r="4.5" class="' + (p[3] || 'gp') + '"/>' + (p[2] ? '<text x="' + f1(X(p[0]) + 7) + '" y="' + f1(Y(p[1]) - 7) + '" class="gt">' + esc(p[2]) + '</text>' : ''); });
    return '<figure class="fg gfig"><svg viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="' + esc(sp.label || '좌표평면') + '">' + g + '</svg>' + (sp.cap ? '<figcaption>' + esc(sp.cap) + '</figcaption>' : '') + '</figure>';
  }

  // 벤다이어그램: shade ⊆ ['A-B', 'AB', 'B-A', 'out'], nums: {'A-B': 3, ...}
  function venn(sp) {
    const id = 'v' + (++uid) + Math.random().toString(36).slice(2, 6), A = '<circle cx="120" cy="100" r="62"/>', B = '<circle cx="190" cy="100" r="62"/>';
    let d = '<defs><clipPath id="' + id + 'a">' + A + '</clipPath><clipPath id="' + id + 'b">' + B + '</clipPath>' +
      '<mask id="' + id + 'na"><rect width="310" height="200" fill="#fff"/><circle cx="120" cy="100" r="62" fill="#000"/></mask><mask id="' + id + 'nb"><rect width="310" height="200" fill="#fff"/><circle cx="190" cy="100" r="62" fill="#000"/></mask></defs>';
    const sh = sp.shade || [];
    if (sh.includes('out')) d += '<g mask="url(#' + id + 'na)"><rect x="10" y="10" width="290" height="180" class="vs" mask="url(#' + id + 'nb)"/></g>';
    if (sh.includes('A-B')) d += '<circle cx="120" cy="100" r="62" class="vs" mask="url(#' + id + 'nb)"/>';
    if (sh.includes('B-A')) d += '<circle cx="190" cy="100" r="62" class="vs" mask="url(#' + id + 'na)"/>';
    if (sh.includes('AB')) d += '<circle cx="190" cy="100" r="62" class="vs" clip-path="url(#' + id + 'a)"/>';
    d += '<rect x="10" y="10" width="290" height="180" class="vu"/><circle cx="120" cy="100" r="62" class="vc"/><circle cx="190" cy="100" r="62" class="vc"/>' +
      '<text x="22" y="30" class="gt">U</text><text x="80" y="48" class="gt">' + (sp.a || 'A') + '</text><text x="222" y="48" class="gt">' + (sp.b || 'B') + '</text>';
    const n = sp.nums || {}, at = { 'A-B': [95, 105], 'AB': [155, 105], 'B-A': [215, 105], 'out': [278, 180] };
    Object.keys(n).forEach(k => { d += '<text x="' + at[k][0] + '" y="' + at[k][1] + '" class="vn" text-anchor="middle">' + esc(n[k]) + '</text>'; });
    return '<figure class="fg gfig"><svg viewBox="0 0 310 200" role="img" aria-label="벤다이어그램">' + d + '</svg>' + (sp.cap ? '<figcaption>' + esc(sp.cap) + '</figcaption>' : '') + '</figure>';
  }

  root.GEO = { plane, venn };
  if (typeof module !== 'undefined') module.exports = root.GEO;
})(typeof window !== 'undefined' ? window : globalThis);
