/* 공통수학2 Ⅲ. 함수와 그래프 — 내신 대비 생성기 */
(function () {
  'use strict';
  const { R, NZ, pick, shuf, ap, sg, T, px, mc, M, num } = MK;
  const G = (typeof GEO !== 'undefined' ? GEO : globalThis.GEO);
  const lf = (a, b) => T([[a, 'x'], [b, '']]);
  const fr = (n, d) => (d === 1 ? '' + n : '\\frac{' + n + '}{' + d + '}');
  const st = a => '{' + [...new Set(a)].sort((x, y) => x - y).join(', ') + '}';
  const F = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const ratE = (k, p, q) => 'y = \\frac{' + k + '}{' + (p ? 'x ' + sg(-p) : 'x') + '}' + (q ? ' ' + sg(q) : '');
  const sqE = (a, p, q) => 'y = ' + (a < 0 ? '-' : '') + '\\sqrt{' + (p ? 'x ' + sg(-p) : 'x') + '}' + (q ? ' ' + sg(q) : '');
  const C = [], add = o => C.push(o);

  /* A. 함수 */
  add({ id: 'A1', line: 'A', name: '함수의 뜻', key: '$X$의 각 원소에 $Y$의 원소가 **오직 하나씩** 대응하면 함수. $X$는 정의역, $Y$는 공역, 함숫값 전체의 집합은 치역.', pre: [], gen: [
    () => { const a = NZ(-4, 4), b = R(-6, 6), k = R(-4, 5);
      return { q: '함수 ' + M('f(x) = ' + lf(a, b)) + '에 대하여 ' + M('f(' + k + ')') + '의 값은?', ...num(a * k + b), steps: [M('x') + ' 자리에 ' + k + '를 넣어요.', M('f(' + k + ') = ' + (a === 1 ? '' : a === -1 ? '-' : a + ' × ') + ap(k) + (b ? (b > 0 ? ' + ' + b : ' - ' + (-b)) : '') + ' = ' + (a * k + b))]}; },
    () => { const b = R(-4, 4), c = R(-5, 5), p = R(-3, 3), q = R(-3, 3), f = x => x * x + b * x + c;
      return { q: '함수 ' + M('f(x) = ' + px([c, b, 1])) + '에 대하여 ' + M('f(' + p + ') + f(' + q + ')') + '의 값은?', ...num(f(p) + f(q)), steps: [M('f(' + p + ') = ' + f(p)) + ',  ' + M('f(' + q + ') = ' + f(q)), '합 ' + (f(p) + f(q))]}; },
    () => { const X = shuf([-3, -2, -1, 0, 1, 2, 3]).slice(0, 4), Y = X.map(x => x * x);
      return { q: '정의역이 ' + M('X = ' + st(X)) + '인 함수 ' + M('f(x) = x^2') + '의 치역은?', ...mc(M(st(Y)), [M(st(X)), M(st(X.map(x => 2 * x))), M(st(X.map(x => Math.abs(x))))], () => M(st(Y.concat([R(5, 9)])))), steps: ['각 원소의 함숫값: ' + X.map(x => M('f(' + x + ') = ' + x * x)).join(', '), '같은 값은 한 번만 → 치역 ' + M(st(Y))]}; },
    () => { const a = R(1, 4), b = R(1, 4), c = R(1, 3), f = x => (x >= 0 ? x + c : -x * x + a);
      return { q: '함수 ' + M('f(x)') + '가 ' + M('x ≥ 0') + '일 때 ' + M('f(x) = x + ' + c) + ', ' + M('x < 0') + '일 때 ' + M('f(x) = -x^2 + ' + a) + '이다. ' + M('f(' + b + ') + f(-' + b + ')') + '의 값은?', ...num(f(b) + f(-b)), steps: [M(b + ' ≥ 0') + ' → ' + M('f(' + b + ') = ' + b + ' + ' + c + ' = ' + f(b)), M('-' + b + ' < 0') + ' → ' + M('f(-' + b + ') = -(' + (-b) + ')^2 + ' + a + ' = ' + f(-b)), '합 ' + (f(b) + f(-b))]}; }] });

  add({ id: 'A2', line: 'A', name: '일대일함수와 일대일대응', key: '서로 다른 $x$에 서로 다른 함숫값이 대응하면 일대일함수. 여기에 치역 = 공역이면 일대일대응.', pre: ['A1'], gen: [
    () => { const a = NZ(-3, 3), b = R(-4, 4);
      return { q: '실수 전체의 집합에서 실수 전체의 집합으로의 함수 중 **일대일대응**인 것은?', ...mc(M('y = ' + lf(a, b)), [M('y = x^2'), M('y = |x|'), M('y = ' + R(1, 5))], null), steps: ['일차함수(기울기 ≠ 0)는 서로 다른 ' + M('x') + '에 서로 다른 ' + M('y') + ', 치역도 실수 전체 → 일대일대응', M('y = x^2') + ', ' + M('y = |x|') + '는 ' + M('x = 1, -1') + '에서 같은 값, 상수함수는 모두 같은 값 → 일대일이 아님']}; },
    () => { const p = NZ(-4, 4), q = R(-5, 5);
      return { q: '함수 ' + M('f(x) = (a ' + sg(-p) + ')x ' + sg(q)) + '가 실수 전체에서 일대일대응이 되지 **않도록** 하는 ' + M('a') + '의 값은?', ...num(p), steps: ['기울기가 0이면 상수함수 → 일대일대응이 아님', M('a ' + sg(-p) + ' = 0') + ' → ' + M('a = ' + p)]}; },
    () => { const n = R(3, 5);
      return { q: '집합 ' + M('X = {1, 2, …, ' + n + '}') + '에서 ' + M('X') + '로의 일대일대응의 개수는?', ...num(F(n)), steps: ['1에 ' + n + '가지, 2에 ' + (n - 1) + '가지, … (겹치면 안 됨)', M(n + '! = ' + F(n))]}; },
    () => { const m = R(2, 4), n = m + R(1, 2), v = F(n) / F(n - m);
      return { q: '원소가 ' + m + '개인 집합 ' + M('X') + '에서 원소가 ' + n + '개인 집합 ' + M('Y') + '로의 일대일함수의 개수는?', ...num(v), steps: ['서로 다른 원소에 서로 다른 값 → 순열', M('{}_{' + n + '}P_{' + m + '} = ' + v)]}; }] });

  add({ id: 'A3', line: 'A', name: '합성함수', key: '$(f ∘ g)(x) = f(g(x))$ — **안쪽 $g$부터** 계산해요. 일반적으로 $f ∘ g ≠ g ∘ f$.', pre: ['A1'], gen: [
    () => { const a = NZ(-3, 3), b = R(-4, 4), c = NZ(-3, 3), d = R(-4, 4), k = R(-3, 3), g = c * k + d;
      return { q: M('f(x) = ' + lf(a, b)) + ', ' + M('g(x) = ' + lf(c, d)) + '일 때, ' + M('(f ∘ g)(' + k + ')') + '의 값은?', ...num(a * g + b), steps: ['안쪽 먼저: ' + M('g(' + k + ') = ' + g), M('f(' + g + ') = ' + (a * g + b))]}; },
    () => { const a = NZ(-3, 3), b = R(-4, 4), c = NZ(-3, 3), d = R(-4, 4), k = R(-3, 3), f = a * k + b;
      return { q: M('f(x) = ' + lf(a, b)) + ', ' + M('g(x) = ' + lf(c, d)) + '일 때, ' + M('(g ∘ f)(' + k + ')') + '의 값은?', ...num(c * f + d), steps: [M('g ∘ f') + '는 ' + M('f') + '를 먼저: ' + M('f(' + k + ') = ' + f), M('g(' + f + ') = ' + (c * f + d))]}; },
    () => { const a = NZ(-3, 3), b = NZ(-4, 4), c = NZ(-3, 3), d = NZ(-4, 4), fg = lf(a * c, a * d + b), gf = lf(a * c, c * b + d);
      return { q: M('f(x) = ' + lf(a, b)) + ', ' + M('g(x) = ' + lf(c, d)) + '일 때, ' + M('(f ∘ g)(x)') + '는?', ...mc(M(fg), [M(gf), M(lf(a + c, b + d)), M(lf(a * c, b * d))], () => M(lf(a * c, a * d + b + NZ(-2, 2)))), steps: [M('f(g(x)) = ' + a + '(' + lf(c, d) + ') ' + sg(b)), '= ' + M(fg)]}; },
    () => { let a, c, d, b; do { a = pick([2, 3, -1, -2]); c = pick([2, 3, -1, -2]); d = NZ(-3, 3); b = d * (1 - a) / (1 - c); } while (a === c || !Number.isInteger(b));
      return { q: M('f(x) = ' + lf(a, 0).replace(' + 0', '') + ' + b') + ', ' + M('g(x) = ' + lf(c, d)) + '에 대하여 ' + M('f ∘ g = g ∘ f') + '일 때, 상수 ' + M('b') + '의 값은?', ...num(b), steps: [M('f(g(x)) = ' + a * c + 'x + ' + ap(a * d) + ' + b'), M('g(f(x)) = ' + a * c + 'x + ' + ap(c) + 'b + ' + ap(d)), '상수항 비교: ' + M(a * d + ' + b = ' + c + 'b + ' + ap(d)) + ' → ' + M('b = ' + b)]}; }] });

  add({ id: 'A4', line: 'A', name: '역함수', key: '$y = f(x)$를 $x$에 대해 풀고 $x$와 $y$를 바꾸면 역함수. $f^{-1}(b) = a ⇔ f(a) = b$.', pre: ['A2', 'A3'], gen: [
    () => { const a = NZ(-3, 3), b = R(-5, 5), t = R(-3, 4), k = a * t + b;
      return { q: '함수 ' + M('f(x) = ' + lf(a, b)) + '에 대하여 ' + M('f^{-1}(' + k + ')') + '의 값은?', ...num(t), steps: [M('f^{-1}(' + k + ') = t') + '라 하면 ' + M('f(t) = ' + k), M(lf(a, b).replace(/x/g, 't') + ' = ' + k) + ' → ' + M('t = ' + t)]}; },
    () => { const a = pick([2, 3, 4]), b = NZ(-5, 5), ans = M('f^{-1}(x) = \\frac{x ' + sg(-b) + '}{' + a + '}');
      return { q: '함수 ' + M('f(x) = ' + lf(a, b)) + '의 역함수는?', ...mc(ans, [M('f^{-1}(x) = \\frac{x ' + sg(b) + '}{' + a + '}'), M('f^{-1}(x) = ' + lf(a, -b)), M('f^{-1}(x) = \\frac{1}{' + lf(a, b) + '}')], null), steps: [M('y = ' + lf(a, b)) + '를 ' + M('x') + '에 대해 풀면 ' + M('x = \\frac{y ' + sg(-b) + '}{' + a + '}'), M('x') + '와 ' + M('y') + '를 바꿔요 → ' + ans, M('\\frac{1}{f(x)}') + '와 헷갈리지 않기!']}; },
    () => { const c = R(1, 5), t = R(1, 5);
      return { q: M('x ≥ 0') + '에서 정의된 함수 ' + M('f(x) = x^2 + ' + c) + '에 대하여 ' + M('f^{-1}(' + (t * t + c) + ')') + '의 값은?', ...num(t), steps: [M('f(t) = ' + (t * t + c)) + ' → ' + M('t^2 = ' + t * t), M('t ≥ 0') + '이므로 ' + M('t = ' + t)]}; },
    () => { const a = pick([1, -1, 2]), b = NZ(-3, 3), c = pick([1, -1, 3]), d = NZ(-3, 3), t = R(-3, 3), k = a * (c * t + d) + b;
      return { q: M('f(x) = ' + lf(a, b)) + ', ' + M('g(x) = ' + lf(c, d)) + '일 때, ' + M('(f ∘ g)^{-1}(' + k + ')') + '의 값은?', ...num(t), steps: [M('(f ∘ g)^{-1}(' + k + ') = t') + ' ⇔ ' + M('f(g(t)) = ' + k), M('f(g(t)) = ' + lf(a * c, a * d + b).replace(/x/g, 't') + ' = ' + k) + ' → ' + M('t = ' + t), '(참고: ' + M('(f ∘ g)^{-1} = g^{-1} ∘ f^{-1}') + ')']}; }] });

  /* B. 유리함수와 무리함수 */
  add({ id: 'B1', line: 'B', name: '유리식', key: '분수식은 인수분해해서 약분하고, 분모를 통분해서 더하고 빼요. $\\frac{1}{AB} = \\frac{1}{B - A}(\\frac{1}{A} - \\frac{1}{B})$ (부분분수)', pre: [], gen: [
    () => { const a = NZ(-6, 6);
      return { q: M('\\frac{x^2 - ' + a * a + '}{x ' + sg(-a) + '}') + '를 간단히 하면? (단, ' + M('x ≠ ' + a) + ')', ...mc(M(lin(-a)), [M(lin(a)), M('x^2 ' + sg(a)), M('\\frac{1}{x ' + sg(a) + '}')], null), steps: ['분자 인수분해: ' + M('(x + ' + Math.abs(a) + ')(x - ' + Math.abs(a) + ')'), '분모와 같은 인수를 약분 → ' + M(lin(-a))]}; },
    () => { let a, b; do { a = NZ(-4, 4); b = NZ(-4, 4); } while (a === b);
      const ans = M('\\frac{' + (a - b) + '}{(x ' + sg(-a) + ')(x ' + sg(-b) + ')}');
      return { q: M('\\frac{1}{x ' + sg(-a) + '} - \\frac{1}{x ' + sg(-b) + '}') + '를 계산하면?', ...mc(ans, [M('\\frac{' + (b - a) + '}{(x ' + sg(-a) + ')(x ' + sg(-b) + ')}'), M('\\frac{0}{x}').replace('0', '' + (a + b)), M('\\frac{1}{' + (b - a) + '}')], null), steps: ['통분: 분모 ' + M('(x ' + sg(-a) + ')(x ' + sg(-b) + ')'), '분자 ' + M('(x ' + sg(-b) + ') - (x ' + sg(-a) + ') = ' + (a - b)), ans]}; },
    () => { const n = R(3, 9), ans = M('\\frac{' + n + '}{' + (n + 1) + '}');
      return { q: M('\\frac{1}{1×2} + \\frac{1}{2×3} + \\cdots + \\frac{1}{' + n + '×' + (n + 1) + '}') + '의 값은?', ...mc(ans, [M('\\frac{' + (n + 1) + '}{' + (n + 2) + '}'), M('\\frac{1}{' + (n + 1) + '}'), M('\\frac{' + (n - 1) + '}{' + n + '}')], null), steps: ['부분분수: ' + M('\\frac{1}{k(k + 1)} = \\frac{1}{k} - \\frac{1}{k + 1}'), '이웃한 항이 지워져요: ' + M('1 - \\frac{1}{2} + \\frac{1}{2} - \\frac{1}{3} + \\cdots - \\frac{1}{' + (n + 1) + '}'), '= ' + M('1 - \\frac{1}{' + (n + 1) + '} = ') + ans]}; },
    () => { let p, q; do { p = NZ(-3, 3); q = NZ(-3, 3); } while (p === q);
      const A = NZ(-4, 4), B = NZ(-4, 4), c = A + B, d = -A * q - B * p;
      return { q: M('\\frac{' + lf(c, d) + '}{(x ' + sg(-p) + ')(x ' + sg(-q) + ')} = \\frac{a}{x ' + sg(-p) + '} + \\frac{b}{x ' + sg(-q) + '}') + '가 항등식일 때, ' + M('ab') + '의 값은?', ...num(A * B), steps: ['양변에 분모를 곱하면 ' + M(lf(c, d) + ' = a(x ' + sg(-q) + ') + b(x ' + sg(-p) + ')'), M('x = ' + p) + ' 대입: ' + M((c * p + d) + ' = ' + (p - q) + 'a') + ' → ' + M('a = ' + A), M('x = ' + q) + ' 대입: ' + M((c * q + d) + ' = ' + (q - p) + 'b') + ' → ' + M('b = ' + B), M('ab = ' + A * B)]}; }] });

  add({ id: 'B2', line: 'B', name: '유리함수의 그래프', key: '$y = \\frac{k}{x - p} + q$는 $y = \\frac{k}{x}$를 $x$축으로 $p$, $y$축으로 $q$만큼 평행이동한 것. 점근선은 $x = p$, $y = q$.', pre: ['B1'], gen: [
    () => { const k = NZ(-4, 4), p = NZ(-3, 3), q = NZ(-3, 3);
      return { q: '유리함수 ' + M(ratE(k, p, q)) + '의 그래프의 두 점근선의 방정식이 ' + M('x = a') + ', ' + M('y = b') + '일 때, ' + M('a + b') + '의 값은?', ...num(p + q), svg: G.plane({ fns: [{ f: x => k / (x - p) + q }], asym: [{ x: p }, { y: q }], range: [p - 6, p + 6, q - 6, q + 6] }), steps: ['분모가 0이 되는 ' + M('x = ' + p) + '와 더해진 상수 ' + M('y = ' + q) + '가 점근선', M('a + b = ' + (p + q))]}; },
    () => { const k = NZ(-4, 4), p = NZ(-4, 4), q = NZ(-3, 3);
      return { q: '유리함수 ' + M(ratE(k, p, q)) + '의 정의역은?', ...mc(M('{x | x ≠ ' + p + '인 실수}'), [M('{x | x ≠ ' + (-p) + '인 실수}'), M('{x | x ≠ ' + q + '인 실수}'), M('실수 전체')], () => M('{x | x ≠ ' + (p + NZ(-3, 3)) + '인 실수}')), steps: ['분모가 0이 되면 안 돼요: ' + M('x ' + sg(-p) + ' ≠ 0'), M('x ≠ ' + p)]}; },
    () => { const p = NZ(-3, 3), q = NZ(-3, 3), x0 = p + NZ(-3, 3), k = NZ(-4, 4) * (x0 - p), y0 = q + k / (x0 - p);
      return { q: '유리함수 ' + M('y = \\frac{k}{x ' + sg(-p) + '} ' + sg(q)) + '의 그래프가 점 ' + M('(' + x0 + ', ' + y0 + ')') + '을 지날 때, 상수 ' + M('k') + '의 값은?', ...num(k), steps: ['대입: ' + M(y0 + ' = \\frac{k}{' + (x0 - p) + '} ' + sg(q)), M('\\frac{k}{' + (x0 - p) + '} = ' + (y0 - q)) + ' → ' + M('k = ' + k)]}; },
    () => { const k = NZ(-4, 4), p = NZ(-3, 3), q = NZ(-3, 3), r = k - q * p;
      return { q: '유리함수 ' + M('y = \\frac{' + lf(q, r) + '}{x ' + sg(-p) + '}') + '를 ' + M('y = \\frac{k}{x - a} + b') + ' 꼴로 나타낼 때, ' + M('k') + '의 값은?', ...num(k), svg: G.plane({ fns: [{ f: x => k / (x - p) + q }], asym: [{ x: p }, { y: q }], range: [p - 6, p + 6, q - 6, q + 6] }), steps: ['분자를 분모로 나눠요: ' + M(lf(q, r) + ' = ' + q + '(x ' + sg(-p) + ') ' + sg(k)), M('y = \\frac{' + k + '}{x ' + sg(-p) + '} ' + sg(q)) + ' → ' + M('k = ' + k)]}; }] });

  add({ id: 'B3', line: 'B', name: '무리함수의 그래프', key: '$y = \\sqrt{a(x - p)} + q$는 $y = \\sqrt{ax}$를 평행이동한 것. 근호 안이 0 이상이어야 하고, 그래프는 점 $(p, q)$에서 시작해요.', pre: ['B2'], gen: [
    () => { const p = NZ(-4, 4), q = NZ(-3, 3);
      return { q: '무리함수 ' + M(sqE(1, p, q)) + '의 정의역은?', ...mc(M('{x | x ≥ ' + p + '}'), [M('{x | x ≥ ' + (-p) + '}'), M('{x | x ≤ ' + p + '}'), M('{x | x ≥ ' + q + '}')], () => M('{x | x ≥ ' + (p + NZ(-3, 3)) + '}')), svg: G.plane({ fns: [{ f: x => Math.sqrt(x - p) + q, from: p }], pts: [[p, q, '']] }), steps: ['근호 안이 0 이상: ' + M('x ' + sg(-p) + ' ≥ 0') + ' → ' + M('x ≥ ' + p)]}; },
    () => { const p = NZ(-4, 4), q = NZ(-3, 3), s = pick([1, -1]);
      return { q: '무리함수 ' + M(sqE(s, p, q)) + '의 치역은?', ...mc(M('{y | y ' + (s > 0 ? '≥' : '≤') + ' ' + q + '}'), [M('{y | y ' + (s > 0 ? '≤' : '≥') + ' ' + q + '}'), M('{y | y ≥ ' + p + '}'), M('{y | y ≥ ' + (-q) + '}')], () => M('{y | y ≥ ' + (q + NZ(-3, 3)) + '}')), svg: G.plane({ fns: [{ f: x => s * Math.sqrt(x - p) + q, from: p }], pts: [[p, q, '']] }), steps: [M('\\sqrt{x ' + sg(-p) + '} ≥ 0') + (s > 0 ? '' : ', 앞에 ' + M('-') + '가 있으면 ' + M('-\\sqrt{\\cdot} ≤ 0')), '그래서 ' + M('y ' + (s > 0 ? '≥' : '≤') + ' ' + q)]}; },
    () => { const a = pick([1, 2, 3]), c = R(-3, 3), x0 = R(0, 4), m = R(1, 4), b = m * m - a * x0;
      return { q: '무리함수 ' + M('y = \\sqrt{' + T([[a, 'x'], [1, 'b']]) + '} ' + sg(c)) + '의 그래프가 점 ' + M('(' + x0 + ', ' + (m + c) + ')') + '을 지날 때, 상수 ' + M('b') + '의 값은?', ...num(b), steps: ['대입: ' + M((m + c) + ' = \\sqrt{' + a * x0 + ' + b} ' + sg(c)), M('\\sqrt{' + a * x0 + ' + b} = ' + m) + ' → 제곱: ' + M(a * x0 + ' + b = ' + m * m), M('b = ' + b)]}; },
    () => { const p = NZ(-3, 3), q = NZ(-3, 3), a = 2 * p;
      return { q: '무리함수 ' + M('y = \\sqrt{2x - a} + b') + '의 그래프가 점 ' + M('(' + p + ', ' + q + ')') + '에서 시작할 때, 상수 ' + M('a, b') + '에 대하여 ' + M('a + b') + '의 값은?', ...num(a + q), svg: G.plane({ fns: [{ f: x => Math.sqrt(2 * x - a) + q, from: p }], pts: [[p, q, '']] }), steps: ['시작점에서는 근호 안이 0: ' + M('2×' + ap(p) + ' - a = 0') + ' → ' + M('a = ' + a), '그때 ' + M('y = b = ' + q), M('a + b = ' + (a + q))]}; }] });

  add({ id: 'F', line: 'F', name: '종합 연계 문제', key: '합성·역함수와 유리·무리함수의 그래프를 이어서 풀어요.', pre: ['A4', 'B3'], gen: [
    () => { const a = pick([1, 2, -1]), b = NZ(-3, 3), c = NZ(-3, 3), d = R(-3, 3), t = R(-3, 3), g = c * d + 0, k = a * t + b, gk = lf(c, 0);
      const x0 = (a * t + b - 0); // f(t) = k
      return { q: M('f(x) = ' + lf(a, b)) + ', ' + M('g(x) = ' + lf(1, k - (d))) + '일 때, ' + M('(f^{-1} ∘ g)(' + d + ')') + '의 값은?', ...num(t), steps: ['[합성] ' + M('g(' + d + ') = ' + k), '[역함수] ' + M('f^{-1}(' + k + ') = s') + ' ⇔ ' + M('f(s) = ' + k) + ' → ' + M('s = ' + t)]}; },
    () => { const p = NZ(-3, 3), q = NZ(-3, 3), dd = pick([1, -1, 2, -2]), x0 = p + dd, k = dd * NZ(-3, 3);
      return { q: '유리함수 ' + M('y = \\frac{k}{x}') + '의 그래프를 ' + M('x') + '축의 방향으로 ' + p + '만큼, ' + M('y') + '축의 방향으로 ' + q + '만큼 평행이동한 그래프가 점 ' + M('(' + x0 + ', ' + (q + k / (x0 - p)) + ')') + '을 지날 때, ' + M('k') + '의 값은?', ...num(k), steps: ['[평행이동] ' + M('y = \\frac{k}{x ' + sg(-p) + '} ' + sg(q)), '[대입] ' + M((q + k / (x0 - p)) + ' = \\frac{k}{' + (x0 - p) + '} ' + sg(q)) + ' → ' + M('k = ' + k)].filter(Boolean)}; },
    () => { const p = NZ(-2, 2), q = R(-2, 3), k = pick([2, 3, 4, 6]) * pick([1, 1]), m = p + 1, n = p + k, f = x => k / (x - p) + q;
      return { q: M(m + ' ≤ x ≤ ' + n) + '에서 유리함수 ' + M(ratE(k, p, q)) + '의 최댓값과 최솟값의 합은?', ...num(f(m) + f(n)), svg: G.plane({ fns: [{ f, from: p + 0.05 }], asym: [{ x: p }, { y: q }], range: [p - 2, p + k + 2, q - 2, q + k + 2] }), steps: ['[그래프] ' + M('k > 0') + '이고 ' + M('x > ' + p) + '인 부분은 오른쪽으로 갈수록 감소', '최댓값 ' + M('f(' + m + ') = ' + f(m)) + ', 최솟값 ' + M('f(' + n + ') = ' + f(n)), '합 ' + (f(m) + f(n))]}; },
    () => { const p = NZ(-3, 3), q = R(-2, 3), t = R(1, 4), k = q + t, v = t * t + p;
      return { q: '함수 ' + M(sqE(1, p, q)) + '의 역함수를 ' + M('g(x)') + '라 할 때, ' + M('g(' + k + ')') + '의 값은?', ...num(v), svg: G.plane({ fns: [{ f: x => Math.sqrt(x - p) + q, from: p }, { f: x => (x - q) ** 2 + p, from: q, cls: 'gl2' }], lines: [[1, -1, 0, 'gd']] }), steps: ['[역함수] ' + M('g(' + k + ') = s') + ' ⇔ ' + M('f(s) = ' + k), '[무리함수] ' + M('\\sqrt{s ' + sg(-p) + '} ' + sg(q) + ' = ' + k) + ' → ' + M('\\sqrt{s ' + sg(-p) + '} = ' + t), M('s = ' + v)]}; }] });

  const lin = r => (r === 0 ? 'x' : T([[1, 'x'], [-r, '']]));
  MK.unit('cm2-fn', '함수와 그래프', { A: '함수', B: '유리함수와 무리함수' }, C);
})();
