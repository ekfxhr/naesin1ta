/* 공통수학1 Ⅳ. 행렬 — 내신 대비 생성기 */
(function () {
  'use strict';
  const { R, NZ, pick, mc, M, num, T, ap } = MK;
  const mx = A => '\\mat{' + A.map(r => r.join(',')).join(';') + '}';
  const rnd = (m, n, lo = -5, hi = 6) => Array.from({ length: m }, () => Array.from({ length: n }, () => R(lo, hi)));
  const madd = (A, B, s = 1, t = 1) => A.map((r, i) => r.map((v, j) => s * v + t * B[i][j]));
  const mmul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
  const tweak = A => { const B = A.map(r => r.slice()); const i = R(0, B.length - 1), j = R(0, B[0].length - 1); B[i][j] += pick([-2, -1, 1, 2]); return B; };
  const mcm = (A, ds) => mc(M(mx(A)), ds.map(d => M(mx(d))), () => M(mx(tweak(A))));
  const sum = A => A.flat().reduce((s, v) => s + v, 0);
  const C = [], add = o => C.push(o);

  add({ id: 'A1', line: 'A', name: '행렬의 뜻', key: '수를 직사각형 꼴로 배열한 것이 행렬. 가로줄은 행, 세로줄은 열. $m$개의 행과 $n$개의 열이면 $m × n$ 행렬, $a_{ij}$는 $i$행 $j$열의 성분.', pre: [], gen: [
    () => {
      const m = R(1, 3), n = R(1, 3), A = rnd(m, n);
      return { q: '행렬 ' + M(mx(A)) + '는 몇 행 몇 열의 행렬인가?', ...mc(m + ' × ' + n + ' 행렬', [n + ' × ' + m + ' 행렬', (m * n) + ' × 1 행렬', m + ' × ' + (n + 1) + ' 행렬'], () => R(1, 4) + ' × ' + R(1, 4) + ' 행렬'), steps: ['가로줄(행) ' + m + '개, 세로줄(열) ' + n + '개', '→ ' + m + ' × ' + n + ' 행렬 (행 먼저, 열 나중)']};
    },
    () => {
      const A = rnd(2, 3), i = R(1, 2), j = R(1, 3);
      return { q: '행렬 ' + M('A = ' + mx(A)) + '에서 ' + M('a_{' + i + j + '}') + '의 값은?', ...num(A[i - 1][j - 1]), steps: [M('a_{' + i + j + '}') + ' = ' + i + '행 ' + j + '열의 성분', i + '번째 가로줄에서 ' + j + '번째 수 → ' + A[i - 1][j - 1]]};
    },
    () => {
      const p = R(1, 3), q = NZ(-2, 3), A = [[1, 2], [3, 4]].map((r, i) => r.map((_, j) => p * (i + 1) + q * (j + 1)));
      return { q: '이차정사각행렬 ' + M('A') + '의 ' + M('(i, j)') + ' 성분이 ' + M('a_{ij} = ' + T([[p, 'i'], [q, 'j']])) + '일 때, 행렬 ' + M('A') + '의 모든 성분의 합은?', ...num(sum(A)), steps: ['각 성분을 구하면 ' + M('A = ' + mx(A)), '모두 더하면 ' + sum(A)]};
    },
    () => {
      const p = R(1, 3), q = NZ(-3, 3), A = [0, 1, 2].map(i => [0, 1].map(j => (i + 1) * (i + 1) * p + q * (j + 1))), r = R(1, 3);
      return { q: '3 × 2 행렬 ' + M('A') + '의 성분이 ' + M('a_{ij} = ' + T([[p, 'i^2'], [q, 'j']])) + '일 때, ' + r + '행의 성분의 합은?', ...num(A[r - 1][0] + A[r - 1][1]), steps: [M('A = ' + mx(A)), r + '행: ' + A[r - 1][0] + ' + ' + ap(A[r - 1][1]) + ' = ' + (A[r - 1][0] + A[r - 1][1])]};
    }] });

  add({ id: 'A2', line: 'A', name: '서로 같은 행렬', key: '두 행렬이 같으면 크기가 같고, 같은 자리의 성분끼리 모두 같아요.', pre: ['A1'], gen: [
    () => {
      const x = NZ(-5, 5), y = NZ(-5, 5), p = NZ(-3, 3), b = R(1, 9), c = R(1, 9);
      return { q: M('\\mat{x ' + (p > 0 ? '+ ' : '- ') + Math.abs(p) + ',' + b + ';' + c + ',y} = \\mat{' + (x + p) + ',' + b + ';' + c + ',' + y + '}') + '일 때, ' + M('x + y') + '의 값은?', ...num(x + y), steps: ['같은 자리끼리 같아요: ' + M('x ' + (p > 0 ? '+ ' : '- ') + Math.abs(p) + ' = ' + (x + p)) + ', ' + M('y = ' + y), M('x = ' + x) + ' → ' + M('x + y = ' + (x + y))]};
    },
    () => {
      const x = NZ(-4, 5), y = NZ(-4, 5);
      return { q: M('\\mat{x + y,1;2,x - y} = \\mat{' + (x + y) + ',1;2,' + (x - y) + '}') + '일 때, ' + M('xy') + '의 값은?', ...num(x * y), steps: [M('x + y = ' + (x + y)) + ', ' + M('x - y = ' + (x - y)), '더하면 ' + M('2x = ' + 2 * x) + ' → ' + M('x = ' + x) + ', ' + M('y = ' + y), M('xy = ' + x * y)]};
    },
    () => {
      const x = NZ(-4, 4), y = NZ(-4, 4), a = 2 * x - y, b = x + 2 * y;
      return { q: M('\\mat{2x - y,0;3,x + 2y} = \\mat{' + a + ',0;3,' + b + '}') + '일 때, ' + M('x - y') + '의 값은?', ...num(x - y), steps: [M('2x - y = ' + a) + ', ' + M('x + 2y = ' + b), '연립하면 ' + M('x = ' + x) + ', ' + M('y = ' + y), M('x - y = ' + (x - y))]};
    },
    () => {
      const s = R(1, 5), a = NZ(-4, 4), p = s + 1 + R(0, 2);
      return { q: M('\\mat{x^2,' + a + ';x + y,1} = \\mat{' + s * s + ',' + a + ';' + p + ',1}') + '를 만족하는 실수 ' + M('x, y') + '에 대하여 ' + M('y') + '의 값이 될 수 있는 것 중 큰 값은?', ...num(p + s), steps: [M('x^2 = ' + s * s) + ' → ' + M('x = ' + s) + ' 또는 ' + M('x = -' + s), M('x + y = ' + p) + ' → ' + M('y = ' + (p - s)) + ' 또는 ' + M('y = ' + (p + s)), '큰 값 ' + (p + s)]};
    }] });

  add({ id: 'B1', line: 'B', name: '덧셈·뺄셈·실수배', key: '같은 크기끼리 같은 자리 성분을 더하고 빼요. $kA$는 모든 성분에 $k$를 곱해요.', pre: ['A2'], gen: [
    () => {
      const A = rnd(2, 2), B = rnd(2, 2), w = R(0, 1), S = madd(A, B, 1, w ? -1 : 1);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M(w ? 'A - B' : 'A + B') + '는?', ...mcm(S, [madd(A, B, 1, w ? 1 : -1), madd(A, B, -1, w ? 1 : -1)]), steps: ['같은 자리 성분끼리 ' + (w ? '빼요.' : '더해요.'), M(mx(S))]};
    },
    () => {
      const A = rnd(2, 2, -4, 4), B = rnd(2, 2, -4, 4), S = madd(A, B, 2, -1);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M('2A - B') + '는?', ...mcm(S, [madd(A, B, 2, 1), madd(A, B, 1, -1), madd(A, B, 2, -2)]), steps: [M('2A = ' + mx(madd(A, A, 1, 1))) + ' (모든 성분 × 2)', M('2A - B = ' + mx(S))]};
    },
    () => {
      const A = rnd(2, 2), B = rnd(2, 2), X = madd(B, A, 1, -1);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M('X + A = B') + '를 만족하는 행렬 ' + M('X') + '는?', ...mcm(X, [madd(A, B, 1, -1), madd(A, B, 1, 1)]), steps: ['방정식처럼: ' + M('X = B - A'), M(mx(X))]};
    },
    () => {
      const X = rnd(2, 2, -4, 4), A = rnd(2, 2, -4, 4), B = madd(X, A, 2, -1);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M('2X - A = B') + '를 만족하는 행렬 ' + M('X') + '의 모든 성분의 합은?', ...num(sum(X)), steps: [M('2X = A + B = ' + mx(madd(A, B))), M('X = ' + mx(X)) + ' (모든 성분 ÷ 2)', '성분의 합 ' + sum(X)]};
    }] });

  add({ id: 'B2', line: 'B', name: '행렬의 곱셈', key: '$AB$의 $(i, j)$ 성분 = $A$의 $i$행과 $B$의 $j$열을 차례로 곱해 더한 값. $A$의 열의 개수 = $B$의 행의 개수일 때만 곱할 수 있어요.', pre: ['B1'], gen: [
    () => {
      const a = rnd(1, 2), b = rnd(2, 1), v = mmul(a, b)[0][0];
      return { q: M(mx(a) + mx(b)) + '를 계산하면?', ...num(v), steps: ['행과 열을 차례로 곱해 더해요.', M(ap(a[0][0]) + '×' + ap(b[0][0]) + ' + ' + ap(a[0][1]) + '×' + ap(b[1][0]) + ' = ' + v)]};
    },
    () => {
      const A = rnd(2, 2, -4, 4), b = rnd(2, 1, -4, 4), P = mmul(A, b), w = [[A[0][0] * b[0][0] + A[1][0] * b[1][0]], [A[0][1] * b[0][0] + A[1][1] * b[1][0]]];
      return { q: M(mx(A) + mx(b)) + '를 계산하면?', ...mcm(P, [w, [[P[1][0]], [P[0][0]]]]), steps: ['1행 × 열: ' + M(ap(A[0][0]) + '×' + ap(b[0][0]) + ' + ' + ap(A[0][1]) + '×' + ap(b[1][0]) + ' = ' + P[0][0]), '2행 × 열: ' + M(ap(A[1][0]) + '×' + ap(b[0][0]) + ' + ' + ap(A[1][1]) + '×' + ap(b[1][0]) + ' = ' + P[1][0]), M(mx(P))]};
    },
    () => {
      const A = rnd(2, 2, -3, 3), B = rnd(2, 2, -3, 3), P = mmul(A, B), Q = mmul(B, A);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M('AB') + '는?', ...mcm(P, [Q, A.map((r, i) => r.map((v, j) => v * B[i][j]))]), steps: ['(1,1): 1행·1열, (1,2): 1행·2열, (2,1): 2행·1열, (2,2): 2행·2열',
        M('AB = ' + mx(P)), '주의: 같은 자리끼리 곱하는 게 아니에요. 그리고 ' + M('BA') + '와는 대개 달라요.']};
    },
    () => {
      const A = rnd(2, 3, -3, 4), B = rnd(3, 2, -3, 4), i = R(1, 2), j = R(1, 2), P = mmul(A, B);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, 행렬 ' + M('AB') + '의 ' + M('(' + i + ', ' + j + ')') + ' 성분은?', ...num(P[i - 1][j - 1]), steps: [M('A') + '의 ' + i + '행 (' + A[i - 1].join(', ') + ')과 ' + M('B') + '의 ' + j + '열 (' + B.map(r => r[j - 1]).join(', ') + ')',
        M(A[i - 1].map((v, k) => ap(v) + '×' + ap(B[k][j - 1])).join(' + ') + ' = ' + P[i - 1][j - 1])]};
    }] });

  add({ id: 'B3', line: 'B', name: '곱셈의 성질', key: '$AB ≠ BA$인 경우가 많아요(교환법칙 ×). 단위행렬 $E$는 $AE = EA = A$. 결합·분배법칙은 성립해요.', pre: ['B2'], gen: [
    () => {
      const A = rnd(2, 2);
      return { q: M('A = ' + mx(A)) + ', ' + M('E = \\mat{1,0;0,1}') + '일 때, ' + M('AE') + '는?', ...mcm(A, [[[A[0][0], 0], [0, A[1][1]]], [[1, 0], [0, 1]], [[A[0][0] + 1, A[0][1]], [A[1][0], A[1][1] + 1]]]), steps: [M('E') + '는 단위행렬 → 곱해도 그대로', M('AE = A = ' + mx(A))]};
    },
    () => {
      const A = rnd(2, 2, -3, 3), P = mmul(A, A);
      return { q: M('A = ' + mx(A)) + '일 때, ' + M('A^2') + '은?', ...mcm(P, [A.map(r => r.map(v => v * v)), madd(A, A)]), steps: [M('A^2 = AA') + ' (성분을 각각 제곱하는 것이 아니에요)', M(mx(P))]};
    },
    () => ({ q: '두 이차정사각행렬 ' + M('A, B') + '에 대하여 항상 옳은 것은?', ...mc(M('(A + B)^2 = A^2 + AB + BA + B^2'), [M('(A + B)^2 = A^2 + 2AB + B^2'), M('AB = BA'), M('(A + B)(A - B) = A^2 - B^2')], null), steps: [
      '분배법칙으로 전개하면 ' + M('(A + B)(A + B) = A^2 + AB + BA + B^2'), M('AB') + '와 ' + M('BA') + '가 같다는 보장이 없어서 ' + M('2AB') + '로 묶을 수 없어요.']}),
    () => {
      const a = NZ(-3, 4), n = R(3, 12);
      return { q: M('A = \\mat{1,' + a + ';0,1}') + '일 때, ' + M('A^{' + n + '}') + '의 ' + M('(1, 2)') + ' 성분은?', ...num(n * a), steps: [M('A^2 = \\mat{1,' + 2 * a + ';0,1}') + ', ' + M('A^3 = \\mat{1,' + 3 * a + ';0,1}') + ', …', '규칙: ' + M('A^n = \\mat{1,' + (a === 1 ? '' : a === -1 ? '-' : a) + 'n;0,1}'), M(n + ' × ' + ap(a) + ' = ' + n * a)]};
    }] });

  add({ id: 'F', line: 'F', name: '종합 연계 문제', key: '행렬의 상등, 연산, 곱셈을 이어서 풀어요.', pre: ['B3'], gen: [
    () => {
      const x = NZ(-3, 4), y = NZ(-3, 4), k = 1 + x * y;
      return { q: M('\\mat{1,x;0,1}\\mat{1,0;y,1} = \\mat{k,' + x + ';' + y + ',1}') + '일 때, ' + M('k') + '의 값은?', ...num(k), steps: ['[곱셈] 왼쪽 = ' + M('\\mat{1 + xy,x;y,1}'), '[상등] ' + M('x = ' + x + ', y = ' + y), M('k = 1 + xy = ' + k)]};
    },
    () => {
      const A = rnd(2, 2, -3, 3), P = madd(mmul(A, A), A, 1, -2);
      return { q: M('A = ' + mx(A)) + '일 때, ' + M('A^2 - 2A') + '의 모든 성분의 합은?', ...num(sum(P)), steps: [M('A^2 = ' + mx(mmul(A, A))), M('A^2 - 2A = ' + mx(P)), '합 ' + sum(P)]};
    },
    () => {
      const a = NZ(-3, 3), b = NZ(-3, 3), c = NZ(-3, 3), d = NZ(-3, 3);
      return { q: '행렬 ' + M('A = \\mat{a,b;c,d}') + '가 ' + M('A\\mat{1;1} = \\mat{' + (a + b) + ';' + (c + d) + '}') + ', ' + M('A\\mat{1;-1} = \\mat{' + (a - b) + ';' + (c - d) + '}') + '를 만족할 때, ' + M('a + d') + '의 값은?', ...num(a + d), steps: [M('a + b = ' + (a + b) + ', c + d = ' + (c + d)), M('a - b = ' + (a - b) + ', c - d = ' + (c - d)), M('a = ' + a + ', d = ' + d) + ' → ' + M('a + d = ' + (a + d))]};
    },
    () => {
      const A = rnd(2, 2, -3, 3), B = rnd(2, 2, -3, 3), P = madd(mmul(A, B), mmul(B, A), 1, -1);
      return { q: M('A = ' + mx(A)) + ', ' + M('B = ' + mx(B)) + '일 때, ' + M('AB - BA') + '의 모든 성분의 합은?', ...num(sum(P)), steps: [M('AB = ' + mx(mmul(A, B))), M('BA = ' + mx(mmul(B, A))), M('AB - BA = ' + mx(P)) + ' → 합 ' + sum(P) + (sum(P) || P.flat().some(v => v) ? '' : ' (이 경우는 우연히 같아요)')]};
    }] });

  MK.unit('cm1-mat', '행렬', { A: '행렬의 뜻', B: '행렬의 연산' }, C);
})();
