/* 개념 읽기용 그림 (SVG/HTML) */
(function () {
  'use strict';
  const W = 360;
  const svg = (h, body, label) => '<figure class="fg"><svg viewBox="0 0 ' + W + ' ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg><figcaption>' + label + '</figcaption></figure>';
  const tx = (x, y, s, a = 'middle', c = 'fgt') => '<text x="' + x + '" y="' + y + '" text-anchor="' + a + '" class="' + c + '">' + s + '</text>';
  const par = (cx, vy, w, h, cls) => { // 아래로 볼록: 꼭짓점 (cx, vy), 양 끝 높이 vy - h
    let d = ''; for (let k = 0; k <= 40; k++) { const t = -1 + k / 20; d += (k ? 'L' : 'M') + (cx + t * w).toFixed(1) + ' ' + (vy - h * t * t).toFixed(1); } return '<path d="' + d + '" class="' + (cls || 'fgl') + '"/>';
  };
  const cross = (cx, vy, w, h, Y) => { const t = Math.sqrt((vy - Y) / h); return [cx - t * w, cx + t * w]; };
  const axis = (y, x1 = 8, x2 = W - 8) => '<line x1="' + x1 + '" x2="' + x2 + '" y1="' + y + '" y2="' + y + '" class="fga"/>';
  const dot = (x, y, c = 'fgd') => '<circle cx="' + x + '" cy="' + y + '" r="4.5" class="' + c + '"/>';
  const F = {};

  F.disc = () => { const c1 = cross(60, 125, 46, 85, 90);
    return svg(160, axis(90, 8, 112) + axis(90, 124, 236) + axis(90, 248, 352) +
      par(60, 125, 46, 85) + dot(c1[0], 90) + dot(c1[1], 90) + par(180, 90, 44, 70) + dot(180, 90) + par(300, 62, 44, 50) +
      tx(60, 152, 'D > 0 : 두 점') + tx(180, 152, 'D = 0 : 접함') + tx(300, 152, 'D < 0 : 없음'), '판별식과 x축의 위치 관계'); };
  F.ineq2 = () => { const c = cross(180, 130, 110, 110, 80);
    return svg(170, '<rect x="' + c[0].toFixed(1) + '" y="74" width="' + (c[1] - c[0]).toFixed(1) + '" height="12" class="fgs"/>' + axis(80) + par(180, 130, 110, 110) + dot(c[0], 80) + dot(c[1], 80) +
      tx(c[0], 66, 'α') + tx(c[1], 66, 'β') + tx(40, 40, '> 0', 'middle', 'fgt sm') + tx(320, 40, '> 0', 'middle', 'fgt sm') + tx(180, 112, '< 0', 'middle', 'fgt sm') + tx(180, 160, 'x축 아래(< 0)인 부분 → α < x < β'), '이차부등식과 그래프'); };
  F.vertex = () => { const f = x => 130 - 110 * ((x - 150) / 150) ** 2;
    return svg(180, axis(150) + par(150, 130, 150, 110) + '<line x1="100" x2="100" y1="20" y2="150" class="fgdash"/><line x1="290" x2="290" y1="20" y2="150" class="fgdash"/>' +
      dot(150, 130) + tx(150, 146, '꼭짓점: 최소', 'middle', 'fgt sm') + dot(100, f(100)) + dot(290, f(290)) + tx(100, 170, 'x = m') + tx(290, 170, 'x = n') + tx(282, f(290) + 4, '먼 쪽 끝: 최대', 'end', 'fgt sm'), '범위가 있을 때의 최대·최소'); };

  const nl = (y, ticks) => axis(y, 16, 344) + ticks.map(([x, s]) => '<line x1="' + x + '" x2="' + x + '" y1="' + (y - 5) + '" y2="' + (y + 5) + '" class="fga"/>' + tx(x, y + 20, s)).join('');
  F.abs = () => svg(110, nl(70, [[90, 'p − q'], [180, 'p'], [270, 'p + q']]) + '<line x1="90" x2="270" y1="70" y2="70" class="fgb"/>' + dot(90, 70) + dot(270, 70) +
    '<path d="M180 40 L90 40 M180 40 L270 40" class="fgarr"/>' + tx(135, 32, 'q') + tx(225, 32, 'q'), '|x − p| ≤ q : p에서 거리가 q 이하');
  F.numline = () => svg(120, nl(80, [[100, '−2'], [260, '4']]) + '<path d="M100 60 L340 60" class="fgb"/><path d="M20 44 L260 44" class="fgb2"/>' + dot(100, 60) + '<circle cx="260" cy="44" r="4.5" class="fgo"/>' +
    '<rect x="100" y="40" width="160" height="40" class="fgs"/>' + tx(180, 112, '공통 범위: −2 ≤ x < 4'), '연립부등식은 공통 범위');

  F.square = () => svg(220, '<rect x="80" y="10" width="130" height="130" class="fgc1"/><rect x="210" y="10" width="60" height="130" class="fgc2"/><rect x="80" y="140" width="130" height="60" class="fgc2"/><rect x="210" y="140" width="60" height="60" class="fgc3"/>' +
    tx(145, 80, 'A²') + tx(240, 80, 'AB') + tx(145, 175, 'AB') + tx(240, 175, 'B²') + tx(145, 214, 'A', 'middle', 'fgt sm') + tx(240, 214, 'B', 'middle', 'fgt sm') + tx(66, 80, 'A', 'end', 'fgt sm') + tx(66, 175, 'B', 'end', 'fgt sm'), '(A + B)² = A² + 2AB + B² — 넓이로 보기');

  F.tree = () => { let b = tx(30, 85, '출발', 'middle'); ['티1', '티2'].forEach((t, i) => { const y = 45 + i * 80; b += '<line x1="55" y1="80" x2="120" y2="' + y + '" class="fga"/>' + tx(140, y + 5, t); ['바1', '바2', '바3'].forEach((s, j) => { const y2 = y - 25 + j * 25; b += '<line x1="160" y1="' + y + '" x2="240" y2="' + y2 + '" class="fga"/>' + tx(262, y2 + 5, s, 'middle', 'fgt sm'); }); }); return svg(165, b + tx(330, 85, '2 × 3 = 6', 'end', 'fgt'), '곱의 법칙 — 나뭇가지 그림'); };

  F.slots = () => svg(120, [0, 1, 2].map(i => '<rect x="' + (50 + i * 95) + '" y="20" width="70" height="50" rx="8" class="fgc1"/>' + tx(85 + i * 95, 52, ['n', 'n − 1', 'n − 2'][i]) + tx(85 + i * 95, 92, (i + 1) + '번째 자리', 'middle', 'fgt sm')).join('') + tx(180, 114, '자리마다 남은 개수를 곱해요 → ₙP₃'), '순열은 자리 채우기');

  F.matmul = () => { const c = (x, y, s, h) => '<rect x="' + x + '" y="' + y + '" width="34" height="30" class="' + (h ? 'fgc2' : 'fgc0') + '"/>' + tx(x + 17, y + 20, s, 'middle', 'fgt sm');
    let b = ''; [['a', 'b'], ['c', 'd']].forEach((r, i) => r.forEach((s, j) => { b += c(20 + j * 34, 40 + i * 30, s, i === 0); }));
    [['p', 'q'], ['r', 's']].forEach((r, i) => r.forEach((s, j) => { b += c(130 + j * 34, 40 + i * 30, s, j === 0); }));
    b += tx(110, 80, '×') + tx(214, 80, '=') + '<rect x="228" y="40" width="70" height="30" class="fgc2"/>' + tx(263, 60, 'ap + br', 'middle', 'fgt sm') + '<rect x="228" y="70" width="70" height="30" class="fgc0"/>' + tx(306, 90, '(1, 1) 성분', 'start', 'fgt sm');
    return svg(130, b + tx(180, 120, '(1, 1) 성분 = a×p + b×r'), '행렬의 곱: 행과 열을 차례로 곱해 더하기'); };

  F.scale = () => { const items = [[-10, '원자'], [-5, '세포'], [0, '사람'], [7, '지구'], [21, '은하'], [26, '우주']], x = e => 24 + (e + 10) / 36 * 312;
    return svg(110, axis(60, 20, 340) + items.map(([e, s]) => '<line x1="' + x(e) + '" x2="' + x(e) + '" y1="54" y2="66" class="fga"/>' + dot(x(e), 60) + tx(x(e), 44, s, 'middle', 'fgt sm') + tx(x(e), 86, '10' + '<tspan dy="-6" font-size="9">' + e + '</tspan>', 'middle', 'fgt sm')).join('') + tx(180, 104, '단위: m (한 칸마다 10배씩)', 'middle', 'fgt sm'), '공간의 규모');
  };

  F.wave = () => { let a = '', d = ''; for (let i = 0; i <= 60; i++) { const x = 20 + i * 5.3, y = 45 - 28 * Math.sin(i / 60 * 2 * Math.PI * 1.5); a += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    for (let i = 0; i < 12; i++) { const x = 20 + i * 26.5, y = 125 - Math.round(3 * Math.sin((i + 0.5) / 12 * 2 * Math.PI * 1.5)) * 9; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y + 'L' + (x + 26.5).toFixed(1) + ' ' + y; }
    return svg(170, '<path d="' + a + '" class="fgl"/>' + tx(345, 50, '아날로그', 'end', 'fgt sm') + '<path d="' + d + '" class="fgl2"/>' + tx(345, 160, '디지털', 'end', 'fgt sm'), '연속적인 신호와 끊어진 신호');
  };

  const tbl = (cap, head, rows) => '<figure class="fg"><table class="fgtab"><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map((c, i) => (i ? '<td>' : '<th>') + c + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</tbody></table><figcaption>' + cap + '</figcaption></figure>';
  F.consonant = () => tbl('자음 체계표 — 가로는 소리 내는 자리, 세로는 소리 내는 방법', ['방법＼<br>자리', '입술', '잇몸', '센<br>입천장', '여린<br>입천장', '목청'], [
    ['파열음', 'ㅂㅃㅍ', 'ㄷㄸㅌ', '', 'ㄱㄲㅋ', ''], ['마찰음', '', 'ㅅㅆ', '', '', 'ㅎ'], ['파찰음', '', '', 'ㅈㅉㅊ', '', ''], ['비음', 'ㅁ', 'ㄴ', '', 'ㅇ', ''], ['유음', '', 'ㄹ', '', '', '']]);
  F.vowel = () => tbl('단모음 체계표 (평순 / 원순)', ['', '전설 평순', '전설 원순', '후설 평순', '후설 원순'], [
    ['고모음', 'ㅣ', 'ㅟ', 'ㅡ', 'ㅜ'], ['중모음', 'ㅔ', 'ㅚ', 'ㅓ', 'ㅗ'], ['저모음', 'ㅐ', '', 'ㅏ', '']]);
  F.sv = () => '<figure class="fg"><div class="sv"><span class="s">My brother<small>S 주어</small></span><span class="v">reads<small>V 동사</small></span><span class="o">books<small>O 목적어</small></span><span class="m">in the morning<small>M 수식어</small></span></div><figcaption>문장의 뼈대(S·V·O)와 수식어(M)</figcaption></figure>';
  F.sv5 = () => '<figure class="fg"><div class="sv"><span class="s">The news<small>S</small></span><span class="v">made<small>V</small></span><span class="o">her<small>O</small></span><span class="c">happy<small>OC 목적격보어</small></span></div><figcaption>5형식: 목적어(her)의 상태를 목적격보어(happy)가 설명</figcaption></figure>';


  F.spectrum = () => { const grad = '<defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#7b2ff7"/><stop offset=".2" stop-color="#2f5cf7"/><stop offset=".4" stop-color="#20c2c2"/><stop offset=".55" stop-color="#3cc23c"/><stop offset=".7" stop-color="#f2e22a"/><stop offset=".85" stop-color="#f28a1f"/><stop offset="1" stop-color="#e0281f"/></linearGradient></defs>';
    const L = [0.12, 0.36, 0.62, 0.9], x = t => 40 + t * 300;
    let b = grad + '<rect x="40" y="12" width="300" height="30" fill="url(#spg)"/>' + tx(34, 32, '연속', 'end', 'fgt sm');
    b += '<rect x="40" y="62" width="300" height="30" fill="#111"/>' + L.map(t => '<rect x="' + (x(t) - 2) + '" y="62" width="4" height="30" fill="url(#spg)" style="fill:' + ['#5a3df7', '#20b8c2', '#e8d21e', '#e0281f'][L.indexOf(t)] + '"/>').join('') + tx(34, 82, '방출', 'end', 'fgt sm');
    b += '<rect x="40" y="112" width="300" height="30" fill="url(#spg)"/>' + L.map(t => '<rect x="' + (x(t) - 2) + '" y="112" width="4" height="30" fill="#111"/>').join('') + tx(34, 132, '흡수', 'end', 'fgt sm');
    return svg(160, b + tx(190, 158, '같은 원소: 방출선과 흡수선의 위치가 같아요', 'middle', 'fgt sm'), '스펙트럼의 세 종류'); };
  F.ptable = () => { const el = [['H', 1, 1], ['He', 1, 18], ['Li', 2, 1], ['Be', 2, 2], ['B', 2, 13], ['C', 2, 14], ['N', 2, 15], ['O', 2, 16], ['F', 2, 17], ['Ne', 2, 18], ['Na', 3, 1], ['Mg', 3, 2], ['Al', 3, 13], ['Si', 3, 14], ['P', 3, 15], ['S', 3, 16], ['Cl', 3, 17], ['Ar', 3, 18]];
    const col = g => (g <= 2 ? g - 1 : g - 10), X = g => 12 + col(g) * 38 + (g > 2 ? 4 : 0), Y = p => 22 + (p - 1) * 36;
    let b = [1, 2, 13, 14, 15, 16, 17, 18].map(g => tx(X(g) + 17, 14, g + '족', 'middle', 'fgt sm')).join('');
    b += el.map(([s, p, g]) => { const c = s === 'H' ? 'fgc0' : g <= 2 || s === 'Al' ? 'fgc1' : g === 18 ? 'fgc3' : 'fgc2'; return '<rect x="' + X(g) + '" y="' + Y(p) + '" width="34" height="32" rx="4" class="' + c + '"/>' + tx(X(g) + 17, Y(p) + 21, s); }).join('');
    return svg(150, b + tx(180, 144, '파랑: 금속 · 주황: 비금속 · 초록: 18족', 'middle', 'fgt sm'), '주기율표 (1~3주기, 전이 원소 제외)'); };
  F.verbtab = () => tbl('목적어로 무엇을 쓰는 동사인가', ['', '동명사만', 'to부정사만', '둘 다 (뜻이 달라짐)'], [['동사', 'enjoy, finish, mind, avoid, give up', 'want, hope, decide, plan, promise', 'remember, forget, stop'], ['주의', '전치사 뒤 (look forward to -ing)', '"앞으로 할 일" 느낌', 'remember -ing 했던 것 / to 할 것']]);
  F.parttab = () => tbl('현재분사와 과거분사', ['', '현재분사 (-ing)', '과거분사 (p.p.)'], [['의미', '능동·진행 "~하는"', '수동·완료 "~된"'], ['예', 'a sleeping baby', 'a broken window'], ['감정', 'boring (지루하게 하는)', 'bored (지루함을 느낀)']]);
  F.honor = () => tbl('높임 표현의 세 가지', ['', '높이는 대상', '방법'], [['주체 높임', '문장의 주어', '-시-, 께서, 계시다, 주무시다'], ['객체 높임', '목적어·부사어', '께, 드리다, 모시다, 여쭙다'], ['상대 높임', '듣는 사람', '-습니다, -요 (종결 어미)']]);
  F.affix = () => tbl('피동 접사와 사동 접사', ['', '접사', '예'], [['피동', '-이-, -히-, -리-, -기-', '보이다, 잡히다, 열리다, 안기다'], ['사동', '-이-, -히-, -리-, -기-, -우-, -구-, -추-', '먹이다, 입히다, 울리다, 맡기다, 깨우다, 낮추다'], ['통사적', '-어지다 / -게 하다', '찢어지다 / 가게 하다']]);

  F.earth = () => tbl('지구시스템의 5개 권역', ['권역', '포함하는 것'], [['지권', '지각, 맨틀, 외핵(액체), 내핵(고체)'], ['수권', '해수(가장 많음), 빙하, 지하수, 강·호수'], ['기권', '대류권, 성층권, 중간권, 열권'], ['생물권', '지권·수권·기권에 사는 모든 생물'], ['외권', '기권 바깥의 우주 공간']]);
  F.atm = () => { const Y = [150, 112, 74, 36, 8], nm = ['대류권', '성층권', '중간권', '열권'], km = ['0', '약 11 km', '약 50 km', '약 80 km'];
    let b = nm.map((n, i) => '<rect x="70" y="' + Y[i + 1] + '" width="170" height="' + (Y[i] - Y[i + 1]) + '" class="' + ['fgc1', 'fgc2', 'fgc1', 'fgc2'][i] + '"/>' + tx(155, (Y[i] + Y[i + 1]) / 2 + 5, n + (i === 1 ? ' (오존층)' : '')) + tx(64, Y[i] + 4, km[i], 'end', 'fgt sm')).join('');
    b += '<path d="M330 150 L265 112 L315 74 L260 36 L335 10" fill="none" stroke="currentColor" stroke-width="2.5"/>' + tx(300, 166, '기온 →', 'middle', 'fgt sm');
    return svg(172, b, '기권의 층 구조 (오른쪽 선: 높이에 따른 기온)'); };
  F.carbon = () => tbl('탄소의 이동', ['이동', '예'], [['기권 → 생물권', '광합성'], ['생물권 → 기권', '호흡'], ['지권 → 기권', '화석 연료 연소, 화산 분출'], ['기권 → 수권', '이산화 탄소가 바닷물에 녹음'], ['수권 → 지권', '석회암으로 퇴적']]);
  F.plates = () => tbl('판의 경계', ['경계', '움직임', '지형', '지진·화산'], [['발산형', '멀어짐', '해령, 열곡대', '둘 다 활발'], ['수렴형(섭입)', '한 판이 아래로', '해구, 호상 열도, 습곡 산맥', '둘 다 활발'], ['수렴형(충돌)', '부딪침', '거대한 습곡 산맥(히말라야)', '지진만'], ['보존형', '어긋남', '변환 단층', '지진만']]);
  F.throw = () => { let b = axis(150, 20, 340) + '<line x1="30" y1="20" x2="30" y2="150" class="fga"/>';
    for (let k = 0; k <= 4; k++) { const t = k / 4, y = 24 + 120 * t * t; b += dot(30, y, 'fgd') + '<circle cx="' + (30 + 70 * k) + '" cy="' + y + '" r="6" class="fgc2"/>'; }
    b += tx(110, 16, '수평: 같은 간격(등속)', 'middle', 'fgt sm') + tx(300, 80, '연직: 점점 넓게', 'middle', 'fgt sm');
    return svg(168, b + tx(180, 166, '같은 시간 간격으로 찍은 위치 — 높이는 항상 같아요', 'middle', 'fgt sm'), '자유 낙하(왼쪽)와 수평으로 던진 공'); };
  F.impulse = () => { let b = axis(130, 30, 330) + '<line x1="40" y1="10" x2="40" y2="130" class="fga"/>' + tx(330, 146, '시간', 'end', 'fgt sm') + tx(46, 18, '힘', 'start', 'fgt sm');
    b += '<path d="M60 130 Q100 20 140 130 Z" class="fgc1"/>' + tx(100, 100, '넓이 같음', 'middle', 'fgt sm');
    b += '<path d="M180 130 Q250 68 320 130 Z" class="fgc2"/>' + tx(250, 92, '시간 길게 → 힘 작게', 'middle', 'fgt sm');
    return svg(155, b, '힘-시간 그래프: 넓이 = 충격량'); };
  F.organelle = () => tbl('세포소기관과 하는 일', ['세포소기관', '하는 일'], [['핵', 'DNA가 있어 생명 활동 조절'], ['리보솜', '단백질 합성'], ['소포체 · 골지체', '단백질 운반 · 변형과 분비'], ['미토콘드리아', '세포 호흡으로 에너지 생산'], ['엽록체 (식물)', '광합성'], ['세포벽 (식물)', '세포 모양 유지, 보호'], ['세포막', '물질 출입 조절 (인지질 2중층 + 단백질)']]);
  F.enzyme = () => { let b = axis(140, 20, 340) + '<line x1="30" y1="10" x2="30" y2="140" class="fga"/>';
    b += '<path d="M40 100 C110 100 120 20 180 20 C240 20 250 120 330 120" fill="none" stroke="currentColor" stroke-width="2.5"/>';
    b += '<path d="M40 100 C110 100 120 62 180 62 C240 62 250 120 330 120" fill="none" style="stroke:var(--D)" stroke-width="2.5" stroke-dasharray="6 4"/>';
    b += tx(180, 14, '효소 없음', 'middle', 'fgt sm') + tx(180, 80, '효소 있음', 'middle', 'fgt sm') + tx(60, 118, '반응물', 'middle', 'fgt sm') + tx(310, 134, '생성물', 'middle', 'fgt sm');
    return svg(155, b, '효소는 활성화 에너지(언덕 높이)를 낮춰요'); };
  F.dogma = () => { const box = (x, s, sub) => '<rect x="' + x + '" y="30" width="90" height="46" rx="8" class="fgc2"/>' + tx(x + 45, 58, s) + tx(x + 45, 96, sub, 'middle', 'fgt sm');
    let b = box(10, 'DNA', '핵') + box(135, 'RNA', '핵 → 세포질') + box(260, '단백질', '리보솜');
    b += '<path d="M102 53 H130" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/><path d="M227 53 H255" stroke="currentColor" stroke-width="2.5" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
    b += tx(117, 22, '전사', 'middle') + tx(242, 22, '번역', 'middle');
    return svg(112, b, '유전 정보의 흐름 — 염기 3개가 아미노산 1개'); };

  F.postab = () => tbl('빈칸 자리로 품사 정하기', ['빈칸 위치', '들어갈 품사', '예'], [['a/the/소유격 + ___', '명사', 'the ___ of the library → construction'], ['형용사 + ___', '명사', 'useful ___ → advice'], ['be동사 + ___', '형용사', 'is ___ to visitors → open'], ['___ + 명사', '형용사', 'the ___ students → interested'], ['동사 (+목적어) + ___', '부사', 'read it ___ → carefully'], ['___ + 형용사·비교급', '부사', '___ successful → extremely']]);
  F.tensetab = () => tbl('시간 단서와 시제', ['단서', '시제', '예'], [['yesterday, ago, last ~, in 2020', '과거', 'We visited it two days ago.'], ['since ~, for ~, already, yet', '현재완료', 'I have lived here since 2015.'], ['tomorrow, next ~', '미래', 'It will start tomorrow.'], ['now, Look!', '진행형', 'They are playing now.'], ['by the time + 과거', '과거완료', 'The train had left.']]);
  F.conjtab = () => tbl('전치사 vs 접속사', ['뜻', '전치사 + 명사', '접속사 + 주어 + 동사'], [['~ 때문에', 'because of, due to', 'because, since'], ['~에도 불구하고', 'despite, in spite of', 'although, even though'], ['~ 동안', 'during', 'while'], ['~할 경우에 대비해', 'in case of', 'in case']]);
  F.blanktab = () => tbl('글 속 빈칸의 세 종류', ['종류', '어디를 보나', '예'], [['문법 빈칸', '그 문장 안 (자리·시제·태·수)', 'will be held, applying'], ['연결어 빈칸', '앞 문장과 뒤 문장의 관계', 'However, In addition, As a result'], ['문장 넣기', '앞뒤 문장의 화제 + 글의 목적', '이메일 마무리, 다음 정보 이어 가기']]);

  F.geotime = () => tbl('지질 시대와 대표 생물', ['시대', '대표 생물(표준 화석)', '특징'], [['선캄브리아 시대', '남세균(스트로마톨라이트)', '가장 길다, 화석이 드물다'], ['고생대', '삼엽충, 갑주어, 양치식물', '말기에 가장 큰 대멸종'], ['중생대', '공룡, 암모나이트, 겉씨식물', '말기에 공룡 멸종'], ['신생대', '화폐석, 매머드, 속씨식물', '포유류 번성, 인류 출현']]);
  F.redox = () => tbl('산화와 환원', ['', '산소', '전자'], [['산화', '얻는다', '잃는다'], ['환원', '잃는다', '얻는다']]);
  F.indicator = () => tbl('지시약의 색', ['지시약', '산성', '중성', '염기성'], [['BTB 용액', '노란색', '초록색', '파란색'], ['페놀프탈레인', '무색', '무색', '붉은색'], ['리트머스 종이', '푸른색 → 붉은색', '변화 없음', '붉은색 → 푸른색']]);
  F.heat = () => tbl('발열 반응과 흡열 반응', ['', '에너지', '주변 온도', '예'], [['발열', '방출', '올라감', '연소, 호흡, 중화, 손난로'], ['흡열', '흡수', '내려감', '광합성, 냉각 팩, 열분해']]);
  F.pyramid = () => { const lv = [['3차 소비자', 70], ['2차 소비자', 130], ['1차 소비자', 200], ['생산자', 280]];
    const b = lv.map(([n, w], i) => '<rect x="' + (180 - w / 2) + '" y="' + (10 + i * 34) + '" width="' + w + '" height="30" rx="3" class="' + (i === 3 ? 'fgc2' : 'fgc1') + '"/>' + tx(180, 30 + i * 34, n)).join('');
    return svg(168, b + tx(180, 162, '위로 갈수록 에너지양이 줄어요', 'middle', 'fgt sm'), '생태 피라미드'); };
  F.enso = () => tbl('평상시 · 엘니뇨 · 라니냐', ['', '무역풍 · 동태평양 수온', '페루 연안', '서태평양'], [['평상시', '보통 · 낮음', '용승 활발', '비가 많음'], ['엘니뇨', '약해짐 · 높아짐', '용승 약화, 어획량 감소, 홍수', '가뭄'], ['라니냐', '강해짐 · 더 낮아짐', '용승 강화', '홍수']]);
  F.plant = () => tbl('발전 방식과 에너지 전환', ['발전', '에너지 전환'], [['화력', '화학 → 열 → 운동 → 전기'], ['원자력', '핵 → 열 → 운동 → 전기'], ['수력', '위치 → 운동 → 전기'], ['풍력', '운동(바람) → 전기'], ['태양광', '빛 → 전기']]);

  F.modaltab = () => tbl('조동사의 뜻', ['조동사', '뜻', '예'], [['can', '능력·허가 / can\'t: ~일 리 없다', 'She can swim.'], ['may', '허가·약한 추측', 'It may rain.'], ['must', '의무·강한 추측 / must not: 금지', 'You must stop.'], ['have to', '의무 / don\'t have to: 불필요', 'I have to go.'], ['should', '충고', 'You should rest.'], ['had better', '~하는 게 낫다', 'You had better go.'], ['used to', '~하곤 했다', 'I used to swim.']]);
  F.subjtab = () => tbl('that절에 (should) 동사원형을 쓰는 말', ['종류', '단어'], [['제안', 'suggest, recommend, propose'], ['요구', 'ask, demand, require, request'], ['명령·주장', 'order, insist'], ['It is ___ that', 'important, necessary, essential, vital']]);

  F.comptab = () => tbl('비교의 세 가지 모양', ['', '모양', '예'], [['원급', 'as + 원급 + as', 'as tall as'], ['비교급', '-er / more + than', 'taller than, more useful than'], ['최상급', 'the -est / the most + in·of', 'the tallest in the class'], ['강조', 'much·far·even + 비교급', 'much taller (very ×)']]);
  F.condtab = () => tbl('가정법 한눈에', ['', 'if절', '주절'], [['현재 사실 반대', 'If + 과거 (were)', 'would + 동사원형'], ['과거 사실 반대', 'If + had p.p.', 'would have p.p.'], ['도치', 'Were I / Had I p.p. / Should you', '(If 생략)'], ['I wish / as if', '+ 과거 / had p.p.', '지금 / 과거의 아쉬움']]);
  F.pronountab = () => tbl('개수에 따른 부정대명사', ['개수', '하나', '또 하나', '나머지'], [['둘', 'one', '—', 'the other'], ['셋 이상', 'one', 'another', 'the others (나머지 전부)'], ['정해지지 않은 여럿', 'some', '—', 'others (다른 일부)']]);

  F.verbprep = () => tbl('동사 + 전치사 짝', ['전치사', '짝 표현'], [['with', 'comply with, deal with, agree with, provide A with B, replace A with B'], ['on', 'depend on, rely on, focus on, congratulate A on B'], ['in', 'participate in, succeed in, specialize in, result in(결과)'], ['for', 'apply for, account for, wait for, look for'], ['of', 'consist of, inform A of B, remind A of B, approve of'], ['to', 'contribute to, refer to, respond to, object to -ing'], ['from', 'result from(원인), prevent A from -ing, differ from']]);
  F.adjprep = () => tbl('형용사·명사 + 전치사 짝', ['전치사', '짝 표현'], [['for', 'eligible for, responsible for, famous for, demand for'], ['of', 'aware of, capable of, in charge of, ahead of schedule'], ['with', 'familiar with, pleased with, satisfied with, in accordance with'], ['to', 'similar to, close to, access to, subject to'], ['in', 'interested in, interest in'], ['from', 'different from'], ['about / at', 'concerned about, good at']]);

  F.sijo = () => tbl('3장 × 2구 × 4음보 · ‖는 구가 나뉘는 곳 · 종장 첫 음보는 3글자', ['장', '1음보', '2음보 ‖', '3음보', '4음보'], [['초장', '이화에', '월백하고 ‖', '은한이', '삼경인 제'], ['중장', '일지', '춘심을 ‖', '자규야', '알랴마는'], ['종장', '<b class="hl">다정도</b><br><small>3글자</small>', '병인 양하여 ‖<br><small>5글자</small>', '잠 못 들어', '하노라']]);
  F.accel = () => tbl('속도계 바늘로 보는 가속도 — 바늘이 1초마다 +2씩 움직이면 가속도 2 m/s²', ['시간', '0초', '1초', '2초', '3초'], [['속도(바늘)', '0 m/s', '2 m/s', '4 m/s', '6 m/s'], ['1초 동안 바뀐 양', '', '+2', '+2', '+2']]);
  window.FIG = F;
})();
