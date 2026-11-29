/* 공통수학2 Ⅰ. 도형의 방정식 — 내신 대비 생성기 (좌표평면 그림 포함) */
(function () {
  'use strict';
  const { R, NZ, pick, ap, sg, T, mc, M, num } = MK;
  const G = (typeof GEO !== 'undefined' ? GEO : globalThis.GEO);
  const TR = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
  const tri = () => { const [a, b, c] = pick(TR); return [a * pick([1, -1]), b * pick([1, -1]), c]; };
  const P = (n, x, y) => M(n + '(' + x + ', ' + y + ')');
  const pr = (x, y) => '(' + x + ', ' + y + ')';
  const yl = (m, k) => 'y = ' + T([[m, 'x'], [k, '']]);
  const gl = (a, b, c) => T([[a, 'x'], [b, 'y'], [c, '']]) + ' = 0';
  const sq = (v, a) => (a === 0 ? v + '^2' : '(' + v + ' ' + sg(-a) + ')^2');
  const circ = (a, b, r2) => sq('x', a) + ' + ' + sq('y', b) + ' = ' + r2;
  const C = [], add = o => C.push(o);

  /* A. 평면좌표 */
  add({ id: 'A1', line: 'A', name: '두 점 사이의 거리', key: '$A(x_1, y_1)$, $B(x_2, y_2)$ 사이의 거리 $AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$', pre: [], gen: [
    () => {
      const [dx, dy, d] = tri(), x1 = R(-3, 3), y1 = R(-3, 3), x2 = x1 + dx, y2 = y1 + dy;
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + ' 사이의 거리는?', ...num(d), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']], segs: [[x1, y1, x2, y2], [x1, y1, x2, y1, 'gd'], [x2, y1, x2, y2, 'gd']] }), steps: [
        '가로 차이 ' + M('|' + x2 + ' - ' + ap(x1) + '| = ' + Math.abs(dx)) + ', 세로 차이 ' + M('|' + y2 + ' - ' + ap(y1) + '| = ' + Math.abs(dy)),
        '피타고라스 정리: ' + M('AB = \\sqrt{' + dx * dx + ' + ' + dy * dy + '} = \\sqrt{' + d * d + '} = ' + d)]};
    },
    () => {
      const [x, y, d] = tri();
      return { q: '원점 ' + M('O') + '와 점 ' + P('P', x, y) + ' 사이의 거리는?', ...num(d), steps: [M('OP = \\sqrt{' + ap(x) + '^2 + ' + ap(y) + '^2} = \\sqrt{' + d * d + '} = ' + d)]};
    },
    () => {
      let x1, y1, x2, y2, a; do { x1 = R(-4, 4); y1 = NZ(-4, 4); x2 = R(-4, 4); y2 = NZ(-4, 4); a = (x2 * x2 + y2 * y2 - x1 * x1 - y1 * y1) / (2 * (x2 - x1)); } while (x1 === x2 || !Number.isInteger(a) || Math.abs(a) > 8);
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '에서 같은 거리에 있는 ' + M('x') + '축 위의 점 ' + M('P(a, 0)') + '의 ' + M('a') + '의 값은?', ...num(a), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']] }), steps: [
        M('AP^2 = BP^2') + ': ' + M('(a ' + sg(-x1) + ')^2 + ' + y1 * y1 + ' = (a ' + sg(-x2) + ')^2 + ' + y2 * y2),
        '전개하면 ' + M('a^2') + '이 지워져요: ' + M(T([[-2 * x1, 'a']]) + ' + ' + (x1 * x1 + y1 * y1) + ' = ' + T([[-2 * x2, 'a']]) + ' + ' + (x2 * x2 + y2 * y2)),
        M('a = ' + a)]};
    },
    () => {
      const [dx, dy, d] = tri(), x1 = R(-3, 3), y = R(-3, 3), x2 = x1 + dx;
      return { q: '두 점 ' + M('A(' + x1 + ', a)') + ', ' + P('B', x2, y) + ' 사이의 거리가 ' + d + '일 때, 가능한 모든 실수 ' + M('a') + '의 값의 합은?', ...num(2 * y), steps: [
        M('(' + x2 + ' - ' + ap(x1) + ')^2 + (' + y + ' - a)^2 = ' + d * d) + ' → ' + M('(a ' + sg(-y) + ')^2 = ' + dy * dy),
        M('a ' + sg(-y) + ' = ±' + Math.abs(dy)) + ' → ' + M('a = ' + (y + Math.abs(dy)) + ', ' + (y - Math.abs(dy))), '합 ' + 2 * y]};
    }] });

  add({ id: 'A2', line: 'A', name: '선분의 내분점과 무게중심', key: '$AB$를 $m : n$으로 내분하는 점: $(\\frac{mx_2 + nx_1}{m + n}, \\frac{my_2 + ny_1}{m + n})$. 무게중심: 세 꼭짓점 좌표의 평균.', pre: ['A1'], gen: [
    () => {
      const x1 = R(-5, 5), y1 = R(-5, 5), x2 = x1 + 2 * NZ(-3, 3), y2 = y1 + 2 * NZ(-3, 3), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '를 잇는 선분 ' + M('AB') + '의 중점의 좌표는?', ...mc(M(pr(mx, my)), [M(pr(my, mx)), M(pr(x2 - x1, y2 - y1)), M(pr((x2 - x1) / 2, (y2 - y1) / 2))], () => M(pr(mx + NZ(-2, 2), my))), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']], segs: [[x1, y1, x2, y2]] }), steps: [
        '중점은 두 점 좌표의 평균', M('(\\frac{' + x1 + ' + ' + ap(x2) + '}{2}, \\frac{' + y1 + ' + ' + ap(y2) + '}{2}) = ' + pr(mx, my))]};
    },
    () => {
      const m = R(1, 3), n = pick([1, 2, 3].filter(v => v !== m)), x1 = R(-4, 4), y1 = R(-4, 4), dx = NZ(-2, 2), dy = NZ(-2, 2), x2 = x1 + (m + n) * dx, y2 = y1 + (m + n) * dy, px = x1 + m * dx, py = y1 + m * dy;
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '에 대하여 선분 ' + M('AB') + '를 ' + m + ' : ' + n + '로 내분하는 점의 좌표는?', ...mc(M(pr(px, py)), [M(pr(x1 + n * dx, y1 + n * dy)), M(pr((x1 + x2) / 2, (y1 + y2) / 2)), M(pr(px, py + (m + n)))], () => M(pr(px + NZ(-2, 2), py))), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']], segs: [[x1, y1, x2, y2]] }), steps: [
        M('x = \\frac{' + m + '×' + ap(x2) + ' + ' + n + '×' + ap(x1) + '}{' + (m + n) + '} = ' + px) + ',  ' + M('y = \\frac{' + m + '×' + ap(y2) + ' + ' + n + '×' + ap(y1) + '}{' + (m + n) + '} = ' + py),
        '(' + M('B') + '쪽 좌표에 ' + m + ', ' + M('A') + '쪽 좌표에 ' + n + '을 곱해요 — 엇갈려 곱하기)']};
    },
    () => {
      const gx = R(-3, 3), gy = R(-3, 3), x1 = R(-5, 5), y1 = R(-5, 5), x2 = R(-5, 5), y2 = R(-5, 5), x3 = 3 * gx - x1 - x2, y3 = 3 * gy - y1 - y2;
      return { q: '세 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + ', ' + P('C', x3, y3) + '을 꼭짓점으로 하는 삼각형의 무게중심의 좌표는?', ...mc(M(pr(gx, gy)), [M(pr(gy, gx)), M(pr(x1 + x2 + x3, y1 + y2 + y3)), M(pr(gx, -gy))], () => M(pr(gx + NZ(-2, 2), gy))), steps: [
        '무게중심 = 세 꼭짓점 좌표의 평균', M('(\\frac{' + x1 + ' + ' + ap(x2) + ' + ' + ap(x3) + '}{3}, \\frac{' + y1 + ' + ' + ap(y2) + ' + ' + ap(y3) + '}{3}) = ' + pr(gx, gy))]};
    },
    () => {
      const m = R(1, 3), n = R(1, 2), x1 = R(-4, 4), y1 = R(-4, 4), dx = NZ(-2, 2), dy = NZ(-2, 2), px = x1 + m * dx, py = y1 + m * dy, x2 = x1 + (m + n) * dx, y2 = y1 + (m + n) * dy;
      return { q: '점 ' + P('A', x1, y1) + '과 점 ' + M('B(a, b)') + '에 대하여 선분 ' + M('AB') + '를 ' + m + ' : ' + n + '로 내분하는 점이 ' + P('P', px, py) + '일 때, ' + M('a + b') + '의 값은?', ...num(x2 + y2), steps: [
        M(px + ' = \\frac{' + m + 'a + ' + n + '×' + ap(x1) + '}{' + (m + n) + '}') + ' → ' + M('a = ' + x2),
        M(py + ' = \\frac{' + m + 'b + ' + n + '×' + ap(y1) + '}{' + (m + n) + '}') + ' → ' + M('b = ' + y2), M('a + b = ' + (x2 + y2))]};
    }] });

  /* B. 직선의 방정식 */
  add({ id: 'B1', line: 'B', name: '직선의 방정식', key: '기울기 $m$, 점 $(x_1, y_1)$을 지나는 직선: $y - y_1 = m(x - x_1)$. 두 점을 지나면 먼저 기울기 $\\frac{y_2 - y_1}{x_2 - x_1}$을 구해요.', pre: ['A1'], gen: [
    () => {
      const m = NZ(-3, 3), a = R(-3, 3), b = R(-4, 4), k = b - m * a;
      return { q: '기울기가 ' + m + '이고 점 ' + M(pr(a, b)) + '을 지나는 직선의 ' + M('y') + '절편은?', ...num(k), svg: G.plane({ pts: [[a, b, '']] }), steps: [M('y ' + sg(-b) + ' = ' + m + '(x ' + sg(-a) + ')').replace('(x + 0)', 'x').replace('y + 0', 'y'), '정리하면 ' + M(yl(m, k)) + ' → ' + M('y') + '절편 ' + k]};
    },
    () => {
      let x1, x2, m; do { x1 = R(-4, 3); x2 = x1 + R(1, 3); m = NZ(-3, 3); } while (false);
      const y1 = R(-4, 4), y2 = y1 + m * (x2 - x1), k = y1 - m * x1;
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '를 지나는 직선의 방정식은?', ...mc(M(yl(m, k)), [M(yl(-m, k)), M(yl(m, -k || 1)), M(yl(m, y1))], () => M(yl(m, k + NZ(-2, 2)))), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']], lines: [[m, -1, k]] }), steps: [
        '기울기 ' + M('\\frac{' + y2 + ' - ' + ap(y1) + '}{' + x2 + ' - ' + ap(x1) + '} = ' + m), M('y ' + sg(-y1) + ' = ' + m + '(x ' + sg(-x1) + ')') + ' → ' + M(yl(m, k))]};
    },
    () => {
      const a = NZ(-4, 4), m = NZ(-3, 3), b = -m * a;
      return { q: M('x') + '절편이 ' + a + ', ' + M('y') + '절편이 ' + b + '인 직선의 기울기는?', ...num(m), svg: G.plane({ pts: [[a, 0, ''], [0, b, '']], lines: [[m, -1, b]] }), steps: ['두 점 ' + M(pr(a, 0)) + ', ' + M(pr(0, b)) + '을 지나요.', '기울기 ' + M('\\frac{' + b + ' - 0}{0 - ' + ap(a) + '} = ' + m)]};
    },
    () => {
      const m = NZ(-3, 3), c = R(-4, 4), t = NZ(-3, 4), k = c + m * t;
      return { q: '세 점 ' + P('A', 0, c) + ', ' + P('B', 1, c + m) + ', ' + M('C(' + t + ', k)') + '가 한 직선 위에 있을 때, ' + M('k') + '의 값은?', ...num(k), steps: ['직선 ' + M('AB') + ': 기울기 ' + m + ', ' + M('y') + '절편 ' + c + ' → ' + M(yl(m, c)), '점 ' + M('C') + '도 이 직선 위 → ' + M('k = ' + m + '×' + ap(t) + ' + ' + ap(c) + ' = ' + k)]};
    }] });

  add({ id: 'B2', line: 'B', name: '두 직선의 평행과 수직', key: '평행: 기울기가 같고 $y$절편이 달라요. 수직: 기울기의 곱이 $-1$. 일반형 $ax + by + c = 0$, $a\'x + b\'y + c\' = 0$이 수직이면 $aa\' + bb\' = 0$.', pre: ['B1'], gen: [
    () => {
      const m = NZ(-3, 3), c = R(-4, 4), a = R(-3, 3), b = R(-4, 4), k = b - m * a;
      return { q: '직선 ' + M(yl(m, c)) + '에 평행하고 점 ' + M(pr(a, b)) + '를 지나는 직선의 ' + M('y') + '절편은?', ...num(k), svg: G.plane({ pts: [[a, b, '']], lines: [[m, -1, c]] }), steps: ['평행 → 기울기 ' + m + '로 같음', M('y ' + sg(-b) + ' = ' + m + '(x ' + sg(-a) + ')') + ' → ' + M(yl(m, k)), M('y') + '절편 = ' + k]};
    },
    () => {
      const q = pick([2, 3, -2, -3]), c = R(-3, 3), a = R(-3, 3), b = R(-4, 4), m = -q, k = b - m * a;
      return { q: '직선 ' + M('y = \\frac{1}{' + q + '}x ' + sg(c)).replace('\\frac{1}{-', '-\\frac{1}{') + '에 수직이고 점 ' + M(pr(a, b)) + '를 지나는 직선의 ' + M('y') + '절편은?', ...num(k), steps: ['수직 → 기울기의 곱이 ' + M('-1') + ' → 기울기 ' + m, M('y ' + sg(-b) + ' = ' + m + '(x ' + sg(-a) + ')') + ' → ' + M(yl(m, k)), M('y') + '절편 = ' + k]};
    },
    () => {
      const p = NZ(-3, 3), a = NZ(-4, 5), r = a + p, q = R(2, 3), s = r - q * a, c1 = R(-4, 4), c2 = c1 + NZ(-3, 3);
      return { q: '두 직선 ' + M('y = (a ' + sg(p) + ')x ' + sg(c1)) + ', ' + M('y = (' + T([[q, 'a'], [s, '']]) + ')x ' + sg(c2)) + '가 평행할 때, 상수 ' + M('a') + '의 값은?', ...num(a), steps: ['평행 → 기울기가 같아요: ' + M('a ' + sg(p) + ' = ' + T([[q, 'a'], [s, '']])), M('a = ' + a) + ' (' + M('y') + '절편 ' + c1 + ', ' + c2 + '로 서로 달라 일치하지 않음)']};
    },
    () => {
      let p, b, q, a; do { p = NZ(-3, 3); b = NZ(-4, 4); q = NZ(-3, 3); a = -b * q / p; } while (!Number.isInteger(a) || a === 0);
      const c = R(-5, 5), r = R(-5, 5);
      return { q: '두 직선 ' + M(gl(1, 0, 0).replace('x = 0', '') + T([[1, 'ax'], [b, 'y'], [c, '']]) + ' = 0') + ', ' + M(gl(p, q, r)) + '가 서로 수직일 때, 상수 ' + M('a') + '의 값은?', ...num(a), steps: ['일반형에서 수직 조건: ' + M("aa' + bb' = 0"), M('a×' + ap(p) + ' + ' + ap(b) + '×' + ap(q) + ' = 0') + ' → ' + M('a = ' + a)]};
    }] });

  add({ id: 'B3', line: 'B', name: '점과 직선 사이의 거리', key: '점 $(x_1, y_1)$과 직선 $ax + by + c = 0$ 사이의 거리: $\\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$', pre: ['B2'], gen: [
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13]]), d = R(1, 4), c = -n * d;
      return { q: '원점과 직선 ' + M(gl(a, b, c)) + ' 사이의 거리는?', ...num(d), svg: G.plane({ lines: [[a, b, c]], extra: [[0, 0]] }), steps: [M('\\frac{|' + c + '|}{\\sqrt{' + a + '^2 + ' + b + '^2}} = \\frac{' + (-c) + '}{' + n + '} = ' + d)]};
    },
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5], [3, -4, 5], [5, 12, 13]]), x = R(-3, 3), y = R(-3, 3), d = R(1, 3) * pick([1, -1]), c = n * d - a * x - b * y;
      return { q: '점 ' + M(pr(x, y)) + '와 직선 ' + M(gl(a, b, c)) + ' 사이의 거리는?', ...num(Math.abs(d)), svg: G.plane({ pts: [[x, y, '']], lines: [[a, b, c]] }), steps: [M('\\frac{|' + a + '×' + ap(x) + ' + ' + ap(b) + '×' + ap(y) + ' + ' + ap(c) + '|}{\\sqrt{' + a * a + ' + ' + b * b + '}} = \\frac{' + Math.abs(n * d) + '}{' + n + '} = ' + Math.abs(d))]};
    },
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, -3, 5], [5, 12, 13]]), c1 = R(-10, 10), k = R(1, 3), c2 = c1 + n * k * pick([1, -1]);
      return { q: '평행한 두 직선 ' + M(gl(a, b, c1)) + ', ' + M(gl(a, b, c2)) + ' 사이의 거리는?', ...num(k), steps: ['한 직선 위의 점에서 다른 직선까지의 거리 = ' + M('\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}'), M('\\frac{|' + c1 + ' - ' + ap(c2) + '|}{' + n + '} = ' + k)]};
    },
    () => {
      let x1, y1, x2, y2, x3, y3, A2; do { [x1, y1, x2, y2, x3, y3] = [R(-4, 4), R(-4, 4), R(-4, 4), R(-4, 4), R(-4, 4), R(-4, 4)]; A2 = Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)); } while (A2 === 0 || A2 % 2);
      return { q: '세 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + ', ' + P('C', x3, y3) + '을 꼭짓점으로 하는 삼각형의 넓이는?', ...num(A2 / 2), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B'], [x3, y3, 'C']], segs: [[x1, y1, x2, y2], [x2, y2, x3, y3], [x3, y3, x1, y1]] }), steps: [
        '한 변을 밑변으로, 나머지 꼭짓점에서 그 변까지의 거리(점과 직선 사이 거리)를 높이로 해도 되고,',
        '좌표로 바로 구하는 공식: ' + M('\\frac{1}{2}|(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1)|'),
        M('\\frac{1}{2}|' + (x2 - x1) + '×' + ap(y3 - y1) + ' - ' + ap(x3 - x1) + '×' + ap(y2 - y1) + '| = \\frac{' + A2 + '}{2} = ' + A2 / 2)]};
    }] });

  /* C. 원의 방정식 */
  add({ id: 'C1', line: 'C', name: '원의 방정식', key: '중심 $(a, b)$, 반지름 $r$인 원: $(x - a)^2 + (y - b)^2 = r^2$. $x^2 + y^2 + Ax + By + C = 0$ 꼴은 완전제곱식으로 바꿔요.', pre: ['A1'], gen: [
    () => {
      let a, b; do { a = R(-4, 4); b = R(-4, 4); } while (!a && !b); const r = R(2, 5), opt = (x, y, rr) => '중심 ' + M(pr(x, y)) + ', 반지름 ' + M('' + rr);
      return { q: '원 ' + M(circ(a, b, r * r)) + '의 중심과 반지름은?', ...mc(opt(a, b, r), [opt(-a, -b, r), opt(a, b, r * r), opt(-a, -b, r * r)], () => opt(a + NZ(-1, 1), b, r)), svg: G.plane({ circles: [[a, b, r]], pts: [[a, b, '']] }), steps: [M('(x - a)^2 + (y - b)^2 = r^2') + '와 비교: 괄호 안 부호와 반대가 중심', '중심 ' + M(pr(a, b)) + ', ' + M('r^2 = ' + r * r) + ' → 반지름 ' + r]};
    },
    () => {
      const a = R(-3, 3), b = R(-3, 3), [dx, dy, r] = tri(), px = a + dx, py = b + dy;
      return { q: '중심이 ' + M(pr(a, b)) + '이고 점 ' + M(pr(px, py)) + '을 지나는 원의 방정식은?', ...mc(M(circ(a, b, r * r)), [M(circ(a, b, r)), M(circ(-a, -b, r * r)), M(circ(px, py, r * r))], () => M(circ(a, b, r * r + NZ(-3, 3)))), svg: G.plane({ circles: [[a, b, r]], pts: [[a, b, ''], [px, py, '']], segs: [[a, b, px, py]] }), steps: ['반지름 = 중심과 점 사이의 거리 ' + M('\\sqrt{' + dx * dx + ' + ' + dy * dy + '} = ' + r), M(circ(a, b, r * r))]};
    },
    () => {
      const a = NZ(-4, 4), b = NZ(-4, 4), r = R(1, 5), A = -2 * a, B = -2 * b, Cc = a * a + b * b - r * r;
      return { q: '원 ' + M(T([[1, 'x^2'], [1, 'y^2'], [A, 'x'], [B, 'y'], [Cc, '']]) + ' = 0') + '의 반지름의 길이는?', ...num(r), steps: ['완전제곱식으로: ' + M(sq('x', a) + ' - ' + a * a + ' + ' + sq('y', b) + ' - ' + b * b + ' ' + sg(Cc) + ' = 0'), M(circ(a, b, r * r)) + ' → 반지름 ' + r]};
    },
    () => {
      const x1 = R(-4, 2), y1 = R(-4, 2), [dx, dy, d] = pick([[6, 8, 10], [8, 6, 10], [0, 4, 4], [6, 0, 6], [10, 24, 26]].filter(t => t[2] <= 10)), x2 = x1 + dx, y2 = y1 + dy, a = x1 + dx / 2, b = y1 + dy / 2, r = d / 2;
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '를 지름의 양 끝으로 하는 원의 방정식은?', ...mc(M(circ(a, b, r * r)), [M(circ(a, b, d * d)), M(circ(x1, y1, r * r)), M(circ(a, b, r))], () => M(circ(a + NZ(-1, 1), b, r * r))), svg: G.plane({ circles: [[a, b, r]], pts: [[x1, y1, 'A'], [x2, y2, 'B'], [a, b, '']], segs: [[x1, y1, x2, y2]] }), steps: ['중심 = 지름의 중점 ' + M(pr(a, b)), '반지름 = ' + M('\\frac{AB}{2} = \\frac{' + d + '}{2} = ' + r), M(circ(a, b, r * r))]};
    }] });

  add({ id: 'C2', line: 'C', name: '원과 직선의 위치 관계', key: '원의 중심과 직선 사이의 거리 $d$, 반지름 $r$: $d < r$ 두 점, $d = r$ 접함, $d > r$ 만나지 않음.', pre: ['C1', 'B3'], gen: [
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5]]), r = R(2, 5), t = R(0, 2), d = [r - 1, r, r + 1][t], c = -n * d;
      return { q: '원 ' + M('x^2 + y^2 = ' + r * r) + '과 직선 ' + M(gl(a, b, c)) + '의 위치 관계는?', t: 'mc', ch: ['서로 다른 두 점에서 만난다', '한 점에서 만난다 (접한다)', '만나지 않는다', '원의 중심을 지난다'], a: t, svg: G.plane({ circles: [[0, 0, r]], lines: [[a, b, c]] }), steps: ['중심 ' + M('(0, 0)') + '과 직선 사이 거리 ' + M('d = \\frac{' + (-c) + '}{' + n + '} = ' + d), '반지름 ' + r + '과 비교: ' + (t === 0 ? M('d < r') + ' → 두 점' : t === 1 ? M('d = r') + ' → 접함' : M('d > r') + ' → 만나지 않음')]};
    },
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13]]), r = R(1, 4);
      return { q: '원 ' + M('x^2 + y^2 = ' + r * r) + '과 직선 ' + M(T([[a, 'x'], [b, 'y'], [1, 'k']]) + ' = 0') + '이 접할 때, 양수 ' + M('k') + '의 값은?', ...num(n * r), steps: ['접함 → 중심과 직선 사이 거리 = 반지름', M('\\frac{|k|}{' + n + '} = ' + r) + ' → ' + M('k = ±' + n * r) + ' → 양수 ' + n * r]};
    },
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5]]), r = R(1, 3), v = 2 * n * r - 1;
      return { q: '원 ' + M('x^2 + y^2 = ' + r * r) + '과 직선 ' + M(T([[a, 'x'], [b, 'y'], [1, 'k']]) + ' = 0') + '이 서로 다른 두 점에서 만나도록 하는 정수 ' + M('k') + '의 개수는?', ...num(v), steps: ['두 점 → ' + M('d < r') + ': ' + M('\\frac{|k|}{' + n + '} < ' + r), M('|k| < ' + n * r) + ' → ' + M(-n * r + ' < k < ' + n * r) + ' → 정수 ' + v + '개']};
    },
    () => {
      const [r, d, h] = pick([[5, 3, 4], [5, 4, 3], [10, 6, 8], [13, 5, 12]]), [a, b, n] = pick([[3, 4, 5], [4, 3, 5]]);
      if (n !== 5 || d % 1) return C.find(c => c.id === 'C2').gen[3]();
      return { q: '원 ' + M('x^2 + y^2 = ' + r * r) + '과 직선 ' + M(gl(a, b, -5 * d)) + '이 만나서 생기는 현의 길이는?', ...num(2 * h), svg: G.plane({ circles: [[0, 0, r]], lines: [[a, b, -5 * d]], extra: [[0, 0]] }), steps: ['중심에서 직선까지 거리 ' + M('d = \\frac{' + 5 * d + '}{5} = ' + d),
        '중심에서 현에 내린 수선은 현을 이등분해요: ' + M('(\\frac{현}{2})^2 = r^2 - d^2 = ' + r * r + ' - ' + d * d + ' = ' + h * h), '현의 길이 ' + M('2 × ' + h + ' = ' + 2 * h)]};
    }] });

  /* D. 도형의 이동 */
  add({ id: 'D1', line: 'D', name: '평행이동', key: '점 $(x, y)$를 $x$축으로 $a$, $y$축으로 $b$만큼: $(x + a, y + b)$. 도형 $f(x, y) = 0$을 옮기면 $f(x - a, y - b) = 0$ — 식에서는 빼요!', pre: ['B1', 'C1'], gen: [
    () => {
      const x = R(-4, 4), y = R(-4, 4), a = NZ(-4, 4), b = NZ(-4, 4);
      return { q: '점 ' + M(pr(x, y)) + '를 ' + M('x') + '축의 방향으로 ' + a + '만큼, ' + M('y') + '축의 방향으로 ' + b + '만큼 평행이동한 점의 좌표는?', ...mc(M(pr(x + a, y + b)), [M(pr(x - a, y - b)), M(pr(x + b, y + a)), M(pr(x + a, y - b))], () => M(pr(x + a + NZ(-1, 1), y + b))), svg: G.plane({ pts: [[x, y, 'P']] }), steps: ['점은 그대로 더해요: ' + M(pr(x + ' + ' + ap(a), y + ' + ' + ap(b)) + ' = ' + pr(x + a, y + b))]};
    },
    () => {
      const m = NZ(-3, 3), c = R(-4, 4), a = NZ(-3, 3), b = NZ(-3, 3), k = -m * a + b + c;
      return { q: '직선 ' + M(yl(m, c)) + '을 ' + M('x') + '축의 방향으로 ' + a + '만큼, ' + M('y') + '축의 방향으로 ' + b + '만큼 평행이동한 직선의 ' + M('y') + '절편은?', ...num(k), svg: G.plane({ lines: [[m, -1, c]] }), steps: ['도형의 식은 ' + M('x') + ' 대신 ' + M('x - (' + a + ')') + ', ' + M('y') + ' 대신 ' + M('y - (' + b + ')'), M('y ' + sg(-b) + ' = ' + m + '(x ' + sg(-a) + ') ' + sg(c)), '정리: ' + M(yl(m, k)), M('y') + '절편 = ' + k]};
    },
    () => {
      const p = R(-3, 3), q = R(-3, 3), u = R(-3, 3), v = R(-3, 3), r = R(1, 4), a = u - p, b = v - q;
      return { q: '원 ' + M(circ(p, q, r * r)) + '을 ' + M('x') + '축의 방향으로 ' + M('a') + '만큼, ' + M('y') + '축의 방향으로 ' + M('b') + '만큼 평행이동하면 원 ' + M(circ(u, v, r * r)) + '과 일치한다. ' + M('a + b') + '의 값은?', ...num(a + b), svg: G.plane({ circles: [[p, q, r, 'gc2'], [u, v, r]], pts: [[p, q, ''], [u, v, '']] }), steps: ['원은 중심만 옮기면 돼요: ' + M(pr(p, q)) + ' → ' + M(pr(u, v)), M('a = ' + a + ', b = ' + b) + ' → ' + (a + b)]};
    },
    () => {
      const x0 = R(-3, 3), y0 = R(-3, 3), x1 = R(-3, 3), y1 = R(-3, 3), a = x1 - x0, b = y1 - y0, m = NZ(-3, 3), c = R(-3, 3), k = -m * a + b + c;
      return { q: '점 ' + M(pr(x0, y0)) + '을 점 ' + M(pr(x1, y1)) + '로 옮기는 평행이동에 의하여 직선 ' + M(yl(m, c)) + '이 옮겨지는 직선의 ' + M('y') + '절편은?', ...num(k), steps: ['평행이동: ' + M('x') + '축으로 ' + a + ', ' + M('y') + '축으로 ' + b, M('y ' + sg(-b) + ' = ' + m + '(x ' + sg(-a) + ') ' + sg(c)) + ' → ' + M(yl(m, k)), M('y') + '절편 = ' + k]};
    }] });

  add({ id: 'D2', line: 'D', name: '대칭이동', key: '$x$축 대칭 $(x, -y)$, $y$축 대칭 $(-x, y)$, 원점 대칭 $(-x, -y)$, $y = x$ 대칭 $(y, x)$. 도형의 식도 같은 규칙으로 문자를 바꿔요.', pre: ['D1'], gen: [
    () => {
      const x = NZ(-4, 4), y = NZ(-4, 4); let t = R(0, 3); if (x === y && t === 3) t = 0;
      const nm = ['x축', 'y축', '원점', '직선 y = x'][t], ans = [pr(x, -y), pr(-x, y), pr(-x, -y), pr(y, x)][t];
      return { q: '점 ' + M(pr(x, y)) + '를 ' + nm + '에 대하여 대칭이동한 점의 좌표는?', ...mc(M(ans), [pr(x, -y), pr(-x, y), pr(-x, -y), pr(y, x)].filter(z => z !== ans).map(M), () => M(pr(-y, -x))), svg: G.plane({ pts: [[x, y, 'P']], lines: t === 3 ? [[1, -1, 0, 'gl2']] : [] }), steps: [nm + ' 대칭: ' + ['y좌표 부호만 바뀜', 'x좌표 부호만 바뀜', '둘 다 부호가 바뀜', 'x, y좌표가 서로 바뀜'][t], M(ans)]};
    },
    () => {
      const m = NZ(-3, 3), c = NZ(-4, 4), t = R(0, 2), nm = ['x축', 'y축', '원점'][t], k = [-c, c, -c][t], mm = [-m, -m, m][t];
      return { q: '직선 ' + M(yl(m, c)) + '을 ' + nm + '에 대하여 대칭이동한 직선의 방정식은?', ...mc(M(yl(mm, k)), [M(yl(m, c)), M(yl(-mm, k)), M(yl(mm, -k))], () => M(yl(mm, k + NZ(-2, 2)))), svg: G.plane({ lines: [[m, -1, c]] }), steps: [nm + ' 대칭: ' + ['y 대신 -y', 'x 대신 -x', 'x 대신 -x, y 대신 -y'][t], M(['-y', 'y', '-y'][t] + ' = ' + T([[m * (t === 0 ? 1 : -1), 'x'], [c, '']])) + ' → ' + M(yl(mm, k))]};
    },
    () => {
      let a, b; do { a = R(-4, 4); b = R(-4, 4); } while (a === b);
      const r = R(1, 4);
      return { q: '원 ' + M(circ(a, b, r * r)) + '을 직선 ' + M('y = x') + '에 대하여 대칭이동한 원의 방정식은?', ...mc(M(circ(b, a, r * r)), [M(circ(-a, -b, r * r)), M(circ(a, -b, r * r)), M(circ(-b, -a, r * r))], () => M(circ(b, a, r * r + 1))), svg: G.plane({ circles: [[a, b, r]], lines: [[1, -1, 0, 'gl2']] }), steps: [M('y = x') + ' 대칭 → 중심의 좌표가 바뀜: ' + M(pr(a, b)) + ' → ' + M(pr(b, a)), '반지름은 그대로 → ' + M(circ(b, a, r * r))]};
    },
    () => {
      let x1, y1, x2, y2, dx, dy, d; do { x1 = R(-4, 1); y1 = R(1, 4); [dx, dy, d] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]); x2 = x1 + dx; y2 = dy - y1; } while (y2 <= 0);
      return { q: '두 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + '와 ' + M('x') + '축 위의 점 ' + M('P') + '에 대하여 ' + M('AP + PB') + '의 최솟값은?', ...num(d), svg: G.plane({ pts: [[x1, y1, 'A'], [x2, y2, 'B']] }), steps: [M('A') + '를 ' + M('x') + '축에 대칭이동: ' + M("A'" + pr(x1, -y1)) + ' → ' + M("AP = A'P"),
        M("AP + PB = A'P + PB ≥ A'B") + ' (곧게 이을 때 가장 짧음)', M("A'B = \\sqrt{" + dx * dx + ' + ' + (y2 + y1) ** 2 + '} = ' + d)]};
    }] });

  add({ id: 'F', line: 'F', name: '종합 연계 문제', key: '거리·직선·원·이동을 이어서 풀어요. 그림을 먼저 그려 보면 길이 보여요.', pre: ['A2', 'B3', 'C2', 'D2'], gen: [
    () => {
      const [a, b, n] = pick([[3, 4, 5], [4, 3, 5]]), r = R(1, 3), d = r + R(1, 3), c = -n * d;
      return { q: '원 ' + M('x^2 + y^2 = ' + r * r) + ' 위의 점과 직선 ' + M(gl(a, b, c)) + ' 사이의 거리의 최댓값은?', ...num(d + r), svg: G.plane({ circles: [[0, 0, r]], lines: [[a, b, c]] }), steps: ['[점과 직선 거리] 중심에서 직선까지 ' + M('\\frac{' + (-c) + '}{' + n + '} = ' + d), '[원] 원 위의 점은 중심에서 반지름 ' + r + '만큼 더 멀어질 수 있어요.', '최댓값 ' + M(d + ' + ' + r + ' = ' + (d + r))]};
    },
    () => {
      const gx = R(-2, 2), gy = R(-2, 2), x1 = R(-4, 4), y1 = R(-4, 4), x2 = R(-4, 4), y2 = R(-4, 4), x3 = 3 * gx - x1 - x2, y3 = 3 * gy - y1 - y2, [a, b, n] = pick([[3, 4, 5], [4, 3, 5]]), d = R(1, 3), c = n * d - a * gx - b * gy;
      return { q: '세 점 ' + P('A', x1, y1) + ', ' + P('B', x2, y2) + ', ' + P('C', x3, y3) + '을 꼭짓점으로 하는 삼각형의 무게중심과 직선 ' + M(gl(a, b, c)) + ' 사이의 거리는?', ...num(d), steps: ['[무게중심] ' + M(pr(gx, gy)), '[점과 직선 거리] ' + M('\\frac{|' + a + '×' + ap(gx) + ' + ' + ap(b) + '×' + ap(gy) + ' + ' + ap(c) + '|}{' + n + '} = ' + d)]};
    },
    () => {
      const p = R(-3, 3), q = R(-3, 3), r = R(1, 4), a = NZ(-3, 3), b = NZ(-3, 3), u = p + a, v = q + b;
      return { q: '원 ' + M(circ(p, q, r * r)) + '을 ' + M('x') + '축의 방향으로 ' + a + '만큼, ' + M('y') + '축의 방향으로 ' + b + '만큼 평행이동한 뒤, 직선 ' + M('y = x') + '에 대하여 대칭이동한 원의 중심을 ' + M('(m, n)') + '이라 할 때, ' + M('m - n') + '의 값은?', ...num(v - u), steps: ['[평행이동] 중심 ' + M(pr(p, q)) + ' → ' + M(pr(u, v)), '[대칭이동] ' + M('y = x') + ' → ' + M(pr(v, u)), M('m - n = ' + v + ' - ' + ap(u) + ' = ' + (v - u))]};
    },
    () => {
      const m = NZ(-2, 2), k = R(-3, 3), x0 = R(-3, 3), [dx, dy, r] = tri(), cx = x0, cy = m * x0 + k;
      return { q: '중심이 직선 ' + M(yl(m, k)) + ' 위에 있고, 중심의 ' + M('x') + '좌표가 ' + x0 + '이며 점 ' + M(pr(cx + dx, cy + dy)) + '을 지나는 원의 반지름의 길이는?', ...num(r), svg: G.plane({ lines: [[m, -1, k, 'gl2']], circles: [[cx, cy, r]], pts: [[cx, cy, ''], [cx + dx, cy + dy, '']] }), steps: ['[직선] 중심 ' + M(pr(cx, cy)), '[두 점 사이 거리] 반지름 ' + M('\\sqrt{' + dx * dx + ' + ' + dy * dy + '} = ' + r)]};
    }] });

  MK.unit('cm2-geo', '도형의 방정식', { A: '평면좌표', B: '직선의 방정식', C: '원의 방정식', D: '도형의 이동' }, C);
})();
