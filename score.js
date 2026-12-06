/* 교양 지문용 그림·악보
   지문 속 @@img:이름@@ → 명화 사진(art/), @@score:이름@@ → 오선 악보, @@jg:이름@@ → 정간보 */
(function (root) {
  root.ART = {
    starry: ['art/starry.jpg', '빈센트 반 고흐, 「별이 빛나는 밤」, 1889'],
    scream: ['art/scream.jpg', '에드바르 뭉크, 「절규」, 1893'],
    lilies: ['art/lilies.jpg', '클로드 모네, 「수련」 연작 중 한 점, 1919'],
    matisse: ['art/matisse.jpg', '앙리 마티스, 「모자를 쓴 여인」, 1905'],
    kandinsky: ['art/kandinsky.jpg', '바실리 칸딘스키, 「구성 7」, 1913'],
    hokusai: ['art/hokusai.jpg', '가쓰시카 호쿠사이, 「가나가와 해변의 높은 파도」, 1831년 무렵'],
    turner: ['art/turner.jpg', '윌리엄 터너, 난파선을 그린 그림, 1810년 무렵'],
    seurat: ['art/seurat.jpg', '조르주 쇠라, 「그랑드자트 섬의 일요일 오후」, 1884–86 · 시카고 미술관'],
    caillebotte: ['art/caillebotte.jpg', '귀스타브 카유보트, 「파리의 거리, 비 오는 날」, 1877 · 시카고 미술관'],
    bedroom: ['art/bedroom.jpg', '빈센트 반 고흐, 「침실」, 1889 · 시카고 미술관'],
    vermeer: ['art/vermeer.jpg', '요하네스 페르메이르, 「물 주전자를 든 젊은 여인」, 1662년 무렵 · 메트로폴리탄 미술관'],
    rembrandt: ['art/rembrandt.jpg', '렘브란트, 「호메로스 흉상을 바라보는 아리스토텔레스」, 1653 · 메트로폴리탄 미술관'],
    bruegel: ['art/bruegel.jpg', '피터르 브뤼헐, 「추수하는 사람들」, 1565 · 메트로폴리탄 미술관'],
    inwang: ['art/inwang.jpg', '정선, 「인왕제색도」, 1751 · 국보 · 사진: 국가유산청(공공누리)'],
    ssireum: ['art/ssireum.jpg', '김홍도, 「씨름」, 『단원 풍속도첩』, 18세기 후반 · 사진: 국립중앙박물관(공공누리)'],
    seodang: ['art/seodang.jpg', '김홍도, 「서당」, 『단원 풍속도첩』, 18세기 후반 · 사진: 국립중앙박물관(공공누리)'],
    dano: ['art/dano.jpg', '신윤복, 「단오풍정」, 『혜원 전신첩』, 18세기 후반 · 간송미술관 · 사진: 국가유산청(공공누리)']
  };
  const G = { clef: '\u{1D11E}', sharp: '♯', flat: '♭', qr: '\u{1D13D}', hr: '\u{1D13C}', wr: '\u{1D13B}', er: '\u{1D13E}', rep: '\u{1D107}', repL: '\u{1D106}' };
  const L = 'CDEFGAB';
  // 악보: 'C4:q' 형식(음:길이). 길이 w h hd q qd e, 쉼표 r:q, 마디줄 | , 끝 || , 도돌이 :| , 기호 !p !f !mf !cresc !rit 는 다음 음 아래
  // 번호 #ㄱ 은 다음 음 위에 표시
  root.SCORE = {
    waltz: { time: [3, 4], n: 'G4:q E4:q E4:q | F4:q D4:q D4:q | C4:q D4:q E4:q | F4:q G4:q G4:q ||' },
    joy: { time: [4, 4], n: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:q C4:q D4:q E4:q | E4:qd D4:e D4:h ||' },
    joyq: { time: [4, 4], n: 'E4:q E4:q F4:q G4:q | G4:q F4:q E4:q D4:q | C4:q C4:q D4:q E4:q | #A E4:qd D4:e #B D4:h ||' },
    solfa: { time: [4, 4], n: 'C4:q #ㄱ E4:q G4:q #ㄴ E4:q | #ㄷ A4:q G4:q #ㄹ F4:q E4:q | D4:h #ㅁ C5:h ||' },
    beats: { time: [4, 4], n: 'C4:h E4:h | G4:q G4:q A4:h | #? G4:w ||' },
    beats2: { time: [3, 4], n: 'E4:q G4:q G4:q | C5:hd | #ㄱ A4:h #ㄴ G4:q | #ㄷ F4:e E4:e #ㄹ D4:q #ㅁ r:q ||' },
    dyn: { time: [4, 4], tempo: 'Allegro', n: '!p C4:q D4:q E4:q F4:q | !cresc G4:q A4:q B4:q C5:q | !f C5:h G4:h | !rit E4:q D4:q C4:h ||' },
    gmaj: { time: [4, 4], key: 1, n: 'G4:q A4:q B4:q C5:q | D5:q #ㄱ F5:q #ㄴ E5:h | D5:q C5:q B4:q A4:q | G4:w ||' },
    fmaj: { time: [3, 4], key: -1, n: 'F4:q A4:q C5:q | #ㄱ B4:hd | A4:q G4:q F4:q | F4:hd ||' },
    rep: { time: [4, 4], n: '|: C4:q E4:q G4:q E4:q | F4:q D4:q C4:h :| G4:q F4:q E4:q D4:q | C4:w ||' },
    swing: { time: [2, 4], tempo: 'Moderato', n: 'G4:e G4:e A4:q | G4:e E4:e C4:q | D4:q E4:e D4:e | C4:h ||' }
  };
  const S = 10, TOP = 40;   // 줄 간격, 첫 줄 위치
  const dn = p => { const m = /^([A-G])(\d)$/.exec(p); return L.indexOf(m[1]) + 7 * +m[2]; };
  const yOf = p => TOP + 4 * S - (dn(p) - dn('E4')) * S / 2;
  const LEN = { w: 4, h: 2, hd: 3, q: 1, qd: 1.5, e: .5 };
  function draw(sp) {   // 두 마디씩 한 줄로 나눠 그려요 (휴대폰에서도 크게 보이게)
    const tk = sp.n.trim().split(/\s+/), lines = [[]]; let bars = 0;
    tk.forEach((t, i) => { lines[lines.length - 1].push(t); if (t === '|' || t === ':|') { bars++; if (bars % 2 === 0 && i < tk.length - 1) { lines[lines.length - 1].pop(); lines[lines.length - 1].push(t === ':|' ? ':|' : '|'); lines.push([]); } } });
    const L2 = lines.map((ln, i) => line(sp, ln, i === 0)), MW = Math.max(...L2.map(o => o.W), 300);
    return '<span class="score">' + L2.map(o => '<svg viewBox="0 0 ' + MW + ' ' + o.H + '" role="img" aria-label="악보">' + o.b + '</svg>').join('') + '</span>';
  }
  function line(sp, tk, first) {
    let x = 52, out = [], marks = null, num = null;
    const key = sp.key || 0;
    // 조표
    const ks = key > 0 ? ['F5', 'C5', 'G5', 'D5'].slice(0, key) : ['B4', 'E5', 'A4', 'D5'].slice(0, -key);
    ks.forEach(p => { out.push('<text x="' + x + '" y="' + (yOf(p) + 5) + '" class="sg">' + (key > 0 ? G.sharp : G.flat) + '</text>'); x += 10; });
    x += 6; if (first) { out.push('<text x="' + x + '" y="' + (TOP + 2 * S - 2) + '" class="tn">' + sp.time[0] + '</text><text x="' + x + '" y="' + (TOP + 4 * S - 2) + '" class="tn">' + sp.time[1] + '</text>'); x += 28; } else x += 8;
    for (const t of tk) {
      if (t === '|' || t === '||' || t === ':|' || t === '|:') {
        if (t === '|:') { x += 10; out.push('<rect x="' + (x - 14) + '" y="' + TOP + '" width="3" height="' + 4 * S + '" class="bl"/><line x1="' + (x - 8) + '" x2="' + (x - 8) + '" y1="' + TOP + '" y2="' + (TOP + 4 * S) + '" class="ln"/><circle cx="' + (x - 3) + '" cy="' + (TOP + 1.5 * S) + '" r="2"/><circle cx="' + (x - 3) + '" cy="' + (TOP + 2.5 * S) + '" r="2"/>'); x += 6; continue; }
        if (t === ':|') out.push('<circle cx="' + (x - 6) + '" cy="' + (TOP + 1.5 * S) + '" r="2"/><circle cx="' + (x - 6) + '" cy="' + (TOP + 2.5 * S) + '" r="2"/>');
        out.push('<line x1="' + x + '" x2="' + x + '" y1="' + TOP + '" y2="' + (TOP + 4 * S) + '" class="ln"/>');
        if (t === '||' || t === ':|') out.push('<rect x="' + (x + 3) + '" y="' + TOP + '" width="4" height="' + 4 * S + '" class="bl"/>');
        x += t === '|' ? 18 : 12; continue;
      }
      if (t[0] === '!') { marks = t.slice(1); continue; }
      if (t[0] === '#') { num = t.slice(1); continue; }
      const [p, d] = t.split(':'), w = 26 + LEN[d] * 12;
      if (p === 'r') {
        const gl = d === 'q' ? G.qr : d === 'h' ? G.hr : d === 'w' ? G.wr : G.er;
        out.push('<text x="' + (x - 4) + '" y="' + (TOP + 3 * S + 2) + '" class="rs">' + gl + '</text>');
      } else {
        const y = yOf(p), k = dn(p), up = k < dn('B4'), open = d === 'w' || d[0] === 'h';
        for (let l = dn('C4'); l >= k && l <= dn('C4'); l -= 2) out.push('<line x1="' + (x - 10) + '" x2="' + (x + 10) + '" y1="' + yOf('C4') + '" y2="' + yOf('C4') + '" class="ln"/>');
        for (let l = dn('A5'); l <= k; l += 2) { const yy = TOP - S * ((l - dn('A5')) / 2 + 1); out.push('<line x1="' + (x - 10) + '" x2="' + (x + 10) + '" y1="' + yy + '" y2="' + yy + '" class="ln"/>'); }
        out.push('<ellipse cx="' + x + '" cy="' + y + '" rx="6.2" ry="4.4" transform="rotate(-20 ' + x + ' ' + y + ')" class="' + (open ? 'ho' : 'hf') + '"/>');
        if (d !== 'w') {
          const sx = up ? x + 5.6 : x - 5.6, y2 = up ? y - 33 : y + 33;
          out.push('<line x1="' + sx + '" x2="' + sx + '" y1="' + y + '" y2="' + y2 + '" class="st"/>');
          if (d === 'e') out.push('<path d="M' + sx + ' ' + y2 + (up ? ' q 10 10 8 22 q -1 -12 -8 -14' : ' q 10 -10 8 -22 q -1 12 -8 14') + '" class="fl"/>');
        }
        if (d === 'hd' || d === 'qd') out.push('<circle cx="' + (x + 11) + '" cy="' + (dn(p) % 2 === dn('E4') % 2 ? y - 4 : y) + '" r="2"/>');
      }
      if (marks) { const mtx = { p: 'p', f: 'f', mf: 'mf', cresc: 'cresc.', rit: 'rit.' }[marks] || marks; out.push('<text x="' + (x - 6) + '" y="' + (TOP + 4 * S + 42) + '" class="dy">' + mtx + '</text>'); marks = null; }
      if (num) { out.push('<text x="' + x + '" y="' + (TOP - 22) + '" class="nb" text-anchor="middle">' + (num.length === 1 && /[A-Z]/.test(num) ? '(' + num + ')' : num) + '</text>'); num = null; }
      x += w;
    }
    const W = x + 4;
    let lines = ''; for (let i = 0; i < 5; i++) lines += '<line x1="6" x2="' + (W - 8) + '" y1="' + (TOP + i * S) + '" y2="' + (TOP + i * S) + '" class="ln"/>';
    const tempo = sp.tempo && first ? '<text x="64" y="13" class="tp">' + sp.tempo + '</text>' : '';
    return { W, H: TOP + 4 * S + (out.some(t => t.includes('class="dy"')) ? 54 : 30), b: tempo + lines + '<text x="6" y="' + (TOP + 3 * S + 6) + '" class="cf">' + G.clef + '</text>' + out.join('') };
  }
  // 정간보: 세로줄을 오른쪽에서 왼쪽으로, 위에서 아래로 읽어요. 한 칸 = 한 박
  root.JG = {
    arirang: { cols: [['황', '태', '중'], ['임', '-', '중'], ['태', '중', '임'], ['남', '임', '-']], mark: [1, 1] }
  };
  function jg(sp) {
    const n = sp.cols.length, rows = sp.cols[0].length, cw = 52, ch = 40, W = n * cw + 20, H = rows * ch + 40;
    let o = '';
    sp.cols.forEach((col, ci) => {
      const x = W - 10 - (ci + 1) * cw;
      col.forEach((v, ri) => {
        const y = 10 + ri * ch, hl = sp.mark && sp.mark[0] === ci && sp.mark[1] === ri;
        o += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" class="jgc' + (hl ? ' jgh' : '') + '"/>' +
          '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 7) + '" text-anchor="middle" class="jgt">' + (v === '-' ? '－' : v) + '</text>';
      });
      o += '<text x="' + (x + cw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" class="jgn">' + (ci + 1) + '행</text>';
    });
    return '<span class="score jg"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="정간보">' + o + '</svg></span>';
  }
  // 저작권이 남은 작품·장면은 앱에 싣지 않고, 원래 있는 곳에서 보도록 검색 버튼을 달아요
  const LK = (u, ic, t) => '<a class="look" href="' + u + '" target="_blank" rel="noopener noreferrer">' + ic + ' ' + t + '</a>';
  // @@yt:영상ID|버튼@@ → 누르면 지문 안에서 바로 재생 (유튜브 공식 퍼가기 플레이어). 재생이 막힌 영상이면 아래 링크로 유튜브에서 열어요
  const YT = (id, t) => '<span class="ytw"><button type="button" class="look ytb" data-yt="' + id + '">▶ ' + t + '</button></span>';
  if (root.document && !root.__ytBound) { root.__ytBound = true; root.document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.ytb'); if (!b) return; e.preventDefault(); e.stopPropagation();
    const w = b.parentNode, f = w.querySelector('.ytf');
    if (f) { f.remove(); b.classList.remove('on'); return; }
    const d = root.document.createElement('span'); d.className = 'ytf';
    d.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0&playsinline=1" title="영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe><a href="https://www.youtube.com/watch?v=' + b.dataset.yt + '" target="_blank" rel="noopener noreferrer">재생이 안 되면 유튜브에서 열기 ↗</a>';
    w.appendChild(d); b.classList.add('on');
  }, true); }
  /* 자료형 문항: 표·막대그래프·꺾은선그래프 (문제 글 안에 표시)
     @@tbl:머리1|머리2;칸|칸;칸|칸@@            → 표 (첫 줄은 머리글)
     @@bar:제목;라벨=값;라벨=값/값;단위=%;범례=A/B@@  → 막대그래프 (값을 /로 나누면 두 계열)
     @@line:제목;x=값;x=값/값;단위=℃;범례=A/B@@       → 꺾은선그래프 */
  const TBL = body => { const rows = body.split(';').map(r => r.split('|'));
    return '<span class="dtbw"><table class="dtb"><thead><tr>' + rows[0].map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + rows.slice(1).map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></span>'; };
  const niceT = (a, b) => { const r = b - a, st0 = Math.pow(10, Math.floor(Math.log10(r / 3 || 1))), st = [1, 2, 2.5, 5, 10].map(k => k * st0).find(k => r / k <= 4) || st0 * 10, out = []; for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) out.push(+v.toFixed(6)); return out; };   // 둥근 눈금
  const CHART = (kind, body) => {
    const parts = body.split(';'), title = parts[0], opt = {}, pts = [];
    parts.slice(1).forEach(p => { const i = p.lastIndexOf('='); if (i < 0) return; const k = p.slice(0, i).trim(), v = p.slice(i + 1).trim(); if (k === '단위' || k === '범례') opt[k] = v; else pts.push([k, v.split('/').map(Number)]); });
    const ns = Math.max(1, ...pts.map(p => p[1].length)), all = pts.flatMap(p => p[1]).filter(v => !isNaN(v)), lo = Math.min(...all), hi = Math.max(...all), pad = kind === 'line' ? Math.max((hi - lo) * 0.25, Math.abs(hi) * 0.02, 0.5) : 0;
    const mx = kind === 'line' ? hi + pad : Math.max(hi, 0), mn = kind === 'line' ? (lo >= 0 && lo - pad < 0 ? 0 : lo - pad) : Math.min(lo, 0);   // 꺾은선은 값 범위에 맞춰 확대
    const W = 320, H = 170, L = 34, B = 132, T = 16, top = mx === mn ? mx + 1 : mx, sc = v => B - (v - mn) / (top - mn) * (B - T), bw = (W - L - 8) / Math.max(1, pts.length), col = ['var(--A)', 'var(--B)', 'var(--C)'];
    const unit = opt['단위'] || '', leg = (opt['범례'] || '').split('/').filter(Boolean);
    let g = '<line x1="' + L + '" x2="' + (W - 4) + '" y1="' + sc(kind === 'line' ? mn : 0).toFixed(1) + '" y2="' + sc(kind === 'line' ? mn : 0).toFixed(1) + '" class="dax"/>';
    (kind === 'line' ? niceT(mn, mx) : [mx, mn !== 0 ? mn : null, (mx + mn) / 2]).filter((v, i, A) => v != null && A.indexOf(v) === i).forEach(v => { g += '<text class="dyl" x="' + (L - 4) + '" y="' + (sc(v) + 4).toFixed(1) + '">' + (+v.toFixed(1)) + '</text><line x1="' + L + '" x2="' + (W - 4) + '" y1="' + sc(v).toFixed(1) + '" y2="' + sc(v).toFixed(1) + '" class="dgl"/>'; });
    pts.forEach((p, i) => { const cx = L + bw * i + bw / 2; g += '<text class="dxl" x="' + cx.toFixed(1) + '" y="' + (B + 14) + '">' + p[0] + '</text>';
      if (kind === 'bar') p[1].forEach((v, j) => { const w = Math.min(26, bw * 0.7 / ns), x = cx - w * ns / 2 + j * w, y0 = sc(Math.max(v, 0)), y1 = sc(Math.min(v, 0));
        g += '<rect x="' + x.toFixed(1) + '" y="' + y0.toFixed(1) + '" width="' + (w - 2).toFixed(1) + '" height="' + Math.max(0, y1 - y0).toFixed(1) + '" style="fill:' + col[j % 3] + '"/><text class="dvl" x="' + (x + w / 2 - 1).toFixed(1) + '" y="' + (y0 - 3).toFixed(1) + '">' + v + '</text>'; }); });
    if (kind === 'line') for (let j = 0; j < ns; j++) { const xy = pts.map((p, i) => [L + bw * i + bw / 2, p[1][j]]).filter(q => !isNaN(q[1]));
      g += '<polyline class="dln" style="stroke:' + col[j % 3] + '" points="' + xy.map(q => q[0].toFixed(1) + ',' + sc(q[1]).toFixed(1)).join(' ') + '"/>' + xy.map(q => '<circle cx="' + q[0].toFixed(1) + '" cy="' + sc(q[1]).toFixed(1) + '" r="3" style="fill:' + col[j % 3] + '"/>' + (ns > 1 && q[1] === 0 ? '' : '<text class="dvl" x="' + q[0].toFixed(1) + '" y="' + (sc(q[1]) - 6).toFixed(1) + '">' + q[1] + '</text>')).join(''); }
    return '<span class="dch"><b class="dct">' + title + (unit ? ' <small>(단위: ' + unit + ')</small>' : '') + '</b><svg viewBox="0 0 ' + W + ' ' + (H - 6) + '" role="img" aria-label="' + title + '">' + g + '</svg>' +
      (leg.length > 1 ? '<span class="dlg">' + leg.map((t, j) => '<i style="background:' + col[j % 3] + '"></i>' + t).join('') + '</span>' : '') + '</span>'; };
  root.RICHX = s => s
    .replace(/@@tbl:([^@]+)@@\n?/g, (m, b) => TBL(b))
    .replace(/@@(bar|line):([^@]+)@@\n?/g, (m, k, b) => CHART(k, b))
    .replace(/@@yt:([\w-]{11})\|([^@]+)@@/g, (m, id, t) => YT(id, t))
    .replace(/@@look:([^|@]+)\|([^@]+)@@/g, (m, q, t) => LK('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q), '🖼', t))
    .replace(/@@listen:([^|@]+)\|([^@]+)@@/g, (m, q, t) => LK('https://www.youtube.com/results?search_query=' + encodeURIComponent(q), '🎧', t))
    .replace(/@@img:(\w+)@@\n?/g, (m, k) => { const a = root.ART[k]; return a ? '<span class="art">' + (a[2] ? '<picture><source media="(max-width: 640px)" srcset="' + a[2] + '">' : '') + '<img src="' + a[0] + '" alt="' + a[1] + '" loading="lazy">' + (a[2] ? '</picture>' : '') + '<small>' + a[1] + '</small></span>' : ''; })   // a[2]: 휴대폰용 세로 그림
    .replace(/@@score:(\w+)@@/g, (m, k) => root.SCORE[k] ? draw(root.SCORE[k]) : '')
    .replace(/@@jg:(\w+)@@/g, (m, k) => root.JG[k] ? jg(root.JG[k]) : '')
    .replace(/@@fig:(\w+)@@\n?/g, (m, k) => root.FIG && root.FIG[k] ? root.FIG[k]() : '');   // 문제 속 그림 (figs.js, pyth.js)
})(typeof window !== 'undefined' ? window : globalThis);
