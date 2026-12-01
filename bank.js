/* 다항식 노선도 — 문제 생성기 (2022 개정 공통수학1 Ⅰ. 다항식)
   모든 문제는 같은 틀에서 숫자만 바꿔 새로 만든다(확인 문제). 정답은 코드로 계산. */
(function (root) {
  'use strict';
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const NZ = (a, b) => { let v; do v = R(a, b); while (v === 0); return v; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ap = n => (n < 0 ? '(' + n + ')' : '' + n);          // 대입할 때 음수는 괄호
  const sg = n => (n < 0 ? '- ' + (-n) : '+ ' + n);          // "+ 3" / "- 3"

  // 항 목록 → 식 문자열. terms: [[계수, '문자부분'], ...]
  function T(terms) {
    let s = '';
    for (const [c, m] of terms) {
      if (c === 0) continue;
      const a = Math.abs(c), t = (m && a === 1 ? '' : '' + a) + m;
      s += s === '' ? (c < 0 ? '-' : '') + t : (c < 0 ? ' - ' : ' + ') + t;
    }
    return s || '0';
  }
  // 다항식(낮은 차수→높은 차수 배열)
  const trim = p => { p = p.map(c => c + 0); while (p.length > 1 && p[p.length - 1] === 0) p.pop(); return p; };
  const mono = (d, v = 'x') => (d === 0 ? '' : d === 1 ? v : v + '^' + d);
  const px = (p, v = 'x') => T(p.map((c, i) => [c, mono(i, v)]).reverse());
  const padd = (a, b) => { const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) r.push((a[i] || 0) + (b[i] || 0)); return trim(r); };
  const psc = (a, k) => trim(a.map(c => c * k));
  const psub = (a, b) => padd(a, psc(b, -1));
  const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return trim(r); };
  const ppow = (a, n) => { let r = [1]; for (let i = 0; i < n; i++) r = pmul(r, a); return r; };
  const pev = (a, x) => a.reduceRight((s, c) => s * x + c, 0);
  const peq = (a, b) => JSON.stringify(trim(a)) === JSON.stringify(trim(b));
  const deg = p => trim(p).length - 1;
  const L = r => [-r, 1];                                     // x - r
  const lin = r => (r === 0 ? 'x' : T([[1, 'x'], [-r, '']]));
  const linp = r => (r === 0 ? 'x' : '(' + lin(r) + ')');
  // 계산 과정 문자열: f(k) = ... = 값
  function evs(p, x) {
    const parts = [];
    for (let d = p.length - 1; d >= 0; d--) {
      const c = p[d]; if (c === 0) continue;
      if (d === 0) { parts.push('' + c); continue; }
      const cs = c === 1 ? '' : c === -1 ? '-' : c + '×';
      parts.push(cs + ap(x) + (d > 1 ? '^' + d : ''));
    }
    return parts.join(' + ').replace(/\+ -/g, '- ');
  }
  // 인수 문자열 (같은 근은 거듭제곱으로 묶음)
  function facs(roots, extra = []) {
    const cnt = {}; roots.forEach(r => { cnt[r] = (cnt[r] || 0) + 1; });
    const ks = Object.keys(cnt).map(Number).sort((a, b) => a - b);
    return ks.map(r => linp(r) + (cnt[r] > 1 ? '^' + cnt[r] : '')).join('') + extra.join('');
  }
  // 다항식 나눗셈 (나누는 식의 최고차항 계수 1) + 과정
  function pdiv(a, b) {
    let rem = trim(a); const q = Array(Math.max(1, deg(a) - deg(b) + 1)).fill(0), log = [];
    while (deg(rem) >= deg(b) && !(rem.length === 1 && rem[0] === 0)) {
      const d = deg(rem) - deg(b), c = rem[rem.length - 1] / b[b.length - 1];
      q[d] = c;
      const m = Array(d + 1).fill(0); m[d] = c;
      const sub = pmul(m, b), nr = psub(rem, sub);
      log.push('$' + T([[c, mono(d)]]) + '$를 몫에 쓰고, $' + T([[c, mono(d)]]) + '×(' + px(b) + ') = ' + px(sub) + '$를 빼면 $' + px(nr) + '$');
      rem = nr;
    }
    return { q: trim(q), r: rem, log };
  }
  // 조립제법 (계수: 높은 차수→낮은 차수)
  function syn(c, k) {
    const mid = [null], bot = [c[0]];
    for (let i = 1; i < c.length; i++) { mid[i] = bot[i - 1] * k; bot[i] = c[i] + mid[i]; }
    return { mid, bot };
  }
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };   // 인수분해 정답은 공통인수까지 끝까지 묶인 꼴만
  const hi = p => trim(p).slice().reverse();                  // 높은 차수부터
  const lo = c => trim(c.slice().reverse());

  // 객관식 만들기
  // ds의 각 항목은 값 또는 [값, '이 값이 나오는 실수'] — 이유가 있으면 해설 끝에 '② …' 줄로 붙어요(보기 순서대로)
  const CIRC = ['①', '②', '③', '④', '⑤'];
  function mc(c, ds, fill) {
    const set = [c], why = {};
    for (const d0 of ds) { const d = Array.isArray(d0) ? d0[0] : d0; if (d && !set.includes(d)) { set.push(d); if (Array.isArray(d0) && d0[1]) why[d] = d0[1]; } if (set.length === 4) break; }
    let g = 0;
    while (set.length < 4 && g++ < 80) { const d = fill && fill(); if (d && !set.includes(d)) set.push(d); }
    const sh = shuf(set), wy = sh.map((x, i) => why[x] ? CIRC[i] + ' ' + why[x] : null).filter(Boolean);
    return wy.length ? { t: 'mc', ch: sh, a: sh.indexOf(c), wy } : { t: 'mc', ch: sh, a: sh.indexOf(c) };
  }
  const withWy = p => { if (p && p.wy) { p.steps = (p.steps || []).concat(p.wy); delete p.wy; } return p; };
  const M = s => '$' + s + '$';
  const pfill = p => () => { const q = trim(p).slice(), i = R(0, q.length - 2 >= 0 ? q.length - 2 : 0); q[i] += pick([-2, -1, 1, 2]); return M(px(q)); };
  const pl = e => (e[0] === '-' ? '- ' + e.slice(1) : '+ ' + e);
  const num = a => ({ t: 'num', a });
  const xy = (a, b) => (a ? 'x' + (a > 1 ? '^' + a : '') : '') + (b ? 'y' + (b > 1 ? '^' + b : '') : '');

  // ───────────────────────── 개념 정의 ─────────────────────────
  const C = [];
  const add = (o) => C.push(o);

  /* A. 다항식의 연산 */
  add({ id: 'A1', line: 'A', name: '다항식의 정리', key: '차수는 가장 높은 차수의 항으로 정해요. 내림차순은 높은 차수부터 쓰는 것.', pre: [], gen: [
    () => {
      const ds = shuf([0, 1, 2, 3, 4, 5]).slice(0, R(3, 4)), top = Math.max(...ds);
      const ts = shuf(ds).map(d => [NZ(-6, 6), mono(d)]);
      return { q: '다항식 ' + M(T(ts)) + '의 차수는?', ...num(top), steps: [
        '차수는 **가장 높은 차수를 가진 항**의 차수예요. 쓰여 있는 순서와는 상관없어요.',
        '각 항의 차수: ' + ts.map(([c, m]) => M(T([[c, m]])) + ' → ' + (m === '' ? 0 : m === 'x' ? 1 : m.split('^')[1])).join(', '),
        '가장 높은 것은 ' + top + '이므로 답은 **' + top + '**']};
    },
    () => {
      const p = [NZ(-6, 6), NZ(-5, 5), NZ(-4, 4)], u = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)];
      const ts = []; [0, 1, 2].forEach(i => { ts.push([u[i], mono(i)]); if (p[i] - u[i] !== 0) ts.push([p[i] - u[i], mono(i)]); });
      const sh = shuf(ts);
      const d1 = M(T(p.map((c, i) => [c, mono(i)]))), d2 = M(px([p[0], p[1] - 2 * u[1], p[2]])), d3 = M(px([p[0] - 2 * u[0], p[1], p[2]]));
      const grp = [2, 1, 0].map(i => { const g = ts.filter(t => t[1] === mono(i)); return (i ? M(mono(i)) + '항' : '상수항') + ': ' + M(T(g) + ' = ' + T([[p[i], mono(i)]])); });
      return { q: M(T(sh)) + '를 동류항끼리 모아 ' + M('x') + '에 대한 **내림차순**으로 정리한 것은?', ...mc(M(px(p)), [[d1, '차수가 낮은 항부터 쓴 오름차순이에요'], [d2, '$x$항끼리 모을 때 한 항의 부호를 반대로 더한 식이에요'], [d3, '상수항끼리 모을 때 한 항의 부호를 반대로 더한 식이에요']], pfill(p)), steps: [
        '문자와 차수가 같은 항(동류항)끼리 모아요.', ...grp, '높은 차수부터 쓰면 ' + M(px(p)) + ' (반대 순서는 오름차순)']};
    },
    () => {
      let ts, my;
      do {
        ts = shuf([[R(0, 3), R(1, 3)], [R(0, 3), R(0, 3)], [R(1, 3), R(0, 2)], [R(0, 2), R(1, 3)]]).filter((t, i, a) => a.findIndex(s => s[0] === t[0] && s[1] === t[1]) === i);
        my = Math.max(...ts.map(t => t[1]));
      } while (ts.length < 3 || my === 0 || my === Math.max(...ts.map(t => t[0] + t[1])) || ts.some(t => t[0] + t[1] === 0));
      const tt = ts.map(t => [NZ(-5, 5), xy(t[0], t[1])]);
      return { q: '다항식 ' + M(T(tt)) + '은 ' + M('y') + '에 대하여 몇 차식인가?', ...num(my), steps: [
        M('y') + '에 대한 차수를 볼 때는 ' + M('x') + '를 숫자(상수)처럼 봐요.',
        '각 항의 ' + M('y') + ' 차수: ' + tt.map((t, i) => M(T([t])) + ' → ' + ts[i][1]).join(', '),
        '가장 높은 것은 ' + my + ' → **' + my + '차식** (전체 차수와 헷갈리지 않기!)']};
    },
    () => {
      const a = NZ(-5, 5), b = NZ(-5, 5), c = NZ(-4, 4), e = NZ(-5, 5), f = NZ(-6, 6);
      const ts = shuf([[c, 'x^2'], [a, 'xy^2'], [b, 'xy'], [e, 'y^3'], [f, '']]);
      const ans = M(T([[a, 'y^2'], [b, 'y']]));
      return { q: M(T(ts)) + '를 ' + M('x') + '에 대한 내림차순으로 정리할 때, ' + M('x') + '의 계수는?', ...mc(ans, [[M(T([[a, 'y^2'], [-b, 'y']])), '$xy$항 계수의 부호를 반대로 옮겼을 때예요'], [M(T([[a, 'y^2']])), '$xy^2$항만 묶고 $xy$항을 빠뜨렸을 때예요'], [M(T([[b, 'y^2'], [a, 'y']])), '두 계수에 붙는 $y$의 차수를 서로 바꿔 쓴 식이에요'], [M('' + (a + b)), '$y$를 떼고 숫자 계수만 더했을 때예요']], () => M(T([[a + pick([-1, 1]), 'y^2'], [b, 'y']]))), steps: [
        M('x') + '에 대해 정리할 땐 ' + M('y') + '는 숫자처럼 보고, ' + M('x') + '가 몇 번 곱해졌는지로 묶어요.',
        M('x^2') + '항: ' + M(T([[c, 'x^2']])) + ',  ' + M('x') + '항: ' + M(T([[a, 'xy^2'], [b, 'xy']]) + ' = (' + T([[a, 'y^2'], [b, 'y']]) + ')x'),
        M('x') + '가 없는 항: ' + M(T([[e, 'y^3'], [f, '']])),
        '따라서 ' + M('x') + '의 계수는 ' + ans]};
    }] });

  add({ id: 'A2', line: 'A', name: '덧셈과 뺄셈', key: '같은 차수끼리 계산해요. 빼기는 뒤 식의 **모든** 부호를 바꿔서 더하기.', pre: ['A1'], gen: [
    () => {
      let A, B; do { A = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)]; B = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)]; } while (A[2] + B[2] === 0 || A[2] === B[2]);
      const S = [A[0] + B[0], A[1] + B[1], A[2] + B[2]];
      return { q: M('A = ' + px(A)) + ', ' + M('B = ' + px(B)) + '일 때 ' + M('A + B') + '는?', ...mc(M(px(S)), [[M(px(psub(A, B))), '$A + B$ 대신 $A - B$를 계산했을 때예요'], [M(px([S[0], A[1] - B[1], S[2]])), '$x$의 계수를 더하지 않고 뺐을 때예요'], [M(px([A[0] - B[0], S[1], S[2]])), '상수항을 더하지 않고 뺐을 때예요']], pfill(S)), steps: [
        '같은 차수끼리 더해요.',
        M('x^2') + ': ' + M(A[2] + ' + ' + ap(B[2]) + ' = ' + (A[2] + B[2])) + ',  ' + M('x') + ': ' + M(A[1] + ' + ' + ap(B[1]) + ' = ' + (A[1] + B[1])) + ',  상수: ' + M(A[0] + ' + ' + ap(B[0]) + ' = ' + (A[0] + B[0])),
        '답: ' + M(px(S))]};
    },
    () => {
      let A, B; do { A = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)]; B = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)]; } while (A[2] === B[2] || A[2] + B[2] === 0);
      const D = psub(A, B);
      return { q: M('A = ' + px(A)) + ', ' + M('B = ' + px(B)) + '일 때 ' + M('A - B') + '는?', ...mc(M(px(D)), [[M(px([A[0] + B[0], A[1] + B[1], A[2] - B[2]])), '빼기에서 뒤 식의 첫 항만 부호를 바꿨을 때예요'], [M(px(padd(A, B))), '빼기에서 뒤 식의 부호를 바꾸지 않고 더했을 때예요'], [M(px(psub(B, A))), '순서를 바꿔 $B - A$를 계산한 식이에요']], pfill(D)), steps: [
        M('A - B') + '는 ' + M('B') + '의 **모든 항**의 부호를 바꿔서 더하는 것.',
        M('-B = ' + px(psc(B, -1))) + '  ← 첫 항만 바꾸는 실수가 가장 많아요',
        M('A + (-B) = ' + px(D))]};
    },
    () => {
      const A = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)], B = [NZ(-5, 5), NZ(-5, 5), NZ(-3, 3)], k = R(2, 3), d = R(0, 1);
      const v = A[d] - k * B[d], nm = d === 1 ? M('x') + '의 계수' : '상수항';
      return { q: M('A = ' + px(A)) + ', ' + M('B = ' + px(B)) + '일 때, ' + M('A - ' + k + 'B') + '를 정리한 식의 ' + nm + (d === 1 ? '는?' : '은?'), ...num(v), steps: [
        '필요한 항만 계산하면 돼요. ' + nm + '만 보면:',
        M('A') + '의 ' + nm + ' ' + A[d] + ', ' + M('B') + '의 ' + nm + ' ' + B[d],
        M(A[d] + ' - ' + k + '×' + ap(B[d]) + ' = ' + v)]};
    },
    () => {
      const A = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)], B = [NZ(-6, 6), NZ(-6, 6), NZ(-4, 4)], f = R(0, 1);
      const X = f ? psub(A, B) : psub(B, A), eq = f ? M('A - X = B') : M('X + A = B'), sol = f ? M('X = A - B') : M('X = B - A');
      return { q: M('A = ' + px(A)) + ', ' + M('B = ' + px(B)) + '일 때, ' + eq + '를 만족하는 다항식 ' + M('X') + '는?', ...mc(M(px(X)), [[M(px(psc(X, -1))), '$X$를 구할 때 빼는 순서를 거꾸로 해서 부호가 모두 반대예요'], [M(px(padd(A, B))), '이항할 때 부호를 바꾸지 않아 $A + B$가 된 경우예요'], M(px(psub(X, psc(B, 2))))], pfill(X)), steps: [
        '방정식처럼 ' + M('X') + '만 한쪽에 남겨요: ' + sol,
        '빼는 식은 모든 부호를 바꿔서 더하기',
        M('X = ' + px(X))]};
    }] });

  add({ id: 'A3', line: 'A', name: '다항식의 곱셈', key: '앞의 각 항 × 뒤의 모든 항, 그다음 동류항 정리. 특정 항만 필요하면 그 항이 나오는 짝만 찾기.', pre: ['A1'], gen: [
    () => {
      const a = NZ(-4, 4), B = [NZ(-5, 5), NZ(-4, 4), 1], P = pmul([a, 1], B);
      return { q: M('(x ' + sg(a) + ')(' + px(B) + ')') + '를 전개하면?', ...mc(M(px(P)), [[M(px(pmul([-a, 1], B))), '앞 괄호의 상수항 ' + a + '의 부호를 반대로 곱했을 때예요'], [M(px([P[0], P[1], B[1], 1])), '$x^2$항에서 ' + a + '×$x^2$ 짝을 빠뜨렸을 때예요'], [M(px([P[0], B[0], P[2], 1])), '$x$항에서 ' + a + '×(' + M(T([[B[1], 'x']])) + ') 짝을 빠뜨렸을 때예요']], pfill(P)), steps: [
        '분배법칙: 앞 괄호의 각 항을 뒤 괄호의 모든 항에 곱해요.',
        M('x×(' + px(B) + ') = ' + px(pmul([0, 1], B))),
        M(a + '×(' + px(B) + ') = ' + px(psc(B, a))),
        '동류항을 모으면 ' + M(px(P))]};
    },
    () => {
      const p = R(2, 4), q = NZ(-5, 5), b = NZ(-5, 5), c = NZ(-5, 5), v = p * b + q;
      return { q: M('(' + px([q, p]) + ')(' + px([c, b, 1]) + ')') + '를 전개한 식에서 ' + M('x^2') + '의 계수는?', ...num(v), steps: [
        '전부 전개할 필요 없어요. ' + M('x^2') + '이 나오는 짝만 찾아요.',
        M(p + 'x × ' + T([[b, 'x']]) + ' = ' + T([[p * b, 'x^2']])) + ',  ' + M(q + ' × x^2 = ' + T([[q, 'x^2']])),
        '더하면 ' + M(p * b + ' + ' + ap(q) + ' = ' + v)]};
    },
    () => {
      const a = NZ(-4, 4), b = NZ(-5, 5), c = NZ(-4, 4), k = a * c + b;
      return { q: M('(x^2 + ax ' + sg(b) + ')(x ' + sg(c) + ')') + '를 전개한 식에서 ' + M('x') + '의 계수가 ' + k + '일 때, 상수 ' + M('a') + '의 값은?', ...num(a), steps: [
        M('x') + '항이 나오는 짝: ' + M('ax × ' + c) + ', ' + M(b + ' × x'),
        M('x') + '의 계수: ' + M(c + 'a ' + sg(b) + ' = ' + k),
        M(c + 'a = ' + (k - b)) + ' → ' + M('a = ' + a)]};
    },
    () => {
      const a = NZ(-4, 4), b = NZ(-4, 4), c = NZ(-4, 4), v = (a + b + c) + a * b * c;
      return { q: M('(x ' + sg(a) + ')(x ' + sg(b) + ')(x ' + sg(c) + ')') + '를 전개한 식에서 ' + M('x^2') + '의 계수와 상수항의 합은?', ...num(v), steps: [
        '세 괄호에서 하나씩 골라 곱한다고 생각해요.',
        M('x^2') + ': 두 괄호에서 ' + M('x') + ', 한 괄호에서 숫자 → ' + M(a + ' + ' + ap(b) + ' + ' + ap(c) + ' = ' + (a + b + c)),
        '상수항: 세 괄호 모두 숫자 → ' + M(ap(a) + '×' + ap(b) + '×' + ap(c) + ' = ' + a * b * c),
        '합: ' + M((a + b + c) + ' + ' + ap(a * b * c) + ' = ' + v)]};
    }] });

  add({ id: 'A4', line: 'A', name: '기본 곱셈공식', key: '$(A+B)^2 = A^2 + 2AB + B^2$,  $(A+B)(A-B) = A^2 - B^2$', pre: ['A3'], gen: [
    () => {
      const a = NZ(-6, 6), P = ppow([a, 1], 2);
      return { q: M('(x ' + sg(a) + ')^2') + '을 전개하면?', ...mc(M(px(P)), [[M(px([a * a, 0, 1])), '가운데 $2AB$항을 빠뜨렸을 때예요'], [M(px([a * a, a, 1])), '가운데 항에 2를 곱하지 않았을 때예요'], [M(px([a * a, -2 * a, 1])), '가운데 항의 부호를 반대로 썼을 때예요']], pfill(P)), steps: [
        '공식: ' + M('(A+B)^2 = A^2 + 2AB + B^2') + '  (가운데 ' + M('2AB') + '를 빠뜨리기 쉬워요)',
        M('A = x') + ', ' + M('B = ' + a) + ' → ' + M('x^2 + 2×x×' + ap(a) + ' + ' + ap(a) + '^2'),
        '= ' + M(px(P))]};
    },
    () => {
      const p = R(1, 3), r = R(1, 3), q = NZ(-5, 5), s = NZ(-5, 5), P = pmul([q, p], [s, r]);
      return { q: M('(' + px([q, p]) + ')(' + px([s, r]) + ')') + '를 전개하면?', ...mc(M(px(P)), [[M(px([q * s, p * s, p * r])), '$x$의 계수에서 $ad + bc$ 중 $bc$를 빠뜨렸을 때예요'], [M(px([q * s, p * s - q * r, p * r])), '$x$의 계수를 $ad + bc$가 아니라 $ad - bc$로 계산했을 때예요'], [M(px([-q * s, P[1], p * r])), '상수항 $bd$의 부호를 잘못 곱했을 때예요']], pfill(P)), steps: [
        '공식: ' + M('(ax+b)(cx+d) = acx^2 + (ad+bc)x + bd'),
        M('x^2') + ': ' + M(p + '×' + r + ' = ' + p * r) + ',  ' + M('x') + ': ' + M(p + '×' + ap(s) + ' + ' + ap(q) + '×' + r + ' = ' + P[1]) + ',  상수: ' + M(ap(q) + '×' + ap(s) + ' = ' + q * s),
        '답: ' + M(px(P))]};
    },
    () => {
      const a = R(1, 5), b = R(1, 5), P = [a * a + b * b, -2 * a];
      return { q: M('(x - ' + a + ')^2 - (x + ' + b + ')(x - ' + b + ')') + '를 간단히 하면?', ...mc(M(px(P)), [[M(px([a * a - b * b, -2 * a])), '뒤 식을 뺄 때 $-' + b * b + '$의 부호를 바꾸지 않았을 때예요'], [M(px([a * a + b * b, 2 * a])), '$(x - ' + a + ')^2$의 가운데 항 부호를 +로 썼을 때예요'], [M(px([a * a + b * b, -a])), '$(x - ' + a + ')^2$의 가운데 항에 2를 곱하지 않았을 때예요']], pfill(P)), steps: [
        '각각 전개: ' + M('(x - ' + a + ')^2 = ' + px([a * a, -2 * a, 1])) + ',  ' + M('(x + ' + b + ')(x - ' + b + ') = ' + px([-b * b, 0, 1])),
        '빼기는 괄호째로: ' + M('(' + px([a * a, -2 * a, 1]) + ') - (' + px([-b * b, 0, 1]) + ')'),
        M('x^2') + '은 지워지고 ' + M(px(P))]};
    },
    () => {
      const p = R(1, 4), q = R(1, 4), s = pick([1, -1]);
      const ans = M(T([[p * p, 'a^2'], [2 * p * q * s, 'ab'], [q * q, 'b^2']]));
      return { q: M('(' + T([[p, 'a'], [s * q, 'b']]) + ')^2') + '을 전개하면?', ...mc(ans, [[M(T([[p * p, 'a^2'], [q * q, 'b^2']])), '가운데 $2AB$항을 빠뜨렸을 때예요'], [M(T([[p * p, 'a^2'], [p * q * s, 'ab'], [q * q, 'b^2']])), '가운데 항에 2를 곱하지 않았을 때예요'], [M(T([[p * p, 'a^2'], [2 * p * q * s, 'ab'], [-q * q, 'b^2']])), '$B^2$을 음수로 썼을 때예요 (제곱은 항상 +)'], [M(T([[p * p, 'a^2'], [-2 * p * q * s, 'ab'], [q * q, 'b^2']])), '가운데 항의 부호를 반대로 썼을 때예요']], null), steps: [
        '공식 ' + M('(A+B)^2 = A^2 + 2AB + B^2') + '에서 ' + M('A = ' + T([[p, 'a']])) + ', ' + M('B = ' + T([[s * q, 'b']])),
        M('A^2 = ' + T([[p * p, 'a^2']])) + ',  ' + M('2AB = ' + T([[2 * p * q * s, 'ab']])) + ',  ' + M('B^2 = ' + T([[q * q, 'b^2']])) + '  (제곱은 항상 +)',
        '답: ' + ans]};
    }] });

  add({ id: 'A5', line: 'A', name: '고1 곱셈공식', key: '$(A+B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$,  $(A+B)(A^2-AB+B^2) = A^3+B^3$,  $(A+B+C)^2 = A^2+B^2+C^2+2AB+2BC+2CA$', pre: ['A4'], gen: [
    () => {
      const a = R(1, 3), P = ppow([a, 1], 3);
      return { q: M('(x + ' + a + ')^3') + '을 전개하면?', ...mc(M(px(P)), [[M(px([a ** 3, 0, 0, 1])), '$A^3 + B^3$만 쓰고 가운데 두 항을 빠뜨렸을 때예요'], [M(px([a ** 3, a * a, a, 1])), '가운데 두 항에 3을 곱하지 않았을 때예요'], [M(px([a ** 3, 3 * a, 3 * a, 1])), '$3AB^2$에서 $B$를 제곱하지 않았을 때예요']], pfill(P)), steps: [
        '공식: ' + M('(A+B)^3 = A^3 + 3A^2B + 3AB^2 + B^3') + '  (계수 1, 3, 3, 1)',
        M('x^3 + 3×x^2×' + a + ' + 3×x×' + a + '^2 + ' + a + '^3'),
        '= ' + M(px(P))]};
    },
    () => {
      const a = R(1, 3), p = pick([1, 1, 2]), P = ppow([-a, p], 3);
      const allp = P.map(Math.abs);
      return { q: M('(' + px([-a, p]) + ')^3') + '을 전개하면?', ...mc(M(px(P)), [[M(px(allp)), '$(A - B)^3$인데 부호를 번갈아 쓰지 않고 모두 +로 썼을 때예요'], [M(px([-(a ** 3), 0, 0, p ** 3])), '$A^3 - B^3$만 쓰고 가운데 두 항을 빠뜨렸을 때예요'], [M(px([P[0], -allp[1], P[2], P[3]])), '$3AB^2$항의 부호를 −로 썼을 때예요 (+, −, +, − 순서)']], pfill(P)), steps: [
        '빼기 공식: ' + M('(A-B)^3 = A^3 - 3A^2B + 3AB^2 - B^3') + '  (부호가 +, −, +, − 번갈아)',
        M('A = ' + T([[p, 'x']])) + ', ' + M('B = ' + a) + ': ' + M('A^3 = ' + T([[p ** 3, 'x^3']])) + ', ' + M('3A^2B = ' + T([[3 * p * p * a, 'x^2']])) + ', ' + M('3AB^2 = ' + T([[3 * p * a * a, 'x']])) + ', ' + M('B^3 = ' + a ** 3),
        '= ' + M(px(P))]};
    },
    () => {
      const a = R(1, 4), s = pick([1, -1]), P = [s * a ** 3, 0, 0, 1];
      const qq = s > 0 ? '(x + ' + a + ')(' + px([a * a, -a, 1]) + ')' : '(x - ' + a + ')(' + px([a * a, a, 1]) + ')';
      return { q: M(qq) + '를 전개하면?', ...mc(M(px(P)), [[M(px([-s * a ** 3, 0, 0, 1])), '세제곱의 합과 차 공식을 바꿔 적용했을 때예요'], [M(px(ppow([s * a, 1], 3))), '$(A ± B)^3$ 전개 공식과 헷갈렸을 때예요'], [M(px([s * a * a, 0, 0, 1])), '상수항을 $B^3$이 아니라 $B^2$으로 계산했을 때예요']], pfill(P)), steps: [
        '괄호 안이 "제곱, 곱(부호 반대), 제곱" 꼴이면 세제곱 공식이에요: ' + M('(A ± B)(A^2 ∓ AB + B^2) = A^3 ± B^3'),
        '직접 전개해도 가운데 항들이 서로 지워져요.',
        '답: ' + M(px(P))]};
    },
    () => {
      const p = NZ(-3, 3), q = NZ(-4, 4), w = R(0, 2);
      const nm = [M('xy'), M('x'), M('y')][w], v = [2 * p, 2 * q, 2 * p * q][w];
      return { q: M('(x ' + (p === 1 ? '+ y' : p === -1 ? '- y' : sg(p) + 'y') + ' ' + sg(q) + ')^2') + '을 전개한 식에서 ' + nm + '의 계수는?', ...num(v), steps: [
        '공식: ' + M('(A+B+C)^2 = A^2 + B^2 + C^2 + 2AB + 2BC + 2CA'),
        M('A = x') + ', ' + M('B = ' + T([[p, 'y']])) + ', ' + M('C = ' + q),
        nm + '항은 ' + ['$2AB$', '$2CA$', '$2BC$'][w] + ' → ' + M('2×' + [ap(p), ap(q), ap(p) + '×' + ap(q)][w] + ' = ' + v)]};
    }] });

  add({ id: 'A6', line: 'A', name: '곱셈공식의 변형', key: '$a^2+b^2 = (a+b)^2 - 2ab$,  $a^3+b^3 = (a+b)^3 - 3ab(a+b)$', pre: ['A5'], gen: [
    () => {
      const s = R(2, 7), p = R(-5, 8), v = s * s - 2 * p;
      return { q: M('a + b = ' + s) + ', ' + M('ab = ' + p) + '일 때, ' + M('a^2 + b^2') + '의 값은?', ...num(v), steps: [
        M('(a+b)^2 = a^2 + 2ab + b^2') + '이니까 ' + M('a^2 + b^2 = (a+b)^2 - 2ab'),
        M(s + '^2 - 2×' + ap(p) + ' = ' + s * s + ' ' + sg(-2 * p)),
        '= ' + v]};
    },
    () => {
      const d = R(1, 6), p = R(-4, 8), w = R(0, 1), v = w ? d * d + 4 * p : d * d + 2 * p;
      return { q: M('a - b = ' + d) + ', ' + M('ab = ' + p) + '일 때, ' + (w ? M('(a + b)^2') : M('a^2 + b^2')) + '의 값은?', ...num(v), steps: w ? [
        M('(a+b)^2') + '와 ' + M('(a-b)^2') + '는 가운데 항만 달라요: ' + M('(a+b)^2 = (a-b)^2 + 4ab'),
        M(d + '^2 + 4×' + ap(p)), '= ' + v] : [
        M('(a-b)^2 = a^2 - 2ab + b^2') + '이니까 ' + M('a^2 + b^2 = (a-b)^2 + 2ab'),
        M(d + '^2 + 2×' + ap(p)), '= ' + v]};
    },
    () => {
      const s = R(1, 5), p = R(-4, 6), v = s ** 3 - 3 * p * s;
      return { q: M('a + b = ' + s) + ', ' + M('ab = ' + p) + '일 때, ' + M('a^3 + b^3') + '의 값은?', ...num(v), steps: [
        M('(a+b)^3 = a^3 + b^3 + 3ab(a+b)') + ' 이므로 ' + M('a^3 + b^3 = (a+b)^3 - 3ab(a+b)'),
        M(s + '^3 - 3×' + ap(p) + '×' + s + ' = ' + s ** 3 + ' ' + sg(-3 * p * s)),
        '= ' + v]};
    },
    () => {
      if (R(0, 1)) {
        const t = R(2, 5), v = t ** 3 - 3 * t;
        return { q: M('x + \\frac{1}{x} = ' + t) + '일 때, ' + M('x^3 + \\frac{1}{x^3}') + '의 값은?', ...num(v), steps: [
          M('a = x') + ', ' + M('b = \\frac{1}{x}') + '로 보면 ' + M('ab = 1') + '이에요.',
          M('x^3 + \\frac{1}{x^3} = (x + \\frac{1}{x})^3 - 3(x + \\frac{1}{x})'),
          M(t + '^3 - 3×' + t + ' = ' + v)]};
      }
      const s = R(1, 6), m = R(-5, Math.floor(s * s / 3)), v = s * s - 2 * m;   // 실수 a, b, c가 존재하려면 s² ≥ 3m
      return { q: M('a + b + c = ' + s) + ', ' + M('ab + bc + ca = ' + m) + '일 때, ' + M('a^2 + b^2 + c^2') + '의 값은?', ...num(v), steps: [
        M('(a+b+c)^2 = a^2 + b^2 + c^2 + 2(ab+bc+ca)'),
        '그래서 ' + M('a^2 + b^2 + c^2 = (a+b+c)^2 - 2(ab+bc+ca)'),
        M(s + '^2 - 2×' + ap(m) + ' = ' + v)]};
    }] });

  add({ id: 'A7', line: 'A', name: '다항식의 나눗셈', key: '$f(x) = (나누는 식)×(몫) + (나머지)$, 나머지의 차수 < 나누는 식의 차수', pre: ['A3'], gen: [
    () => {
      const k = NZ(-4, 4), m = NZ(-5, 5), r = NZ(-6, 6), f = padd(pmul(L(k), [m, 1]), [r]);
      const w = pdiv(f, [k, 1]), opt = (q, rr) => '몫 ' + M(px(q)) + ', 나머지 ' + M('' + rr);
      return { q: M(px(f)) + '를 ' + M(lin(k)) + '로 나눈 몫과 나머지는?', ...mc(opt([m, 1], r), [[opt(w.q, w.r[0]), '나누는 식의 부호를 반대로 보고 ' + M(lin(-k)) + '로 나눴을 때예요'], [opt([m - 2 * k, 1], r - 2 * k * k), '첫 번째 빼기에서 $x$항을 빼지 않고 더했을 때예요'], [opt([m, 1], r - 2 * k * m), '두 번째 빼기에서 상수항을 빼지 않고 더했을 때예요'], opt([m, 1], r + k), opt([m + 2 * k, 1], r)], () => opt([m + NZ(-2, 2), 1], r)), steps: [
        '최고차항끼리 나눠서 몫을 한 칸씩 정해요.', ...pdiv(f, L(k)).log, '몫 ' + M(px([m, 1])) + ', 나머지 ' + M('' + r)]};
    },
    () => {
      const f = [NZ(-5, 5), NZ(-5, 5), NZ(-4, 4), 1], k = NZ(-3, 3), w = pdiv(f, L(k));
      return { q: M(px(f)) + '를 ' + M(lin(k)) + '로 나눈 나머지는?', ...num(w.r[0]), steps: [
        ...w.log, '나머지: ' + w.r[0], '팁: 나머지만 필요하면 B선의 "나머지정리"로 훨씬 빨리 구할 수 있어요.']};
    },
    () => {
      const p = NZ(-3, 3), q = NZ(-4, 4), m = NZ(-4, 4), u = NZ(-5, 5), v = NZ(-5, 5);
      const B = [q, p, 1], f = padd(pmul(B, [m, 1]), [v, u]), w = pdiv(f, B);
      return { q: M(px(f)) + '를 ' + M(px(B)) + '로 나눈 나머지는?', ...mc(M(px([v, u])), [[M(px([u, v])), '나머지의 $x$의 계수와 상수항을 바꿔 쓴 식이에요'], [M(px([v + 2 * q * m, u])), '두 번째 빼기에서 상수항을 빼지 않고 더했을 때예요'], [M(px([v, u + 2 * q])), '첫 번째 빼기에서 $x$항을 빼지 않고 더했을 때예요'], [M(px([v - 2 * p * q, u - 2 * p * p])), '첫 번째 빼기에서 $x^2$항을 빼지 않고 더했을 때예요'], M(px([-v, u])), M(px([v, -u]))],() => M(px([v + NZ(-3, 3), u]))), steps: [
        '이차식으로 나누면 나머지는 일차 이하예요.', ...w.log, '나머지: ' + M(px(w.r))]};
    },
    () => {
      const B = pick([[1, 0, 1], [-1, 0, 1], [NZ(-3, 3), NZ(-3, 3), 1]]), Q = [NZ(-4, 4), 1], Rm = [NZ(-5, 5), NZ(-4, 4)];
      const BQ = pmul(B, Q), f = padd(BQ, Rm);
      return { q: '다항식 ' + M('f(x)') + '를 ' + M(px(B)) + '로 나누었을 때 몫이 ' + M(px(Q)) + ', 나머지가 ' + M(px(Rm)) + '이다. ' + M('f(x)') + '는?', ...mc(M(px(f)), [[M(px(BQ)), '(나누는 식)×(몫)만 계산하고 나머지를 더하지 않았을 때예요'], [M(px(psub(BQ, Rm))), '나머지를 더하지 않고 뺐을 때예요'], [M(px(padd(pmul(B, [-Q[0], 1]), Rm))), '몫의 상수항 부호를 반대로 곱했을 때예요']], pfill(f)), steps: [
        '나눗셈 관계식: ' + M('f(x) = (나누는 식)×(몫) + 나머지'),
        M('(' + px(B) + ')(' + px(Q) + ') = ' + px(BQ)),
        '나머지를 더하면 ' + M(px(f))]};
    }] });

  /* B. 나머지정리 */
  add({ id: 'B1', line: 'B', name: '항등식과 계수비교법', key: '항등식은 $x$에 무엇을 넣어도 성립 → 양변의 같은 차수 계수가 같아요.', pre: ['A3'], gen: [
    () => {
      const p = NZ(-5, 5), q = NZ(-5, 5), r = NZ(-5, 5);
      return { q: M('(a ' + sg(-p) + ')x^2 + (b ' + sg(q) + ')x + c ' + sg(-r) + ' = 0') + '이 ' + M('x') + '에 대한 항등식일 때, ' + M('a + b + c') + '의 값은?', ...num(p - q + r), steps: [
        M('x') + '에 어떤 값을 넣어도 0이 되려면 **모든 계수가 0**이어야 해요.',
        M('a ' + sg(-p) + ' = 0') + ' → ' + M('a = ' + p) + ',  ' + M('b ' + sg(q) + ' = 0') + ' → ' + M('b = ' + (-q)) + ',  ' + M('c ' + sg(-r) + ' = 0') + ' → ' + M('c = ' + r),
        M('a + b + c = ' + (p - q + r))]};
    },
    () => {
      const p = NZ(-5, 5), b = NZ(-5, 5), c = p * b, a = p + b;
      return { q: M('x^2 + ax ' + sg(c) + ' = (x ' + sg(p) + ')(x + b)') + '가 ' + M('x') + '에 대한 항등식일 때, ' + M('a + b') + '의 값은?', ...num(a + b), steps: [
        '오른쪽을 전개: ' + M('x^2 + (' + p + ' + b)x + ' + ap(p) + 'b'),
        '상수항 비교: ' + M(ap(p) + 'b = ' + c) + ' → ' + M('b = ' + b),
        M('x') + '의 계수 비교: ' + M('a = ' + p + ' + ' + ap(b) + ' = ' + a) + ' → ' + M('a + b = ' + (a + b))]};
    },
    () => {
      const h = R(1, 2), a = NZ(-3, 3), b = NZ(-5, 5), c = NZ(-5, 5);
      const rhs = padd(padd(psc(ppow(L(h), 2), a), psc(L(h), b)), [c]);
      return { q: M('a(x - ' + h + ')^2 + b(x - ' + h + ') + c = ' + px(rhs)) + '가 ' + M('x') + '에 대한 항등식일 때, ' + M('a + b + c') + '의 값은?', ...num(a + b + c), steps: [
        '왼쪽 전개: ' + M('ax^2 + (' + (-2 * h) + 'a + b)x + (' + h * h + 'a - ' + (h === 1 ? '' : h) + 'b + c)'),
        M('x^2') + ': ' + M('a = ' + a) + ',  ' + M('x') + ': ' + M((-2 * h) + 'a + b = ' + rhs[1]) + ' → ' + M('b = ' + b) + ',  상수: ' + M('c = ' + c),
        M('a + b + c = ' + (a + b + c)) + '.  지름길: ' + M('x = ' + (h + 1)) + '을 넣으면 왼쪽이 바로 ' + M('a+b+c') + ' → 오른쪽 ' + M(evs(rhs, h + 1) + ' = ' + pev(rhs, h + 1))]};
    },
    () => {
      let x0, y0, m; do { x0 = NZ(-4, 4); y0 = NZ(-4, 4); m = R(1, 3); } while (x0 + y0 === 0);
      const s = x0 + y0, t = x0 - m * y0;
      return { q: M('(k + 1)x + (k - ' + m + ')y = ' + T([[s, 'k'], [t, '']])) + '가 ' + M('k') + '의 값에 관계없이 항상 성립할 때, ' + M('xy') + '의 값은?', ...num(x0 * y0), steps: [
        M('k') + '에 대한 항등식이에요. ' + M('k') + '가 있는 것끼리 묶어요:',
        M('k(' + T([[1, 'x'], [1, 'y'], [-s, '']]) + ') + (' + T([[1, 'x'], [-m, 'y'], [-t, '']]) + ') = 0'),
        M('k') + '에 관계없이 성립 → 두 괄호 모두 0: ' + M('x + y = ' + s) + ', ' + M(T([[1, 'x'], [-m, 'y']]) + ' = ' + t),
        '연립하면 ' + M('x = ' + x0) + ', ' + M('y = ' + y0) + ' → ' + M('xy = ' + x0 * y0)]};
    }] });

  add({ id: 'B2', line: 'B', name: '수치대입법', key: '항등식은 아무 $x$나 넣어도 돼요 → 지우고 싶은 항이 0이 되는 $x$를 넣기.', pre: ['B1'], gen: [
    () => {
      let p, q; do { p = NZ(-3, 3); q = NZ(-3, 3); } while (p === q);
      const a = NZ(-3, 3), b = NZ(-4, 4), c = NZ(-6, 6), f = padd(padd(psc(pmul(L(p), L(q)), a), psc(L(p), b)), [c]);
      return { q: M(px(f) + ' = a' + linp(p) + linp(q) + ' + b' + linp(p) + ' + c') + '가 항등식일 때, ' + M('c') + '의 값은?', ...num(c), steps: [
        M('a') + '와 ' + M('b') + '가 있는 항에는 모두 ' + linp(p).replace(/.*/, s => M(s)) + '가 있어요.',
        M('x = ' + p) + '를 넣으면 그 항들이 모두 0 → 오른쪽은 ' + M('c'),
        '왼쪽: ' + M(evs(f, p) + ' = ' + c) + ' → ' + M('c = ' + c)]};
    },
    () => {
      let p, q; do { p = NZ(-3, 3); q = NZ(-3, 3); } while (p === q);
      const a = NZ(-3, 3), b = NZ(-4, 4), c = NZ(-6, 6), f = padd(padd(psc(pmul(L(p), L(q)), a), psc(L(p), b)), [c]);
      return { q: M(px(f) + ' = a' + linp(p) + linp(q) + ' + b' + linp(p) + ' + c') + '가 항등식일 때, ' + M('b') + '의 값은?', ...num(b), steps: [
        '먼저 ' + M('x = ' + p) + ': ' + M('c = ' + pev(f, p)),
        '다음 ' + M('x = ' + q) + '를 넣으면 ' + M('a') + '항이 사라져요: ' + M(pev(f, q) + ' = b×' + ap(q - p) + ' + ' + ap(c)),
        M(ap(q - p) + 'b = ' + (pev(f, q) - c)) + ' → ' + M('b = ' + b)]};
    },
    () => {
      const [p, q] = pick([[1, 1], [2, -1], [1, -2], [2, 1], [1, 2]]), n = R(3, 5), w = R(0, 1);
      const v = w ? (q - p) ** n : (p + q) ** n, sum = w ? 'a_0 - a_1 + a_2 - \\cdots ' + (n % 2 ? '- ' : '+ ') + 'a_' + n : 'a_0 + a_1 + a_2 + \\cdots + a_' + n;
      return { q: M('(' + px([q, p]) + ')^' + n + ' = a_0 + a_1x + a_2x^2 + \\cdots + a_' + n + 'x^' + n) + '일 때, ' + M(sum) + '의 값은?', ...num(v), steps: [
        w ? M('x = -1') + '을 넣으면 ' + M('x') + '의 거듭제곱이 ' + M('1, -1, 1, -1, \\cdots') + ' → 부호가 번갈아요.' : M('x = 1') + '을 넣으면 ' + M('x') + '의 거듭제곱이 전부 1 → 계수의 합이 나와요.',
        '왼쪽: ' + M('(' + p + '×' + ap(w ? -1 : 1) + ' + ' + ap(q) + ')^' + n + ' = ' + ap(w ? q - p : p + q) + '^' + n),
        '= ' + v]};
    },
    () => {
      const [p, q] = pick([[1, 1], [2, -1], [1, -2], [2, 1], [1, 2], [1, -1]]), n = pick([4, 5]), w = R(0, 1);
      const f1 = (p + q) ** n, fm = (q - p) ** n, v = w ? (f1 - fm) / 2 : (f1 + fm) / 2;
      const ask = w ? 'a_1 + a_3 + ' + (n === 5 ? 'a_5' : '\\cdots') : 'a_0 + a_2 + a_4';
      return { q: M('(' + px([q, p]) + ')^' + n + ' = a_0 + a_1x + \\cdots + a_' + n + 'x^' + n) + '일 때, ' + M(w ? 'a_1 + a_3' + (n === 5 ? ' + a_5' : '') : 'a_0 + a_2 + a_4') + '의 값은?', ...num(v), steps: [
        M('x = 1') + ': ' + M('a_0 + a_1 + a_2 + \\cdots = ' + f1) + ',  ' + M('x = -1') + ': ' + M('a_0 - a_1 + a_2 - \\cdots = ' + fm),
        w ? '두 식을 **빼면** 짝수 번째가 지워지고 홀수 번째의 2배가 남아요.' : '두 식을 **더하면** 홀수 번째가 지워지고 짝수 번째의 2배가 남아요.',
        M('(' + f1 + (w ? ' - ' : ' + ') + ap(fm) + ') ÷ 2 = ' + v)]};
    }] });

  add({ id: 'B3', line: 'B', name: '나머지정리', key: '$f(x)$를 $x-a$로 나눈 나머지 $= f(a)$', pre: ['A7', 'B2'], gen: [
    () => {
      const f = [NZ(-6, 6), NZ(-5, 5), NZ(-4, 4), R(1, 2)], k = NZ(-3, 3), v = pev(f, k);
      return { q: M('f(x) = ' + px(f)) + '를 ' + M(lin(k)) + '로 나눈 나머지는?', ...num(v), steps: [
        M('f(x) = ' + linp(k) + 'Q(x) + R') + '에서 ' + M('x = ' + k) + '을 넣으면 앞부분이 0',
        '그래서 나머지 ' + M('R = f(' + k + ')'),
        M('f(' + k + ') = ' + evs(f, k) + ' = ' + v)]};
    },
    () => {
      const f = [NZ(-5, 5), NZ(-4, 4), NZ(-3, 3), 1], a = R(2, 3), t = NZ(-2, 3), v = pev(f, t), dv = T([[a, 'x'], [-a * t, '']]);
      return { q: M('f(x) = ' + px(f)) + '를 ' + M(dv) + '로 나눈 나머지는?', ...num(v), steps: [
        '나누는 식이 0이 되는 ' + M('x') + '를 찾아요: ' + M(dv + ' = 0') + ' → ' + M('x = ' + t),
        '나머지 = ' + M('f(' + t + ')'),
        M(evs(f, t) + ' = ' + v)]};
    },
    () => {
      const a = NZ(-4, 4), c1 = NZ(-5, 5), c0 = NZ(-5, 5), k = NZ(-2, 2), f = [c0, c1, a, 1], r = pev(f, k);
      const rest = k ** 3 + c1 * k + c0;
      return { q: M('f(x) = x^3 + ax^2 ' + (c1 === 1 ? '+ x' : c1 === -1 ? '- x' : sg(c1) + 'x') + ' ' + sg(c0)) + '를 ' + M(lin(k)) + '로 나눈 나머지가 ' + r + '일 때, 상수 ' + M('a') + '의 값은?', ...num(a), steps: [
        '나머지정리: ' + M('f(' + k + ') = ' + r),
        M(ap(k) + '^3 + a×' + ap(k) + '^2 + ' + ap(c1) + '×' + ap(k) + ' + ' + ap(c0) + ' = ' + r) + ' → ' + M(k * k + 'a ' + sg(rest) + ' = ' + r),
        M(k * k + 'a = ' + (r - rest)) + ' → ' + M('a = ' + a)]};
    },
    () => {
      let p, q; do { p = NZ(-3, 3); q = NZ(-3, 3); } while (p === q);
      const a = NZ(-4, 4), b = NZ(-5, 5), r1 = a * p + b, r2 = a * q + b, ans = M(px([b, a]));
      return { q: '다항식 ' + M('f(x)') + '를 ' + M(lin(p)) + '로 나눈 나머지는 ' + r1 + ', ' + M(lin(q)) + '로 나눈 나머지는 ' + r2 + '이다. ' + M('f(x)') + '를 ' + M(linp(p) + linp(q)) + '로 나눈 나머지는?', ...mc(ans, [[M(px([b + a * (p + q), -a])), '두 나머지를 엇갈려 ' + M('f(' + p + ') = ' + r2) + ', ' + M('f(' + q + ') = ' + r1) + '처럼 놓았을 때예요'], [M(px([b, -a])), '나누는 식이 0이 되는 값의 부호를 반대로 해서 ' + M('x = ' + (-p)) + ', ' + M('x = ' + (-q)) + '처럼 넣었을 때예요'], [M(px([a, b])), '$ax + b$에서 $a$와 $b$의 자리를 바꿔 쓴 식이에요'], [M(px([b + 2 * a * p, a])), M('a') + '를 구한 뒤 ' + M(T([[p, 'a'], [1, 'b']]) + ' = ' + r1) + '에서 ' + M('b') + '를 구할 때 이항하며 부호를 바꾸지 않았을 때예요'], M(px([-b, a])), M(px([b, -a]))],() => M(px([b + NZ(-3, 3), a]))), steps: [
        '이차식으로 나누면 나머지는 일차식 ' + M('ax + b') + ': ' + M('f(x) = ' + linp(p) + linp(q) + 'Q(x) + ax + b'),
        M('x = ' + p) + ': ' + M(T([[p, 'a'], [1, 'b']]) + ' = ' + r1) + ',  ' + M('x = ' + q) + ': ' + M(T([[q, 'a'], [1, 'b']]) + ' = ' + r2),
        '빼서 풀면 ' + M('a = ' + a) + ', ' + M('b = ' + b) + ' → 나머지 ' + ans]};
    }] });

  add({ id: 'B4', line: 'B', name: '인수정리', key: '$f(a) = 0$ ⇔ $f(x)$는 $x-a$로 나누어떨어진다 ($x-a$는 인수)', pre: ['B3'], gen: [
    () => {
      let k, c2, c0, a;
      do { k = pick([1, -1, 2, -2]); c2 = NZ(-4, 4); c0 = NZ(-6, 6); a = -(k ** 3 + c2 * k * k + c0) / k; } while (!Number.isInteger(a) || a === 0);
      return { q: M('f(x) = x^3 ' + (c2 === 1 ? '+ x^2' : c2 === -1 ? '- x^2' : sg(c2) + 'x^2') + ' + ax ' + sg(c0)) + '가 ' + M(lin(k)) + '로 나누어떨어질 때, 상수 ' + M('a') + '의 값은?', ...num(a), steps: [
        '나누어떨어진다 = 나머지 0 = ' + M('f(' + k + ') = 0'),
        M(ap(k) + '^3 + ' + ap(c2) + '×' + ap(k) + '^2 + ' + ap(k) + 'a + ' + ap(c0) + ' = 0') + ' → ' + M(k + 'a = ' + (k * a)),
        M('a = ' + a)]};
    },
    () => {
      const cand = [1, -1, 2, -2]; let r, b, c, f;
      do { r = pick(cand); b = NZ(-4, 4); c = NZ(-5, 5); f = pmul(L(r), [c, b, 1]); } while (cand.filter(t => pev(f, t) === 0).length !== 1);
      const vals = cand.map(t => M('f(' + t + ') = ' + pev(f, t)));
      return { q: M('f(x) = ' + px(f)) + '의 인수인 것은?', t: 'mc', ch: cand.map(t => M(lin(t))), a: cand.indexOf(r), wy: [CIRC[cand.indexOf(-r)] + ' ' + M('f(' + r + ') = 0') + '인데 인수의 부호를 반대로 골랐을 때예요 (인수는 ' + M(lin(r)) + ')'], steps: [
        M('x - a') + '가 인수 ⇔ ' + M('f(a) = 0') + '. 보기마다 넣어 봐요.',
        vals.join(',  '),
        '0이 되는 것은 ' + M('x = ' + r) + ' → 인수는 ' + M(lin(r))]};
    },
    () => {
      let p, q, r; do { p = NZ(-3, 3); q = NZ(-3, 3); r = NZ(-4, 4); } while (p === q);
      const f = pmul(pmul(L(p), L(q)), L(r)), a = f[2], b = f[1], c = f[0], m = -r;
      return { q: M('f(x) = x^3 + ax^2 + bx ' + sg(c)) + '가 ' + M(linp(p) + linp(q)) + '로 나누어떨어질 때, ' + M('a + b') + '의 값은?', ...num(a + b), steps: [
        '몫을 ' + M('x + m') + '이라 두면 ' + M('f(x) = ' + linp(p) + linp(q) + '(x + m)'),
        '상수항 비교: ' + M(ap(-p) + '×' + ap(-q) + '×m = ' + c) + ' → ' + M('m = ' + m),
        '전개하면 ' + M(px(f)) + ' → ' + M('a = ' + a) + ', ' + M('b = ' + b) + ', ' + M('a + b = ' + (a + b))]};
    },
    () => {
      const a = R(2, 3), b = NZ(-3, 3), t = NZ(-3, 3), k = a * t + b, inner = T([[a, 'x'], [b, '']]);
      return { q: '다항식 ' + M('f(x)') + '가 ' + M(lin(k)) + '로 나누어떨어질 때, ' + M('f(' + inner + ')') + '는 다음 중 무엇으로 나누어떨어지는가?', ...mc(M(lin(t)), [[M(lin(k)), M('f(x)') + '의 인수를 그대로 쓴 경우예요 (괄호 안의 식을 풀어야 해요)'], [M(lin(a * k + b)), M(inner + ' = ' + k) + '를 푸는 대신 ' + M('x') + ' 자리에 그 수를 넣었을 때예요'], [M(lin(k - b)), M(inner + ' = ' + k) + '에서 ' + M('x') + '의 계수로 나누지 않았을 때예요'], [M(lin(-t)), '근이 ' + M('x = ' + t) + '인데 인수의 부호를 반대로 쓴 경우예요']], () => M(lin(t + NZ(-3, 3)))), steps: [
        M('f(' + k + ') = 0') + '이에요. 괄호 안이 ' + k + JO(k, '이', '가') + ' 되면 0이 된다는 뜻.',
        M(inner + ' = ' + k) + ' → ' + M('x = ' + t),
        M('f(' + inner + ')') + '는 ' + M('x = ' + t) + '일 때 0 → ' + M(lin(t)) + '로 나누어떨어져요.']};
    }] });

  add({ id: 'B5', line: 'B', name: '조립제법', key: '계수만 써서 "내리고 → ×a → 더하고"를 반복. 빠진 차수는 0으로 채워요.', pre: ['A7'], gen: [
    () => {
      const c = [1, NZ(-5, 5), NZ(-5, 5), NZ(-6, 6)], k = NZ(-3, 3), s = syn(c, k), i = R(1, 2);
      return { q: '조립제법으로 ' + M(px(lo(c))) + '를 ' + M(lin(k)) + '로 나누는 과정이에요. □에 알맞은 수는?', syn: { k: '' + k, top: c, mid: s.mid, bot: s.bot.map((v, j) => (j === i ? '□' : j > i ? '' : v)), midShow: s.mid.map((v, j) => (j <= i ? v : '')) }, ...num(s.bot[i]), steps: [
        '맨 앞 계수 ' + c[0] + '은 그대로 내려요.',
        '내린 수에 ' + k + '을 곱해 다음 칸 위에 쓰고, 위아래를 더해요.',
        { syn: { k: '' + k, top: c, mid: s.mid, bot: s.bot } },
        '□ = ' + M(c[i] + ' + ' + ap(s.mid[i]) + ' = ' + s.bot[i])]};
    },
    () => {
      const c = [1, NZ(-4, 4), 0, NZ(-5, 5), NZ(-6, 6)], k = NZ(-2, 2), s = syn(c, k);
      if (R(0, 1)) { c[3] = 0; c[2] = NZ(-4, 4); }
      const s2 = syn(c, k);
      return { q: '조립제법으로 ' + M(px(lo(c))) + '를 ' + M(lin(k)) + '로 나눈 나머지는?', ...num(s2.bot[4]), steps: [
        '빠진 차수가 있어요! 계수를 쓸 때 0을 꼭 넣어요: ' + c.join(', '),
        { syn: { k: '' + k, top: c, mid: s2.mid, bot: s2.bot } },
        '마지막 칸이 나머지 → **' + s2.bot[4] + '** (몫은 ' + M(px(lo(s2.bot.slice(0, 4)))) + ')']};
    },
    () => {
      const c = [1, NZ(-5, 5), NZ(-5, 5), NZ(-6, 6)], k = -R(1, 3), s = syn(c, k), w = syn(c, -k);
      const opt = (b) => '몫 ' + M(px(lo(b.slice(0, 3)))) + ', 나머지 ' + M('' + b[3]);
      return { q: M(px(lo(c))) + '를 ' + M(lin(k)) + '로 나눈 몫과 나머지는?', ...mc(opt(s.bot), [[opt(w.bot), '조립제법 왼쪽 수의 부호를 반대로 썼을 때예요 (' + M('' + k) + ' 대신 ' + M('' + (-k)) + ')'], [opt(syn(c, 1).bot), '내린 수에 왼쪽 수를 곱하지 않고 그대로 다음 칸에 더했을 때예요'], opt([s.bot[0], s.bot[1], s.bot[2], -s.bot[3]]), opt([s.bot[0], s.bot[1] + 1, s.bot[2], s.bot[3]])], () => opt([1, s.bot[1] + NZ(-2, 2), s.bot[2], s.bot[3]])), steps: [
        M(lin(k)) + '는 ' + M('x - (' + k + ')') + ' → 조립제법 왼쪽에는 **' + k + '**를 써요 (부호 주의!)',
        { syn: { k: '' + k, top: c, mid: s.mid, bot: s.bot } },
        opt(s.bot)]};
    },
    () => {
      const sgn = pick([1, -1]), Q = [NZ(-3, 3), NZ(-3, 3), R(1, 2)], Rr = NZ(-4, 4), f = padd(pmul([-sgn, 2], Q), [Rr]);
      const c = hi(f), bot = [c[0]], mid = [null];
      for (let i = 1; i < c.length; i++) { mid[i] = bot[i - 1] * sgn / 2; bot[i] = c[i] + mid[i]; }
      const opt = (q, r) => '몫 ' + M(px(q)) + ', 나머지 ' + M('' + r), dv = sgn > 0 ? '2x - 1' : '2x + 1';
      return { q: M(px(f)) + '를 ' + M(dv) + '로 나눈 몫과 나머지는?', ...mc(opt(Q, Rr), [[opt(psc(Q, 2), Rr), '조립제법의 몫을 2로 나누지 않았을 때예요'], [opt(Q, 2 * Rr), '나머지에도 2를 곱했을 때예요 (나머지는 그대로예요)'], [opt(psc(Q, 2), 2 * Rr), '몫은 2로 나누지 않고 나머지는 2배 한 경우예요']], () => opt([Q[0] + NZ(-2, 2), Q[1], Q[2]], Rr)), steps: [
        M(dv + ' = 2(x ' + (sgn > 0 ? '- ' : '+ ') + '\\frac{1}{2})') + ' → 먼저 ' + M('x ' + (sgn > 0 ? '- ' : '+ ') + '\\frac{1}{2}') + '로 조립제법',
        { syn: { k: (sgn < 0 ? '-' : '') + '\\frac{1}{2}', top: c, mid, bot } },
        M('f(x) = (x ' + (sgn > 0 ? '- ' : '+ ') + '\\frac{1}{2})(' + px(lo(bot.slice(0, 3))) + ') + ' + ap(Rr) + ' = (' + dv + ')(' + px(Q) + ') ' + sg(Rr)),
        '몫은 2로 나누고, 나머지는 **그대로**: ' + opt(Q, Rr)]};
    }] });

  /* C. 인수분해 */
  add({ id: 'C1', line: 'C', name: '인수분해 공식', key: '곱셈공식을 거꾸로! 전개된 모양을 보고 어떤 공식인지 떠올려요.', pre: ['A5'], gen: [
    () => {
      const a = NZ(-6, 6), b = NZ(-6, 6), f = pmul(L(-a), L(-b));
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(M(facs([-a, -b])), [[M(facs([a, b])), '찾은 두 수를 근으로 착각해 부호를 모두 반대로 쓴 경우예요'], [M(facs([-a, b])), '찾은 두 수 ' + M(a + ', ' + b) + ' 중 ' + M('' + b) + '의 부호를 반대로 썼을 때예요'], [M(facs([a, -b])), '찾은 두 수 ' + M(a + ', ' + b) + ' 중 ' + M('' + a) + '의 부호를 반대로 썼을 때예요']], () => M(facs([-a + NZ(-2, 2), -b]))), steps: [
        '곱해서 ' + f[0] + ', 더해서 ' + f[1] + '인 두 수를 찾아요.',
        M(ap(a) + '×' + ap(b) + ' = ' + a * b) + ', ' + M(ap(a) + ' + ' + ap(b) + ' = ' + (a + b)),
        '답: ' + M(facs([-a, -b]))]};
    },
    () => {
      if (R(0, 1)) {
        const a = NZ(-3, 3), f = ppow([a, 1], 3);
        return { q: M(px(f)) + '를 인수분해하면?', ...mc(M('(x ' + sg(a) + ')^3'), [[M('(x ' + sg(-a) + ')^3'), '괄호 안 상수의 부호를 반대로 정했을 때예요 (가운데 항의 부호를 봐야 해요)'], [M('(x ' + sg(a) + ')(' + px([a * a, -a, 1]) + ')'), '양 끝의 ' + M('x^3') + '과 ' + M('' + a ** 3) + '만 보고 세제곱의 합·차 공식으로 착각했을 때예요'], Math.abs(a) > 1 ? [M('(x ' + sg(a ** 3) + ')^3'), '상수항 ' + M('' + a ** 3) + '의 세제곱근을 구하지 않고 그대로 썼을 때예요'] : null, M('(x ' + sg(a) + ')^2(x ' + sg(-a) + ')'), M('(x ' + sg(a) + ')(' + px([a * a, a, 1]) + ')')], () => M('(x ' + sg(a + NZ(-2, 2)) + ')^3')), steps: [
          '계수가 1, 3, 3, 1 패턴 → ' + M('A^3 + 3A^2B + 3AB^2 + B^3 = (A+B)^3'),
          M('B^3 = ' + a ** 3) + ' → ' + M('B = ' + a) + ', 가운데 ' + M('3B = ' + 3 * a) + ' 확인',
          '답: ' + M('(x ' + sg(a) + ')^3')]};
      }
      const p = R(1, 3); let q = NZ(-5, 5); while (gcd(p, q) > 1) q = NZ(-5, 5); const f = ppow([q, p], 2), A = px([q, p]);
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(M('(' + A + ')^2'), [[M('(' + px([-q, p]) + ')^2'), '괄호 안 상수의 부호를 반대로 정했을 때예요 (가운데 항의 부호를 봐야 해요)'], [M('(' + A + ')(' + px([-q, p]) + ')'), '완전제곱식을 제곱의 차 꼴 $(A+B)(A-B)$로 착각했을 때예요'], [M('(' + px([2 * q, p]) + ')^2'), '가운데 항을 보고 괄호 안 상수를 정할 때 2로 나누지 않았을 때예요']], () => M('(' + px([q + NZ(-2, 2), p]) + ')^2')), steps: [
        '양 끝이 제곱수: ' + M(T([[p * p, 'x^2']]) + ' = (' + T([[p, 'x']]) + ')^2') + ', ' + M(q * q + ' = ' + Math.abs(q) + '^2'),
        '가운데 ' + M(T([[2 * p * q, 'x']]) + ' = 2×' + T([[p, 'x']]) + '×' + ap(q)) + ' → 완전제곱식',
        '답: ' + M('(' + A + ')^2')]};
    },
    () => {
      const p = pick([1, 1, 2]), a = p === 2 ? pick([1, 3]) : R(1, 4), s = pick([1, -1]), f = [s * a ** 3, 0, 0, p ** 3];
      const A = T([[p, 'x']]), sq = T([[p * p, 'x^2'], [-s * p * a, 'x'], [a * a, '']]);
      const ans = M('(' + T([[p, 'x'], [s * a, '']]) + ')(' + sq + ')');
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M('(' + T([[p, 'x'], [-s * a, '']]) + ')(' + T([[p * p, 'x^2'], [s * p * a, 'x'], [a * a, '']]) + ')'), '세제곱의 합과 차 공식을 바꿔 썼을 때예요'], [M('(' + T([[p, 'x'], [s * a, '']]) + ')(' + T([[p * p, 'x^2'], [s * p * a, 'x'], [a * a, '']]) + ')'), '두 번째 괄호 가운데 항의 부호를 반대로 하지 않았을 때예요'], [M('(' + T([[p, 'x'], [s * a, '']]) + ')^3'), '세제곱의 ' + (s > 0 ? '합' : '차') + '을 $(A ± B)^3$으로 착각했을 때예요']], null), steps: [
        M(px(f) + ' = (' + A + ')^3 ' + (s > 0 ? '+ ' : '- ') + a + '^3') + ' → 세제곱의 ' + (s > 0 ? '합' : '차'),
        '공식: ' + M(s > 0 ? 'A^3 + B^3 = (A + B)(A^2 - AB + B^2)' : 'A^3 - B^3 = (A - B)(A^2 + AB + B^2)') + '  (두 번째 괄호 가운데 부호는 반대)',
        '답: ' + ans]};
    },
    () => {
      const p = NZ(-3, 3), q = NZ(-3, 3);
      const f = T([[1, 'x^2'], [p * p, 'y^2'], [q * q, ''], [2 * p, 'xy'], [2 * p * q, 'y'], [2 * q, 'x']]);
      const F = (a, b) => M('(' + T([[1, 'x'], [a, 'y'], [b, '']]) + ')^2');
      return { q: M(f) + '를 인수분해하면?', ...mc(F(p, q), [F(-p, q), F(p, -q), F(-p, -q)], null), steps: [
        '제곱인 항이 세 개: ' + M('x^2') + ', ' + M(T([[p * p, 'y^2']]) + ' = (' + T([[Math.abs(p), 'y']]) + ')^2') + ', ' + M(q * q + ' = ' + Math.abs(q) + '^2') + ' → ' + M('(A+B+C)^2') + ' 꼴',
        '부호는 ' + M('2AB') + ', ' + M('2CA') + ' 항으로 정해요: ' + M(T([[2 * p, 'xy']])) + ' → ' + M('B = ' + T([[p, 'y']])) + ',  ' + M(T([[2 * q, 'x']])) + ' → ' + M('C = ' + q),
        M('2BC = ' + T([[2 * p * q, 'y']])) + ' 확인 → 답: ' + F(p, q)]};
    }] });

  add({ id: 'C2', line: 'C', name: '치환과 복이차식', key: '반복되는 부분은 한 글자로 치환. 안 되면 $(□)^2 - (△)^2$ 꼴로 만들기.', pre: ['C1'], gen: [
    () => {
      let b, u1, u2; do { b = pick([1, 2, 3, -1, -2]); u1 = NZ(-4, 4); u2 = NZ(-4, 4); } while (u1 === u2 || u1 === -b - u2 || -b - u1 === 0 || -b - u2 === 0);
      const v1 = -b - u1, v2 = -b - u2, r1 = -u1 * v1, r2 = -u2 * v2;
      if (r1 === r2) return C.find(c => c.id === 'C2').gen[0]();
      const P = -(r1 + r2), Q = r1 * r2, X = T([[1, 'x^2'], [b, 'x']]);
      const term = P === 0 ? '' : ' ' + (P < 0 ? '- ' : '+ ') + (Math.abs(P) === 1 ? '' : Math.abs(P)) + '(' + X + ')';
      const roots = [u1, v1, u2, v2], ans = M(facs(roots));
      const flip = i => { const r = roots.slice(); r[i] = -r[i]; return M(facs(r)); };
      const flw = i => [flip(i), '되돌린 이차식을 인수분해할 때 인수 ' + M(lin(roots[i])) + '의 부호를 반대로 썼을 때예요'];
      return { q: M('(' + X + ')^2' + term + ' ' + sg(Q)) + '를 인수분해하면?', ...mc(ans, [flw(0), flw(1), flw(2), flw(3)], () => flip(R(0, 3))), steps: [
        '반복되는 ' + M(X) + '를 ' + M('X') + '로 치환: ' + M(T([[1, 'X^2'], [P, 'X'], [Q, '']])),
        M('= (X ' + sg(-r1) + ')(X ' + sg(-r2) + ')') + ' → 되돌리면 ' + M('(' + X + ' ' + sg(-r1) + ')(' + X + ' ' + sg(-r2) + ')'),
        '각 괄호를 한 번 더 인수분해 → ' + ans]};
    },
    () => {
      if (R(0, 1)) {
        let s, t; do { s = R(1, 4); t = R(1, 4); } while (s === t);
        const f = [s * s * t * t, 0, -(s * s + t * t), 0, 1], ans = M(facs([s, -s, t, -t]));
        return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M('(x^2 + ' + s * s + ')(x^2 + ' + t * t + ')'), '치환한 식을 ' + M('(X + ' + s * s + ')(X + ' + t * t + ')') + '로 부호를 반대로 인수분해했을 때예요'], [M(facs([s, s, t, t])), '제곱의 차 $x^2 - a^2$을 $(x - a)^2$으로 잘못 분해했을 때예요'], [M('(x^2 + ' + s * s + ')' + facs([t, -t])), '되돌릴 때 ' + M('X - ' + s * s) + '의 부호를 반대로 써서 ' + M('x^2 + ' + s * s) + '로 썼을 때예요']], null), steps: [
          M('x^2 = X') + '로 치환: ' + M(px([s * s * t * t, -(s * s + t * t), 1], 'X') + ' = (X - ' + s * s + ')(X - ' + t * t + ')'),
          '되돌리면 ' + M('(x^2 - ' + s * s + ')(x^2 - ' + t * t + ')'),
          '제곱의 차를 한 번 더: ' + ans]};
      }
      const s = R(1, 4); let m; do m = R(1, 5); while (m === s * s); const f = [-m * s * s, 0, m - s * s, 0, 1], ans = M(facs([s, -s], ['(x^2 + ' + m + ')']));
      const msq = Number.isInteger(Math.sqrt(m));
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [msq ? M('(x^2 - ' + m + ')(x^2 + ' + s * s + ')') : [M('(x^2 - ' + m + ')(x^2 + ' + s * s + ')'), '치환한 식을 ' + M('(X + ' + s * s + ')(X - ' + m + ')') + '로 부호를 반대로 인수분해했을 때예요'], [M(facs([s, s], ['(x^2 + ' + m + ')'])), '제곱의 차 $x^2 - ' + s * s + '$을 $(x - ' + s + ')^2$으로 잘못 분해했을 때예요'], msq ? M(facs([s, -s], ['(x^2 - ' + m + ')'])) : [M(facs([s, -s], ['(x^2 - ' + m + ')'])), '되돌릴 때 ' + M('X + ' + m) + '의 부호를 반대로 써서 ' + M('x^2 - ' + m) + '로 썼을 때예요']], null), steps: [
        M('x^2 = X') + '로 치환: ' + M(px([-m * s * s, m - s * s, 1], 'X') + ' = (X - ' + s * s + ')(X + ' + m + ')'),
        '되돌리면 ' + M('(x^2 - ' + s * s + ')(x^2 + ' + m + ')'),
        M('x^2 - ' + s * s) + '는 한 번 더 분해, ' + M('x^2 + ' + m) + '은 더 안 돼요 → ' + ans]};
    },
    () => {
      let m, n; do { m = R(1, 4); n = R(1, 3); } while (n * n >= 4 * m);
      const k = 2 * m - n * n, f = [m * m, 0, k, 0, 1];
      const F1 = T([[1, 'x^2'], [n, 'x'], [m, '']]), F2 = T([[1, 'x^2'], [-n, 'x'], [m, '']]), ans = M('(' + F1 + ')(' + F2 + ')');
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M('(x^2 + ' + m + ')^2'), '완전제곱식만 만들고 빼야 할 $x^2$항을 빠뜨렸을 때예요'], [M('(' + T([[1, 'x^2'], [n, 'x'], [-m, '']]) + ')(' + T([[1, 'x^2'], [-n, 'x'], [-m, '']]) + ')'), '두 괄호의 상수항 ' + M('' + m) + '의 부호를 반대로 썼을 때예요'], [M('(' + F1 + ')^2'), '제곱의 차 ' + M('A^2 - B^2') + '을 ' + M('(A+B)(A-B)') + '가 아니라 ' + M('(A+B)^2') + '으로 썼을 때예요']], null), steps: [
        M('x^2 = X') + '로 치환해도 인수분해가 안 돼요 → 완전제곱식을 만들어 빼요.',
        M(px(f) + ' = (x^2 + ' + m + ')^2 - ' + (n * n === 1 ? '' : n * n) + 'x^2') + '  (' + M('(x^2+' + m + ')^2 = x^4 + ' + 2 * m + 'x^2 + ' + m * m) + ')',
        '제곱의 차: ' + M('(x^2 + ' + m + ')^2 - (' + (n === 1 ? '' : n) + 'x)^2') + ' = ' + ans]};
    },
    () => {
      let a, c, b, d; do { a = NZ(-3, 3); c = NZ(-3, 3); b = NZ(-3, 3); d = NZ(-3, 3); } while (a === c || b === d || a + c === 0);
      const f = T([[1, 'x^2'], [a + c, 'xy'], [a * c, 'y^2'], [b + d, 'x'], [a * d + b * c, 'y'], [b * d, '']]);
      const F = (p, q, r, s) => M('(' + T([[1, 'x'], [p, 'y'], [q, '']]) + ')(' + T([[1, 'x'], [r, 'y'], [s, '']]) + ')');
      return { q: M(f) + '를 인수분해하면?', ...mc(F(a, b, c, d), [[F(a, d, c, b), '상수 부분 인수의 짝을 엇갈리게 맞췄을 때예요 ($y$의 계수가 달라져요)'], [F(a, -b, c, -d), '두 괄호의 상수항 부호를 모두 반대로 썼을 때예요'], [F(-a, b, -c, d), '두 괄호의 $y$의 계수 부호를 모두 반대로 썼을 때예요']], () => F(a, b + NZ(-2, 2), c, d)), steps: [
        '문자가 여러 개면 한 문자(' + M('x') + ')에 대해 내림차순 정리:',
        M('x^2 + ' + ((t => /^-|.[+-]/.test(t) ? '(' + t + ')' : t)(T([[a + c, 'y'], [b + d, '']]))) + 'x + (' + T([[a * c, 'y^2'], [a * d + b * c, 'y'], [b * d, '']]) + ')'),
        '상수 부분을 인수분해: ' + M('(' + T([[a, 'y'], [b, '']]) + ')(' + T([[c, 'y'], [d, '']]) + ')') + ', 둘을 더하면 ' + M('x') + '의 계수 ' + M(T([[a + c, 'y'], [b + d, '']])) + ' ✓',
        '답: ' + F(a, b, c, d)]};
    }] });

  // 인수정리로 근 찾기 + 과정
  function rootSteps(f) {
    const cs = [1, -1, 2, -2, 3, -3, 4, -4], out = [];
    for (const t of cs) { const v = pev(f, t); out.push(M('f(' + t + ') = ' + v)); if (v === 0) return { r: t, line: out.join(',  ') }; }
    return { r: null, line: out.join(', ') };
  }
  add({ id: 'C3', line: 'C', name: '인수정리로 인수분해', key: '상수항의 약수에 ±를 붙여 넣어 $f(a) = 0$인 $a$를 찾고 → 조립제법으로 몫 구하기.', pre: ['B4', 'B5', 'C1'], gen: [
    () => {
      const p = NZ(-4, 4), q = NZ(-4, 4), f = pmul(pmul(L(1), L(p)), L(q)), s = syn(hi(f), 1), ans = M(facs([1, p, q]));
      const fl = i => { const r = [1, p, q]; r[i] = -r[i]; return [M(facs(r)), '근 ' + M('x = ' + [1, p, q][i]) + '인데 인수를 ' + M(lin(-[1, p, q][i])) + '로 부호를 반대로 썼을 때예요']; };
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [fl(1), fl(2), fl(0), [M(facs([-1, -p, -q])), '근을 인수로 바꿀 때 부호를 모두 반대로 쓴 경우예요']], () => M(facs([1, p + NZ(-2, 2), q]))), steps: [
        M('f(1) = ' + evs(f, 1) + ' = 0') + ' → ' + M('x - 1') + '이 인수',
        { syn: { k: '1', top: hi(f), mid: s.mid, bot: s.bot } },
        '몫 ' + M(px(lo(s.bot.slice(0, 3))) + ' = ' + facs([p, q])) + ' → 답: ' + ans]};
    },
    () => {
      let r, p, q, f, rs;
      do { r = pick([-1, 2, -2, 3]); p = NZ(-4, 4); q = NZ(-4, 4); f = pmul(pmul(L(r), L(p)), L(q)); rs = rootSteps(f); } while (p === 1 || q === 1 || r === 1 || rs.r === null);
      const s = syn(hi(f), rs.r), Q = lo(s.bot.slice(0, 3)), ans = M(facs([r, p, q]));
      const fl = i => { const x = [r, p, q]; x[i] = -x[i]; return [M(facs(x)), '근 ' + M('x = ' + [r, p, q][i]) + '인데 인수를 ' + M(lin(-[r, p, q][i])) + '로 부호를 반대로 썼을 때예요']; };
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [fl(0), fl(1), fl(2)], () => M(facs([r, p + NZ(-2, 2), q]))), steps: [
        '상수항 ' + f[0] + '의 약수를 ±로 넣어 봐요: ' + rs.line,
        { syn: { k: '' + rs.r, top: hi(f), mid: s.mid, bot: s.bot } },
        '몫 ' + M(px(Q)) + '를 마저 인수분해 → ' + ans]};
    },
    () => {
      let p, q, b, c; do { p = NZ(-3, 3); q = NZ(-3, 3); b = NZ(-3, 3); c = R(1, 5); } while (p === q || b * b - 4 * c >= 0);
      const f = pmul(pmul(L(p), L(q)), [c, b, 1]), r1 = rootSteps(f), s1 = syn(hi(f), r1.r), f2 = lo(s1.bot.slice(0, 4)), r2 = rootSteps(f2), s2 = syn(hi(f2), r2.r);
      const qd = '(' + px([c, b, 1]) + ')', ans = M(facs([p, q], [qd]));
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M(facs([-p, -q], [qd])), '찾은 근 ' + M('x = ' + p) + ', ' + M('x = ' + q) + '의 인수 부호를 반대로 쓴 경우예요'], [M(facs([p, -q], [qd])), '근 ' + M('x = ' + q) + '인데 인수를 ' + M(lin(-q)) + '로 부호를 반대로 썼을 때예요'], [M(facs([p, q], ['(' + px([c, -b, 1]) + ')'])), '남은 이차식 ' + M(px([c, b, 1])) + '의 ' + M('x') + '항 부호를 반대로 썼을 때예요']], () => M(facs([-p, q], [qd]))), steps: [
        '사차식도 같은 방법이에요. ' + r1.line,
        { syn: { k: '' + r1.r, top: hi(f), mid: s1.mid, bot: s1.bot } },
        '몫 ' + M(px(f2)) + '에서 한 번 더: ' + r2.line,
        { syn: { k: '' + r2.r, top: hi(f2), mid: s2.mid, bot: s2.bot } },
        M(px([c, b, 1])) + '은 더 인수분해되지 않아요 → ' + ans]};
    },
    () => {
      let p, q; do { p = NZ(-4, 4); q = NZ(-4, 4); } while (p === -1 || q === -1);
      const f = pmul(pmul(L(-1), L(p)), L(q)), a = f[2], s = syn(hi(f), -1), ans = M(facs([-1, p, q]));
      const fl = i => { const x = [-1, p, q]; x[i] = -x[i]; return [M(facs(x)), '근 ' + M('x = ' + [-1, p, q][i]) + '인데 인수를 ' + M(lin(-[-1, p, q][i])) + '로 부호를 반대로 썼을 때예요']; };
      return { q: M('f(x) = x^3 + ax^2 ' + (f[1] === 1 ? '+ x' : f[1] === -1 ? '- x' : f[1] === 0 ? '' : sg(f[1]) + 'x') + ' ' + sg(f[0])) + '가 ' + M('x + 1') + '을 인수로 가질 때, ' + M('f(x)') + '를 인수분해하면?', ...mc(ans, [fl(1), fl(2), fl(0)], () => M(facs([-1, p + NZ(-2, 2), q]))), steps: [
        M('f(-1) = 0') + ': ' + M('-1 + a ' + sg(-f[1]) + ' ' + sg(f[0]) + ' = 0') + ' → ' + M('a = ' + a),
        { syn: { k: '-1', top: hi(f), mid: s.mid, bot: s.bot } },
        '몫 ' + M(px(lo(s.bot.slice(0, 3)))) + ' 분해 → ' + ans]};
    }] });

  /* F. 종합 연계 */
  add({ id: 'F', line: 'F', name: '종합 연계 문제', key: '여러 개념을 이어 붙여요: 나눗셈 관계식 + 나머지정리 + 인수분해 + 곱셈공식.', pre: ['A6', 'B4', 'B5', 'C2', 'C3'], gen: [
    () => {
      let p, q; do { p = NZ(-2, 3); q = NZ(-2, 3); } while (p === q);
      const a = NZ(-4, 4), b = NZ(-5, 5), h = NZ(-3, 3), v = (q + h) * (a * q + b);
      return { q: '다항식 ' + M('f(x)') + '를 ' + M(linp(p) + linp(q)) + '로 나눈 나머지가 ' + M(px([b, a])) + '일 때, ' + M('(x ' + sg(h) + ')f(x)') + '를 ' + M(lin(q)) + '로 나눈 나머지는?', ...num(v), steps: [
        '[나눗셈 관계식] ' + M('f(x) = ' + linp(p) + linp(q) + 'Q(x) ' + pl(px([b, a]))),
        '[나머지정리] ' + M('f(' + q + ') = ' + T([[a, '']]) + '×' + ap(q) + ' + ' + ap(b) + ' = ' + (a * q + b)),
        '구하는 나머지는 ' + M('(' + q + ' ' + sg(h) + ')×f(' + q + ') = ' + (q + h) + '×' + ap(a * q + b) + ' = ' + v)]};
    },
    () => {
      const s = R(1, 5), p = R(-4, 6), v = s * (s * s - 4 * p);
      return { q: M('x + y = ' + s) + ', ' + M('xy = ' + p) + '일 때, ' + M('x^3 + y^3 - x^2y - xy^2') + '의 값은?', ...num(v), steps: [
        '[인수분해 먼저] ' + M('x^2(x - y) - y^2(x - y) = (x - y)(x^2 - y^2) = (x - y)^2(x + y)'),
        '[곱셈공식 변형] ' + M('(x - y)^2 = (x + y)^2 - 4xy = ' + s * s + ' ' + sg(-4 * p) + ' = ' + (s * s - 4 * p)),
        M((s * s - 4 * p) + '×' + s + ' = ' + v)]};
    },
    () => {
      const r = NZ(-2, 2), m = NZ(-4, 4), f = pmul(ppow(L(r), 2), [m, 1]);
      return { q: M('x^3 + ax^2 + bx ' + sg(f[0])) + '가 ' + M(linp(r) + '^2') + '으로 나누어떨어질 때, ' + M('a + b') + '의 값은?', ...num(f[2] + f[1]), steps: [
        '[항등식] 몫을 ' + M('x + m') + '으로 두면 ' + M('x^3 + ax^2 + bx ' + sg(f[0]) + ' = ' + linp(r) + '^2(x + m)'),
        '상수항 비교: ' + M(r * r + 'm = ' + f[0]) + ' → ' + M('m = ' + m),
        '[곱셈] 전개: ' + M(px(f)) + ' → ' + M('a + b = ' + f[2] + ' + ' + ap(f[1]) + ' = ' + (f[2] + f[1]))]};
    },
    () => {
      const c = [1, NZ(-4, 4), NZ(-4, 4), NZ(-5, 5)], t1 = syn(c, 1), q1 = t1.bot.slice(0, 3), t2 = syn(q1, 1), q2 = t2.bot.slice(0, 2), t3 = syn(q2, 1);
      return { q: M(px(lo(c)) + ' = a(x - 1)^3 + b(x - 1)^2 + c(x - 1) + d') + '가 항등식일 때, ' + M('c') + '의 값은?', ...num(t2.bot[2]), steps: [
        '[조립제법 반복] ' + M('x - 1') + '로 나눈 나머지가 ' + M('d') + ', 그 몫을 다시 나눈 나머지가 ' + M('c') + ', …',
        { syn: { k: '1', top: c, mid: t1.mid, bot: t1.bot } },
        { syn: { k: '1', top: q1, mid: t2.mid, bot: t2.bot } },
        { syn: { k: '1', top: q2, mid: t3.mid, bot: t3.bot } },
        M('d = ' + t1.bot[3]) + ', ' + M('c = ' + t2.bot[2]) + ', ' + M('b = ' + t3.bot[1]) + ', ' + M('a = 1') + ' → 답 ' + M('c = ' + t2.bot[2])]};
    },
    () => {
      const N = pick([99, 199, 999, 49, 101, 1001]), w = R(0, 1);
      return { q: w ? M('\\frac{' + N + '^3 + 1}{' + N + '^2 - ' + N + ' + 1}') + '의 값은?' : M('\\frac{' + N + '^3 - 1}{' + N + '^2 + ' + N + ' + 1}') + '의 값은?', ...num(w ? N + 1 : N - 1), steps: [
        '큰 수는 문자로 바꿔 봐요: ' + M('x = ' + N),
        '[인수분해] ' + M(w ? 'x^3 + 1 = (x + 1)(x^2 - x + 1)' : 'x^3 - 1 = (x - 1)(x^2 + x + 1)'),
        '분모가 약분되어 ' + M(w ? 'x + 1 = ' + (N + 1) : 'x - 1 = ' + (N - 1))]};
    },
    () => {
      const n = R(5, 20), k = NZ(-4, 4), f1 = 1 + k, fm = (n % 2 ? -1 : 1) - k, a = (f1 - fm) / 2, b = (f1 + fm) / 2;
      return { q: M('x^{' + n + '} ' + (k === 1 ? '+ x' : k === -1 ? '- x' : sg(k) + 'x')) + '를 ' + M('x^2 - 1') + '로 나눈 나머지를 ' + M('R(x)') + '라 할 때, ' + M('R(2)') + '의 값은?', ...num(2 * a + b), steps: [
        '[나눗셈 관계식] ' + M('x^{' + n + '} ' + (k === 1 ? '+ x' : k === -1 ? '- x' : sg(k) + 'x') + ' = (x + 1)(x - 1)Q(x) + ax + b'),
        '[수치대입] ' + M('x = 1') + ': ' + M('a + b = ' + f1) + ',  ' + M('x = -1') + ': ' + M('-a + b = ' + fm) + '  (' + n + '은 ' + (n % 2 ? '홀수' : '짝수') + ')',
        M('a = ' + a) + ', ' + M('b = ' + b) + ' → ' + M('R(2) = ' + (2 * a) + ' ' + sg(b) + ' = ' + (2 * a + b))]};
    }] });


  /* 계단 첫 칸: 앞 학년 내용을 표시 없이 자연스럽게 다지기 */
  const W = (id, fn) => C.find(c => c.id === id).gen.unshift(fn);
  W('A2', () => {
    const p = R(2, 5), q = R(2, 5), a = NZ(-5, 5), b = NZ(-5, 5), ans = M(px([p * a - q * b, p - q]));
    return { q: M(p + '(x ' + sg(a) + ') - ' + q + '(x ' + sg(b) + ')') + '를 간단히 하면?', ...mc(ans, [[M(px([p * a + q * b, p - q])), '뒤 괄호의 상수항에 곱할 때 빼기 부호를 빠뜨렸을 때예요'], [M(px([a - b, p - q])), '괄호 앞의 수를 상수항에는 곱하지 않았을 때예요'], [M(px([p * a - q * b, p + q])), '뒤 괄호의 $x$에 곱할 때 빼기 부호를 빠뜨렸을 때예요']], () => M(px([p * a - q * b + NZ(-3, 3), p - q]))), steps: [
      '괄호 앞의 수를 괄호 안 **모든 항**에 곱해요.',
      M(p + '(x ' + sg(a) + ') = ' + px([p * a, p])) + ',  ' + M('-' + q + '(x ' + sg(b) + ') = ' + px([-q * b, -q])) + '  (빼기는 부호까지 곱해요)',
      '같은 것끼리 모으면 ' + ans]};
  });
  W('A3', () => {
    const a = NZ(-5, 5), b = NZ(-5, 5), m = R(1, 4), n = R(1, 4), ans = M(T([[a * b, mono(m + n)]]));
    const A = T([[a, mono(m)]]), B = T([[b, mono(n)]]);
    return { q: M('(' + A + ')×(' + B + ')') + '를 계산하면?', ...mc(ans, [[M(T([[a * b, mono(m * n)]])), '지수를 더하지 않고 곱했을 때예요'], [M(T([[a + b, mono(m + n)]])), '계수를 곱하지 않고 더했을 때예요'], [M(T([[-a * b, mono(m + n)]])), '계수끼리 곱할 때 부호를 잘못 정했을 때예요']], () => M(T([[a * b, mono(m + n + NZ(-1, 1) || 1)]]))), steps: [
      '숫자는 숫자끼리, 문자는 문자끼리 곱해요.',
      '숫자: ' + M(ap(a) + '×' + ap(b) + ' = ' + a * b) + ',  문자: ' + M('x^' + m + '×x^' + n + ' = x^{' + m + '+' + n + '} = ' + (mono(m + n))) + '  (곱하면 지수는 **더해요**)',
      '답: ' + ans]};
  });
  W('A4', () => {
    const a = NZ(-6, 6), b = NZ(-6, 6), P = pmul([a, 1], [b, 1]);
    return { q: M('(x ' + sg(a) + ')(x ' + sg(b) + ')') + '를 전개하면?', ...mc(M(px(P)), [[M(px([a + b, a * b, 1])), '합과 곱의 자리를 바꿔 썼을 때예요'], [M(px([-a * b, a + b, 1])), '상수항(두 수의 곱)의 부호를 잘못 정했을 때예요'], [M(px([a * b, a - b, 1])), '$x$의 계수를 $a + b$가 아니라 $a - b$로 계산했을 때예요']], pfill(P)), steps: [
      '공식: ' + M('(x+a)(x+b) = x^2 + (a+b)x + ab') + '  — 더한 것이 가운데, 곱한 것이 끝',
      M('a + b = ' + ap(a) + ' + ' + ap(b) + ' = ' + (a + b)) + ',  ' + M('ab = ' + ap(a) + '×' + ap(b) + ' = ' + a * b),
      '답: ' + M(px(P))]};
  });
  W('C1', () => {
    if (R(0, 1)) {
      const p = R(1, 3); let q = R(1, 7); while (gcd(p, q) > 1) q = R(1, 7); const f = [-q * q, 0, p * p], A = T([[p, 'x']]);
      const ans = M('(' + A + ' + ' + q + ')(' + A + ' - ' + q + ')');
      return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M('(' + A + ' - ' + q + ')^2'), '제곱의 차를 완전제곱식으로 착각했을 때예요'], [M('(' + A + ' + ' + q + ')^2'), '제곱의 차를 완전제곱식으로 착각했을 때예요'], q > 1 ? [M('(' + A + ' + ' + q * q + ')(' + A + ' - ' + q * q + ')'), '상수항 ' + M('' + q * q) + '의 제곱근을 구하지 않고 그대로 썼을 때예요'] : null, p > 1 ? [M('(' + p * p + 'x + ' + q + ')(' + p * p + 'x - ' + q + ')'), M('x^2') + '의 계수 ' + M('' + p * p) + '의 제곱근을 구하지 않고 그대로 썼을 때예요'] : null, M('(' + A + ' - ' + q + ')(' + A + ' + ' + (q + 1) + ')')], null), steps: [
        '제곱 − 제곱 꼴이에요: ' + M(px(f) + ' = (' + A + ')^2 - ' + q + '^2'),
        '공식: ' + M('A^2 - B^2 = (A + B)(A - B)'),
        '답: ' + ans]};
    }
    const k = R(2, 4), u = R(1, 4); let v = NZ(-5, 5); while (gcd(u, v) > 1) v = NZ(-5, 5); const f = [0, k * v, k * u];
    const ans = M(T([[k, 'x']]) + '(' + px([v, u]) + ')');
    return { q: M(px(f)) + '를 인수분해하면?', ...mc(ans, [[M(T([[k, 'x']]) + '(' + px([k * v, u]) + ')'), '공통인수로 묶을 때 상수항은 공통인수로 나누지 않았을 때예요'], [M(k + '(' + px([0, v, u]) + ')'), '공통인수 중 숫자 ' + k + '만 묶고 ' + M('x') + '는 묶지 않았을 때예요'], [M('x(' + px([k * v, k * u]) + ')'), '공통인수 중 ' + M('x') + '만 묶고 숫자는 묶지 않았을 때예요'], M(k + '(' + px([v, u * k]) + ')'), M(T([[k, 'x']]) + '(' + px([-v, u]) + ')')], null), steps: [
      '모든 항에 공통으로 들어 있는 것(공통인수)을 찾아요: 숫자 ' + k + '와 문자 ' + M('x'),
      M(T([[k * u, 'x^2']]) + ' = ' + k + 'x × ' + T([[u, 'x']])) + ',  ' + M(T([[k * v, 'x']]) + ' = ' + k + 'x × ' + ap(v)),
      '공통인수로 묶으면 ' + ans]};
  });

  root.MK = { withWy, R, NZ, pick, shuf, ap, sg, pl, T, trim, mono, px, padd, psc, psub, pmul, ppow, pev, peq, deg, L, lin, linp, evs, facs, pdiv, syn, hi, lo, mc, M, pfill, num, xy,
    unit(id, title, lines, list) {
      const by = {}; list.forEach(c => { by[c.id] = c; });
      const api = { title, lines, concepts: list, byId: by, make(cid, lv) { const c = by[cid]; const p = withWy(c.gen[Math.min(lv, c.gen.length - 1)]()); if (p.t === 'num') p.a = p.a + 0; p.steps = p.steps.map(x => (typeof x === 'object' ? x : '' + x)); p.cid = cid; p.lv = lv; return p; } };
      root.UNITS = root.UNITS || {}; root.UNITS[id] = api; return api;
    } };
  const byId = {}; C.forEach(c => { byId[c.id] = c; });
  function make(cid, lv) {
    const c = byId[cid]; const g = c.gen[Math.min(lv, c.gen.length - 1)];
    const p = withWy(g()); if (p.t === 'num') p.a = p.a + 0; p.cid = cid; p.lv = lv; return p;
  }
  const api = { title: '다항식', lines: { A: '다항식의 연산', B: '나머지정리', C: '인수분해' }, concepts: C, byId, make, _u: { px, pev, pmul, padd, ppow, L, trim, hi, lo, syn, facs } };
  if (typeof module !== 'undefined') module.exports = api; else { root.BANK = api; root.UNITS = root.UNITS || {}; root.UNITS['cm1-poly'] = api; }
})(typeof window !== 'undefined' ? window : globalThis);
