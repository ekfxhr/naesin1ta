/* 원리 갤러리 공통 도구 — 그림 그리기(svg·plot)와 갤러리 등록(GAL)
   갤러리 파일(gal_*.js, pyth.js)은 각자 문제·그림과 '어느 단원 추천 학습에 끼워 넣을지'를 함께 적어 둬요.
   본체(index.html)는 root.GAL 목록만 읽어서 진도표의 '원리 갤러리' 과정과 추천 학습 끼워 넣기를 만들어요. */
(function (root) {
  'use strict';
  const KIT = root.KIT; if (!KIT) return;
  const W = 360;
  const svg = (h, body, label) => '<figure class="fg"><svg viewBox="0 0 ' + W + ' ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg><figcaption>' + label + '</figcaption></figure>';
  const tx = (x, y, s, a = 'middle', c = 'fgt') => '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" class="' + c + '">' + s + '</text>';
  const rc = (x, y, w, h, c) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + c + '"/>';
  const ln = (a, b, c = 'fgl') => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + c + '"/>';
  const F = root.FIG = root.FIG || {};

  const plot = (fs, o) => { const h = o.eq ? Math.round(32 + 320 * (o.y[1] - o.y[0]) / (o.x[1] - o.x[0])) : o.h || 260, X0 = o.x[0], X1 = o.x[1], Y0 = o.y[0], Y1 = o.y[1], pl = 20, pr = 20, pt = 14, pb = 18;
    const sx = v => pl + (v - X0) / (X1 - X0) * (W - pl - pr), sy = v => pt + (Y1 - v) / (Y1 - Y0) * (h - pt - pb);
    const id = 'gc' + Math.random().toString(36).slice(2, 8);
    let s = '<defs><clipPath id="' + id + '"><rect x="' + pl + '" y="' + pt + '" width="' + (W - pl - pr) + '" height="' + (h - pt - pb) + '"/></clipPath></defs>';
    for (let v = Math.ceil(X0); v <= X1; v++) if (v) s += ln([sx(v), sy(0) - 3], [sx(v), sy(0) + 3], 'fga') + (v % (o.xs || 1) ? '' : tx(sx(v), sy(0) + 15, v, 'middle', 'fgt sm'));
    for (let v = Math.ceil(Y0); v <= Y1; v++) if (v && !(v % (o.ys || 2))) s += ln([sx(0) - 3, sy(v)], [sx(0) + 3, sy(v)], 'fga') + tx(sx(0) - 6, sy(v) + 4, v, 'end', 'fgt sm');
    s += ln([pl, sy(0)], [W - pr, sy(0)], 'fga') + ln([sx(0), h - pb + 4], [sx(0), pt], 'fga') + tx(W - pr + 2, sy(0) - 6, 'x', 'end', 'fgt sm') + tx(sx(0) + 8, pt + 10, 'y', 'start', 'fgt sm');
    if (o.shade) { const [a, b] = o.shade, f = fs[0][0]; let d = 'M' + sx(a) + ' ' + sy(0); for (let i = 0; i <= 40; i++) { const v = a + (b - a) * i / 40; d += ' L' + sx(v).toFixed(1) + ' ' + sy(f(v)).toFixed(1); } s += '<path d="' + d + ' Z" class="fgs"/>'; }
    fs.forEach(([f, c, lab, lx]) => { let d = ''; for (let i = 0; i <= 120; i++) { const v = X0 + (X1 - X0) * i / 120, w = f(v); d += (i ? ' L' : 'M') + sx(v).toFixed(1) + ' ' + sy(Math.max(Y0 - 5, Math.min(Y1 + 5, w))).toFixed(1); }
      s += '<path d="' + d + '" class="' + c + '" clip-path="url(#' + id + ')"/>';
    });
    let lx0 = pl; fs.forEach(([f, c, lab]) => { if (!lab) return; const w = 30 + [...lab].reduce((t, ch) => t + (ch.charCodeAt(0) > 0x3000 ? 13 : 7.2), 0);   // 범례: 그래프 아래 한 줄
      s += ln([lx0, h + 10], [lx0 + 18, h + 10], c) + tx(lx0 + 23, h + 14, lab, 'start', 'fgt sm'); lx0 += w; });
    if (o.ex) s += o.ex(sx, sy);
    (o.dots || []).forEach(([a, b, lab]) => { s += '<circle cx="' + sx(a) + '" cy="' + sy(b) + '" r="4.5" class="fgd"/>' + (lab ? tx(sx(a) + 8, sy(b) + 16, lab, 'start', 'fgt sm') : ''); });
    return svg(h + (fs.some(x => x[2]) ? 24 : 0), s, o.cap); };
  const A = 'fgl', B = 'fgl2', C = 'fgdash';
  const fg = k => '@@fig:' + k + '@@\n';
  const Q = (k, q, ch, why) => [(k ? fg(k) : '') + q, ch, why];
  const mk = (uid, title, line, nm, key, items) => KIT.unit(uid, title, { P: line }, Object.keys(items).map(k => ({ id: k, line: 'P', name: nm[k], key: key[k], tiers: items[k].map(x => [x]) })));

  const sg = (a, b, c = 'fgdash') => (sx, sy) => ln([sx(a[0]), sy(a[1])], [sx(b[0]), sy(b[1])], c);
  const rq = (p, u, v, s = 11) => '<path d="M' + (p[0] + u[0] * s) + ' ' + (p[1] + u[1] * s) + ' L' + (p[0] + (u[0] + v[0]) * s) + ' ' + (p[1] + (u[1] + v[1]) * s) + ' L' + (p[0] + v[0] * s) + ' ' + (p[1] + v[1] * s) + '" class="fgarr"/>';
  root.GAL = root.GAL || [];
  const reg = (id, name, ord, forUnits) => { if (!root.GAL.some(g => g.id === id)) root.GAL.push({ id, name, ord, for: forUnits }); };   // 진도표 순서(ord), 끼워 넣을 단원(for)
  root.GALKIT = { W, svg, tx, rc, ln, F, plot, A, B, C, fg, Q, mk, sg, rq, reg };
})(typeof window !== 'undefined' ? window : globalThis);
