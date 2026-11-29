/* 공통수학2 Ⅱ. 집합과 명제 — 내신 대비 생성기 */
(function () {
  'use strict';
  const { R, NZ, pick, shuf, mc, M, num } = MK;
  const G = (typeof GEO !== 'undefined' ? GEO : globalThis.GEO);
  const st = a => (a.length ? '{' + a.slice().sort((x, y) => x - y).join(', ') + '}' : '∅');
  const sub = (n, p) => { const r = []; for (let i = 1; i <= n; i++) if (Math.random() < p) r.push(i); return r; };
  const I = (a, b) => a.filter(x => b.includes(x)), U_ = (a, b) => [...new Set([...a, ...b])], D = (a, b) => a.filter(x => !b.includes(x));
  const divs = n => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
  const C = [], add = o => C.push(o);
  const setsAB = n => { let A, B; do { A = sub(n, 0.5); B = sub(n, 0.5); } while (A.length < 2 || B.length < 2 || !I(A, B).length || I(A, B).length === A.length || I(A, B).length === B.length); return [A, B]; };
  const fillSet = n => () => M(st(sub(n, 0.45)));
  const REL = ['충분조건이지만 필요조건은 아니다', '필요조건이지만 충분조건은 아니다', '필요충분조건이다', '필요조건도 충분조건도 아니다'];

  /* A. 집합 */
  add({ id: 'A1', line: 'A', name: '집합과 원소', key: '대상이 분명한 것들의 모임이 집합. $a$가 집합 $A$의 원소이면 $a ∈ A$. 원소의 개수는 $n(A)$.', pre: [], gen: [
    () => {
      const n = pick([6, 8, 10, 12, 16, 18, 20, 24, 28, 30, 36]), d = divs(n);
      return { q: '집합 ' + M('A = {x | x는 ' + n + '의 양의 약수}') + '에 대하여 ' + M('n(A)') + '의 값은?', ...num(d.length), steps: ['원소나열법으로 쓰면 ' + M('A = ' + st(d)), M('n(A) = ' + d.length)]};
    },
    () => {
      const k = R(2, 5), lim = R(12, 30), a = []; for (let i = k; i <= lim; i += k) a.push(i);
      return { q: '집합 ' + M('A = {x | x는 ' + lim + ' 이하의 ' + k + '의 배수}') + '의 원소의 개수는?', ...num(a.length), steps: [M('A = ' + st(a)), '원소 ' + a.length + '개']};
    },
    () => {
      let A; do A = shuf([0, 1, 2, 3, 4, 5]).slice(0, 3); while (false);
      const s = []; A.forEach(x => A.forEach(y => { if (!s.includes(x + y)) s.push(x + y); }));
      return { q: M('A = ' + st(A)) + '일 때, 집합 ' + M('B = {x + y | x ∈ A, y ∈ A}') + '의 원소의 개수는?', ...num(s.length), steps: ['가능한 합을 모두 구해요 (같은 원소를 두 번 써도 돼요).', '중복을 빼면 ' + M('B = ' + st(s)), M('n(B) = ' + s.length)]};
    },
    () => {
      const c = R(1, 3), d = R(2, 4), e = c + d, a = e, b = c + 2 * d;
      return { q: '두 집합 ' + M('A = {' + c + ', a, a + ' + d + '}') + ', ' + M('B = {' + c + ', ' + e + ', b}') + '에 대하여 ' + M('A = B') + '일 때, ' + M('a + b') + '의 값은?', ...num(a + b), steps: [
        '같은 원소 ' + c + JO(c, '을', '를') + ' 빼면 ' + M('{a, a + ' + d + '} = {' + e + ', b}'),
        M('a + ' + d + ' = ' + e) + '이면 ' + M('a = ' + c) + '인데, 그러면 ' + c + JO(c, '이', '가') + ' 두 번 나와 원소가 2개뿐 → 안 돼요.',
        '그래서 ' + M('a = ' + e) + ', ' + M('b = a + ' + d + ' = ' + b) + ' → ' + M('a + b = ' + (a + b))]};
    }] });

  add({ id: 'A2', line: 'A', name: '부분집합', key: '원소가 $n$개인 집합의 부분집합은 $2^n$개, 진부분집합은 $2^n - 1$개. 특정한 원소 $k$개를 넣거나 빼는 부분집합은 $2^{n-k}$개.', pre: ['A1'], gen: [
    () => { const n = R(2, 6), A = Array.from({ length: n }, (_, i) => i + 1);
      return { q: '집합 ' + M(st(A)) + '의 부분집합의 개수는?', ...num(2 ** n), steps: ['각 원소마다 "넣는다/뺀다" 2가지', M('2^' + n + ' = ' + 2 ** n) + ' (∅과 자기 자신 포함)']}; },
    () => { const n = R(3, 6), A = Array.from({ length: n }, (_, i) => i + 1);
      return { q: '집합 ' + M(st(A)) + '의 진부분집합의 개수는?', ...num(2 ** n - 1), steps: ['진부분집합 = 자기 자신을 뺀 부분집합', M('2^' + n + ' - 1 = ' + (2 ** n - 1))]}; },
    () => { const n = R(4, 7), A = Array.from({ length: n }, (_, i) => i + 1);
      return { q: '집합 ' + M(st(A)) + '의 부분집합 중 1, 2는 반드시 원소로 갖고 3은 원소로 갖지 않는 것의 개수는?', ...num(2 ** (n - 3)), steps: ['1, 2, 3은 이미 정해졌어요.', '나머지 ' + (n - 3) + '개만 넣을지 말지 정해요: ' + M('2^' + (n - 3) + ' = ' + 2 ** (n - 3))]}; },
    () => { const n = R(4, 7), A = Array.from({ length: n }, (_, i) => i + 1), ev = A.filter(x => x % 2 === 0).length;
      return { q: '집합 ' + M(st(A)) + '의 부분집합 중 홀수를 적어도 하나 원소로 갖는 것의 개수는?', ...num(2 ** n - 2 ** ev), steps: ['"적어도 하나" → 전체에서 홀수가 하나도 없는 경우를 빼요.', '전체 ' + M('2^' + n + ' = ' + 2 ** n) + ', 짝수로만 된 부분집합 ' + M('2^' + ev + ' = ' + 2 ** ev), (2 ** n) + ' - ' + 2 ** ev + ' = ' + (2 ** n - 2 ** ev)]}; }] });

  add({ id: 'A3', line: 'A', name: '집합의 연산', key: '$A ∪ B$ 합집합(어느 쪽이든), $A ∩ B$ 교집합(둘 다), $A - B$ 차집합($A$에만), $A^C$ 여집합($A$ 밖).', pre: ['A2'], gen: [
    () => { const [A, B] = setsAB(8), r = I(A, B);
      return { q: M('A = ' + st(A)) + ', ' + M('B = ' + st(B)) + '일 때, ' + M('A ∩ B') + '는?', ...mc(M(st(r)), [M(st(U_(A, B))), M(st(D(A, B))), M(st(D(B, A)))], fillSet(8)), svg: G.venn({ shade: ['AB'] }), steps: ['두 집합에 **모두** 들어 있는 원소', M(st(r))]}; },
    () => { const [A, B] = setsAB(8), r = U_(A, B);
      return { q: M('A = ' + st(A)) + ', ' + M('B = ' + st(B)) + '일 때, ' + M('A ∪ B') + '는?', ...mc(M(st(r)), [M(st(I(A, B))), M(st(D(A, B))), M(st(D(B, A)))], fillSet(8)), svg: G.venn({ shade: ['A-B', 'AB', 'B-A'] }), steps: ['어느 한쪽에라도 들어 있는 원소 (겹치는 것은 한 번만)', M(st(r))]}; },
    () => { const [A, B] = setsAB(8), w = R(0, 1), r = w ? D(B, A) : D(A, B);
      return { q: M('A = ' + st(A)) + ', ' + M('B = ' + st(B)) + '일 때, ' + M(w ? 'B - A' : 'A - B') + '는?', ...mc(M(st(r)), [M(st(w ? D(A, B) : D(B, A))), M(st(I(A, B))), M(st(U_(A, B)))], fillSet(8)), svg: G.venn({ shade: [w ? 'B-A' : 'A-B'] }), steps: [M(w ? 'B' : 'A') + '의 원소 중 ' + M(w ? 'A' : 'B') + '에 있는 것을 빼요.', M(st(r))]}; },
    () => { const n = 8, U = Array.from({ length: n }, (_, i) => i + 1), [A, B] = setsAB(n), r = D(U, U_(A, B));
      return { q: M('U = ' + st(U)) + ', ' + M('A = ' + st(A)) + ', ' + M('B = ' + st(B)) + '일 때, ' + M('A^C ∩ B^C') + '는?', ...mc(M(st(r)), [M(st(D(U, I(A, B)))), M(st(I(A, B))), M(st(U_(A, B)))], () => M(st(sub(8, 0.3)))), svg: G.venn({ shade: ['out'] }), steps: ['드모르간 법칙: ' + M('A^C ∩ B^C = (A ∪ B)^C'), M('A ∪ B = ' + st(U_(A, B))) + ' → 전체집합에서 빼면 ' + M(st(r))]}; }] });

  add({ id: 'A4', line: 'A', name: '집합의 원소의 개수', key: '$n(A ∪ B) = n(A) + n(B) - n(A ∩ B)$. 겹친 부분을 두 번 셌으니 한 번 빼요.', pre: ['A3'], gen: [
    () => { const c = R(1, 6), a = c + R(1, 8), b = c + R(1, 8);
      return { q: M('n(A) = ' + a + ', n(B) = ' + b + ', n(A ∩ B) = ' + c) + '일 때, ' + M('n(A ∪ B)') + '의 값은?', ...num(a + b - c), svg: G.venn({ nums: { 'A-B': a - c, 'AB': c, 'B-A': b - c } }), steps: [M('n(A ∪ B) = ' + a + ' + ' + b + ' - ' + c + ' = ' + (a + b - c))]}; },
    () => { const c = R(1, 6), a = c + R(1, 8), b = c + R(1, 8), u = a + b - c;
      return { q: M('n(A) = ' + a + ', n(B) = ' + b + ', n(A ∪ B) = ' + u) + '일 때, ' + M('n(A ∩ B)') + '의 값은?', ...num(c), steps: [M(u + ' = ' + a + ' + ' + b + ' - n(A ∩ B)') + ' → ' + M('n(A ∩ B) = ' + c)]}; },
    () => { const c = R(2, 8), a = c + R(3, 10), b = c + R(3, 10), N = a + b - c + R(2, 10), v = N - (a + b - c);
      return { q: '어느 반 학생 ' + N + '명 중 수학을 좋아하는 학생이 ' + a + '명, 영어를 좋아하는 학생이 ' + b + '명, 둘 다 좋아하는 학생이 ' + c + '명이다. 둘 다 좋아하지 않는 학생은 몇 명인가?', ...num(v), svg: G.venn({ a: '수학', b: '영어', nums: { 'A-B': a - c, 'AB': c, 'B-A': b - c, 'out': '?' } }), steps: ['적어도 하나 좋아함: ' + M(a + ' + ' + b + ' - ' + c + ' = ' + (a + b - c)), '둘 다 아님 = 전체 - 적어도 하나: ' + M(N + ' - ' + (a + b - c) + ' = ' + v)]}; },
    () => { const N = R(25, 40), a = R(15, N - 2), b = R(N - a + 2, N - 2), v = a + b - N;
      return { q: M('n(U) = ' + N + ', n(A) = ' + a + ', n(B) = ' + b) + '일 때, ' + M('n(A ∩ B)') + '의 최솟값은?', ...num(v), steps: [M('n(A ∩ B) = n(A) + n(B) - n(A ∪ B)'), M('n(A ∪ B)') + '가 클수록 교집합이 작아져요. 가장 커 봐야 ' + M('n(U) = ' + N), '최솟값 ' + M(a + ' + ' + b + ' - ' + N + ' = ' + v)]}; }] });

  /* B. 명제 */
  const PROP = [['3은 홀수이다.', true], ['2는 소수이다.', true], ['정사각형은 직사각형이다.', true], ['1은 소수이다.', false], ['9는 3의 배수가 아니다.', false], ['삼각형의 세 내각의 합은 180°이다.', true]];
  const NOTP = ['수학은 재미있다.', '키가 크다.', 'x + 1 = 3', '오늘 날씨가 좋다.', 'x > 2', '노래를 잘한다.'];
  add({ id: 'B1', line: 'B', name: '명제와 조건', key: '참, 거짓을 판별할 수 있는 문장이나 식이 명제. 변수에 따라 참·거짓이 바뀌면 조건이고, 조건을 참이 되게 하는 원소의 집합이 진리집합.', pre: ['A3'], gen: [
    () => { const p = pick(PROP), ds = shuf(NOTP).slice(0, 3);
      return { q: '다음 중 **명제**인 것은?', ...mc(p[0], ds, null), steps: ['명제: 참인지 거짓인지 분명히 판별할 수 있어야 해요.', '"재미있다", "크다" 같은 말은 사람마다 판단이 달라 명제가 아니에요. ' + M('x') + '가 들어간 식은 ' + M('x') + '의 값에 따라 달라지는 조건이에요.', '"' + p[0] + '"는 ' + (p[1] ? '참' : '거짓') + '인 명제예요 (거짓이어도 명제!).']}; },
    () => { const k = R(2, 4), n = R(9, 15), U = Array.from({ length: n }, (_, i) => i + 1), P = U.filter(x => x % k === 0);
      return { q: '전체집합 ' + M('U = {1, 2, 3, …, ' + n + '}') + '에서 조건 "' + M('x') + '는 ' + k + '의 배수이다"의 진리집합의 원소의 개수는?', ...num(P.length), steps: ['진리집합 = 조건을 참으로 만드는 원소의 집합', M('P = ' + st(P)) + ' → ' + P.length + '개']}; },
    () => {
      const a = R(1, 6), b = a + R(1, 4), c = R(1, 4), S = (p, q) => M(p) + '이면 ' + M(q) + '이다.';
      const T = [['x > ' + b, 'x > ' + a], ['x = ' + c, 'x^2 = ' + c * c], ['x ≥ ' + b, 'x ≥ ' + a]];
      const F = [['x > ' + a, 'x > ' + b], ['x^2 = ' + c * c, 'x = ' + c], ['x < ' + b, 'x < ' + a], ['x ≥ ' + a, 'x ≥ ' + b]];
      const t = pick(T), fs = shuf(F).slice(0, 3);
      return { q: '다음 명제 중 **참**인 것은? (단, ' + M('x') + '는 실수)', ...mc(S(...t), fs.map(f => S(...f)), null), steps: ['"p이면 q"가 참 ⇔ ' + M('P ⊂ Q') + ' (p를 만족하는 것은 모두 q도 만족)', '참: ' + S(...t), '거짓인 명제에는 반례가 있어요. 예: ' + M('x^2 = ' + c * c) + '이면 ' + M('x = -' + c) + '일 수도 있어요.']};
    },
    () => { const k = R(3, 9), w = R(0, 1);
      return { q: '명제 "' + M('x ≤ a') + '이면 ' + M(w ? 'x < ' + k : 'x ≤ ' + k) + '이다"가 참이 되도록 하는 ' + (w ? '정수' : '실수') + ' ' + M('a') + '의 최댓값은?', ...num(w ? k - 1 : k), steps: ['참이려면 ' + M('P ⊂ Q') + ': ' + M('x ≤ a') + '인 모든 수가 ' + M(w ? 'x < ' + k : 'x ≤ ' + k) + '를 만족해야 해요.', w ? M('a < ' + k) + ' → 정수 최댓값 ' + (k - 1) : M('a ≤ ' + k) + ' → 최댓값 ' + k]}; }] });

  const PQ = () => pick([['x = 2', 'x^2 = 4', 'x ≠ 2', 'x^2 ≠ 4'], ['x > 3', 'x > 1', 'x ≤ 3', 'x ≤ 1'], ['a = 0', 'ab = 0', 'a ≠ 0', 'ab ≠ 0'], ['x = 1', 'x^2 - x = 0', 'x ≠ 1', 'x^2 - x ≠ 0'], ['x ≥ 2', 'x^2 ≥ 4', 'x < 2', 'x^2 < 4']]);
  const imp = (a, b) => '"' + a + '이면 ' + b + '이다"';
  add({ id: 'B2', line: 'B', name: '역과 대우', key: '명제 "$p$이면 $q$"의 역: "$q$이면 $p$", 대우: "$\\sim q$이면 $\\sim p$". 명제와 대우는 참·거짓이 항상 같아요.', pre: ['B1'], gen: [
    () => { const [p, q, np, nq] = PQ(), F = (a, b) => imp('$' + a + '$', '$' + b + '$');
      return { q: '명제 ' + F(p, q) + '의 **대우**는?', ...mc(F(nq, np), [F(q, p), F(np, nq), F(nq, p)], null), steps: ['대우: 가정과 결론을 **바꾸고**, 둘 다 **부정**', F(nq, np)]}; },
    () => { const [p, q, np, nq] = PQ(), F = (a, b) => imp('$' + a + '$', '$' + b + '$');
      return { q: '명제 ' + F(p, q) + '의 **역**은?', ...mc(F(q, p), [F(nq, np), F(np, nq), F(p, nq)], null), steps: ['역: 가정과 결론의 자리만 바꿔요.', F(q, p)]}; },
    () => ({ q: '명제 "' + M('p') + '이면 ' + M('q') + '이다"가 참일 때, 항상 참인 명제는?', ...mc('"' + M('\\sim q') + '이면 ' + M('\\sim p') + '이다"', ['"' + M('q') + '이면 ' + M('p') + '이다"', '"' + M('\\sim p') + '이면 ' + M('\\sim q') + '이다"', '"' + M('p') + '이면 ' + M('\\sim q') + '이다"'], null), steps: ['명제와 **대우**는 참·거짓이 항상 같아요.', '역과 이는 참일 수도 거짓일 수도 있어요.', '답: 대우 "' + M('\\sim q') + '이면 ' + M('\\sim p') + '이다"']}),
    () => { let p, q; do { p = NZ(-4, 5); q = NZ(-4, 5); } while (p === q);
      const s = -(p + q), t = p * q, eq = 'x^2 ' + (s < 0 ? '- ' + (-s) : '+ ' + s) + 'x ' + (t < 0 ? '- ' + (-t) : '+ ' + t);
      return { q: '명제 "' + M(eq.replace('+ 0x ', '').replace('1x', 'x') + ' ≠ 0') + '이면 ' + M('x ≠ a') + '이다"가 참이 되도록 하는 모든 실수 ' + M('a') + '의 값의 합은?', ...num(p + q), steps: ['대우로 바꾸면 "' + M('x = a') + '이면 ' + M(eq.replace('+ 0x ', '').replace('1x', 'x') + ' = 0') + '이다" (참·거짓이 같아요)', M('a') + '가 방정식의 해여야 해요: ' + M('(x ' + (p < 0 ? '+ ' + (-p) : '- ' + p) + ')(x ' + (q < 0 ? '+ ' + (-q) : '- ' + q) + ') = 0'), M('a = ' + p + ', ' + q) + ' → 합 ' + (p + q)]}; }] });

  add({ id: 'B3', line: 'B', name: '필요조건과 충분조건', key: '$p ⇒ q$일 때 $p$는 $q$이기 위한 충분조건, $q$는 $p$이기 위한 필요조건. 진리집합으로 보면 $P ⊂ Q$ — 작은 쪽이 충분, 큰 쪽이 필요.', pre: ['B2'], gen: [
    () => { const s = R(-3, 5), t = R(-3, 5), k = s > t ? 0 : s < t ? 1 : 2;
      return { q: M('p: x > ' + s) + ', ' + M('q: x > ' + t) + '일 때, ' + M('p') + '는 ' + M('q') + '이기 위한 어떤 조건인가?', t: 'mc', ch: REL, a: k, steps: ['진리집합 ' + M('P = {x | x > ' + s + '}') + ', ' + M('Q = {x | x > ' + t + '}'), k === 0 ? M('P ⊂ Q') + ' (P가 더 작음) → ' + M('p ⇒ q') + ' → 충분조건' : k === 1 ? M('Q ⊂ P') + ' → ' + M('q ⇒ p') + ' → 필요조건' : M('P = Q') + ' → 필요충분조건']}; },
    () => { const sets = [['x = 2', 'x^2 = 4', 0], ['x^2 = 4', 'x = 2', 1], ['x > 0', 'x^2 > 0', 0], ['|x| = 3', 'x^2 = 9', 2], ['x는 6의 배수', 'x는 3의 배수', 0], ['x는 2의 배수', 'x는 4의 배수', 1], ['x > 1', 'x < 3', 3]], [p, q, k] = pick(sets);
      return { q: M('p: ' + p) + ', ' + M('q: ' + q) + '일 때, ' + M('p') + '는 ' + M('q') + '이기 위한 어떤 조건인가?', t: 'mc', ch: REL, a: k, steps: [M('p ⇒ q') + '인지, ' + M('q ⇒ p') + '인지 각각 따져요.', ['p ⇒ q만 참 → 충분조건', 'q ⇒ p만 참 → 필요조건', '둘 다 참 → 필요충분조건', '둘 다 거짓 → 아무것도 아님'][k]]}; },
    () => { const k = R(2, 8), w = R(0, 1);
      return { q: M('x ≤ a') + '가 ' + M('x ≤ ' + k) + '이기 위한 ' + (w ? '필요조건' : '충분조건') + '이 되도록 하는 실수 ' + M('a') + '의 ' + (w ? '최솟값' : '최댓값') + '은?', ...num(k), steps: [w ? '필요조건 → ' + M('x ≤ ' + k) + ' ⇒ ' + M('x ≤ a') + ' → ' + M('Q ⊂ P') : '충분조건 → ' + M('x ≤ a') + ' ⇒ ' + M('x ≤ ' + k) + ' → ' + M('P ⊂ Q'), w ? M('a ≥ ' + k) + ' → 최솟값 ' + k : M('a ≤ ' + k) + ' → 최댓값 ' + k]}; },
    () => { const lo = -R(1, 4), hi = R(2, 7), v = Math.max(-lo, hi);
      return { q: M('p: |x| ≤ a') + ' (' + M('a > 0') + '), ' + M('q: ' + lo + ' ≤ x ≤ ' + hi) + '일 때, ' + M('p') + '가 ' + M('q') + '이기 위한 필요조건이 되도록 하는 ' + M('a') + '의 최솟값은?', ...num(v), steps: ['필요조건 → ' + M('q ⇒ p') + ' → ' + M('Q ⊂ P'), M('P = {x | -a ≤ x ≤ a}') + '가 ' + M('[' + lo + ', ' + hi + ']') + '를 포함해야 해요: ' + M('-a ≤ ' + lo) + ', ' + M(hi + ' ≤ a'), M('a ≥ ' + v) + ' → 최솟값 ' + v]}; }] });

  add({ id: 'F', line: 'F', name: '종합 연계 문제', key: '집합의 연산·원소의 개수와 명제의 진리집합을 이어서 풀어요.', pre: ['A4', 'B3'], gen: [
    () => { const n = R(4, 7), k = R(2, 3), A = Array.from({ length: n }, (_, i) => i + 1), F = x => { let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; }, v = F(n) / (F(k) * F(n - k));
      return { q: '집합 ' + M(st(A)) + '의 부분집합 중 원소의 개수가 ' + k + '인 것의 개수는?', ...num(v), steps: ['[조합] ' + n + '개에서 ' + k + '개를 순서 없이 고르기', M('{}_{' + n + '}C_{' + k + '} = ' + v)]}; },
    () => { const n = R(12, 20), a = R(2, 3), b = a === 2 ? 3 : 2, cnt = x => Math.floor(n / x), v = cnt(a) + cnt(b) - cnt(6);
      return { q: '전체집합 ' + M('U = {1, 2, …, ' + n + '}') + '에서 두 조건 ' + M('p: x는 ' + a + '의 배수') + ', ' + M('q: x는 ' + b + '의 배수') + '의 진리집합을 ' + M('P, Q') + '라 할 때, ' + M('n(P ∪ Q)') + '의 값은?', ...num(v), svg: G.venn({ a: 'P', b: 'Q', shade: ['A-B', 'AB', 'B-A'] }), steps: [M('n(P) = ' + cnt(a) + ', n(Q) = ' + cnt(b)) + ', ' + M('P ∩ Q') + '는 6의 배수 ' + cnt(6) + '개', M(cnt(a) + ' + ' + cnt(b) + ' - ' + cnt(6) + ' = ' + v)]}; },
    () => { const c = R(2, 6), a = c + R(2, 8), b = c + R(2, 8);
      return { q: M('n(A) = ' + a + ', n(B) = ' + b + ', n(A ∩ B) = ' + c) + '일 때, ' + M('n(A - B) + n(B - A)') + '의 값은?', ...num(a + b - 2 * c), svg: G.venn({ shade: ['A-B', 'B-A'] }), steps: [M('n(A - B) = ' + a + ' - ' + c + ' = ' + (a - c)), M('n(B - A) = ' + b + ' - ' + c + ' = ' + (b - c)), '합 ' + (a + b - 2 * c)]}; },
    () => { const lo = R(-3, 1), hi = lo + R(2, 6), v = hi - lo + 1;
      return { q: '두 조건 ' + M('p: ' + lo + ' ≤ x ≤ ' + hi) + ', ' + M('q: x ≤ a') + '에 대하여 ' + M('p') + '가 ' + M('q') + '이기 위한 충분조건이 되도록 하는 정수 ' + M('a') + '의 최솟값을 ' + M('m') + '이라 할 때, ' + M('p') + '를 만족하는 정수 ' + M('x') + '의 개수와 ' + M('m') + '의 합은?', ...num(v + hi), steps: ['[충분조건] ' + M('P ⊂ Q') + ' → ' + M('a ≥ ' + hi) + ' → ' + M('m = ' + hi), '[진리집합] 정수 ' + M('x') + ': ' + lo + '부터 ' + hi + '까지 ' + v + '개', M(v + ' + ' + (hi < 0 ? '(' + hi + ')' : hi) + ' = ' + (v + hi))]}; }] });

  MK.unit('cm2-set', '집합과 명제', { A: '집합', B: '명제' }, C);
})();
