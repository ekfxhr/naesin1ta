// 수식 뒤 조사 자동 맞춤: "$x - 1$가 인수" → "$x - 1$이 인수", "$(-1, 5)$을 지나" → "$(-1, 5)$를 지나"
// 숫자가 바뀌는 문제 틀(템플릿)에서 조사가 고정돼 생기는 어긋남을 화면에 보이기 직전에 바로잡아요.
(function (root) {
  const DIGC = '0136780';                     // 영 일 삼 육 칠 팔 → 받침 있음
  const DIGL = '178';                         // 일 칠 팔 → ㄹ 받침 ("로")
  const UNIT = { cm: 'V', m: 'V', mm: 'V', km: 'V', kg: 'C', g: 'C', L: 'V', mL: 'V', s: 'V', '초': 'V', '개': 'C', '원': 'C', '명': 'C', '번': 'C', '점': 'C', '회': 'V', '도': 'V', '분': 'C', '시간': 'C', '일': 'C', '년': 'C', '배': 'V', '쪽': 'C', '장': 'C', '살': 'C', '마리': 'V', '권': 'C', '대': 'V' };
  const GREEK = { alpha: 'V', beta: 'V', gamma: 'V', theta: 'V', pi: 'V', infty: 'V', circ: 'V', omega: 'V', lambda: 'V', sigma: 'V', mu: 'V' };
  function han(ch) { const c = ch.charCodeAt(0) - 0xAC00; if (c < 0 || c > 11171) return null; const j = c % 28; return j ? (j === 8 ? 'L' : 'C') : 'V'; }
  // 끝에 있는 {…} 묶음의 시작 위치
  function grpStart(e) { let d = 0; for (let i = e.length - 1; i >= 0; i--) { if (e[i] === '}' && e[i - 1] !== '\\') d++; else if (e[i] === '{' && e[i - 1] !== '\\') { d--; if (!d) return i; } } return -1; }
  function snd(e, depth) {
    if ((depth = (depth || 0) + 1) > 12) return null;
    e = String(e).replace(/\\(left|right|,|;|!|quad)/g, '').replace(/\s+/g, '');
    if (!e) return null;
    if (/\\\}$|\\rangle$/.test(e)) return null;            // 조각함수·집합 { } 은 읽는 법이 갈려요
    if (e.endsWith('}')) {
      const s = grpStart(e); if (s < 0) return null;
      const body = e.slice(s + 1, -1), pre = e.slice(0, s);
      if (/\^$/.test(pre)) return 'C';                    // 제곱·세제곱·n제곱
      if (/_$/.test(pre)) return snd(body, depth);        // a_{n} → 엔
      const s2 = pre.endsWith('}') ? grpStart(pre) : -1;
      if (s2 >= 0 && /\\d?frac$/.test(pre.slice(0, s2))) return snd(pre.slice(s2 + 1, -1), depth); // "분모 분의 분자" → 분자 끝소리
      const t = /\\(text|mathrm)$/.exec(pre); if (t) return UNIT[body] || (body ? han(body[body.length - 1]) : null);
      if (/\\(sqrt|overline|vec|bar|hat|mathbf|boldsymbol)$/.test(pre) || /\\sqrt\[[^\]]*\]$/.test(pre)) return snd(body, depth);
      if (/\\[a-zA-Z]+$/.test(pre)) return null;
      return snd(body, depth);
    }
    let m;
    if (/\^[0-9A-Za-z]$/.test(e)) return 'C';
    if ((m = /_([0-9A-Za-z])$/.exec(e))) return snd(m[1], depth);
    if ((m = /\\([a-zA-Z]+)$/.exec(e))) return GREEK[m[1]] || null;
    if (/[)\]|]$/.test(e)) return snd(e.slice(0, -1), depth);
    if (/!$/.test(e)) return 'C';                         // 팩토리얼
    if (/%$/.test(e)) return 'V';                         // 퍼센트
    if (/°$/.test(e)) return 'V';
    if (/'$/.test(e)) return 'V';                         // 프라임
    if ((m = /(\d+)(\.(\d+))?$/.exec(e))) {
      if (m[3]) { const t = m[3].slice(-1); return DIGL.includes(t) ? 'L' : DIGC.includes(t) ? 'C' : 'V'; }
      const n = m[1].replace(/^0+(?=\d)/, '');
      if (n.length > 1 && n.endsWith('0')) return 'C'; const t = n.slice(-1); return DIGL.includes(t) ? 'L' : DIGC.includes(t) ? 'C' : 'V';
    }
    if ((m = /([A-Za-z])$/.exec(e))) return /[lrLR]/.test(m[1]) ? 'L' : /[mnMN]/.test(m[1]) ? 'C' : 'V';
    const h = han(e[e.length - 1]); if (h) return h;
    return null;
  }
  const PAIR = { '이': ['이', '가'], '가': ['이', '가'], '은': ['은', '는'], '는': ['은', '는'], '을': ['을', '를'], '를': ['을', '를'], '과': ['과', '와'], '와': ['과', '와'], '으로': ['으로', '로'], '로': ['으로', '로'] };
  const JR = '(으로|이|가|은|는|을|를|과|와|로)(?=[\\s,.?!)·:;\'"’”]|$)';
  const pick = (j, v) => (j === '로' || j === '으로') ? (v === 'C' ? '으로' : '로') : PAIR[j][v === 'V' ? 1 : 0];
  // 수식 밖 글자: 숫자·좌표 (2, 3)·한 글자 문자(P, x) 바로 뒤 조사. 단위(5 m, 3 g)처럼 숫자 뒤 영문자는 건드리지 않아요.
  // 수식 밖 글자: 수(3, -2, 12.5)·좌표나 행 (2, 3)·P(1, 1)·한 글자 문자(P, x) 바로 뒤 조사만 봐요.
  // 연도·풀이 같은 괄호 덧말 "(1920)는", 단위 "5 m를", 원자가 "+1가 양이온"은 건드리지 않아요.
  const NUM = '-?\\d+(?:\\.\\d+)?';
  const PLAIN = new RegExp('((?<![A-Za-z가-힣\\d\\\\_^.])[A-Z]?\\(\\s*' + NUM + '(?:\\s*,\\s*' + NUM + ')+\\s*\\)|(?<![\\d.,A-Za-z가-힣_^\\\\⁰-⁹¹²³⁻+−±×])' + NUM + '|(?<![A-Za-z가-힣\\d\\\\_^⁰-⁹¹²³⁻μ°.!\'’])(?<![\\d⁰-⁹¹²³⁻μ°.] )(?![mgsLJNW])[A-Za-z](?![A-Za-z(]))' + JR, 'g');
  function plain(t) {
    return t.replace(PLAIN, (all, tok, j) => {
      const v = snd(tok); if (!v) return all; const w = pick(j, v);
      if (w === j) return all;
      if (j === '가' && /\d$/.test(tok) && !/\)$/.test(tok)) return all;   // "1가 산", "2가 염색체"(원자가·가) 보호
      return tok + w;
    });
  }
  function fix(s, tidy) {
    s = String(s);
    const parts = s.split('$');
    for (let k = 0; k < parts.length; k += 2) {
      if (k >= 2) {
        const m = new RegExp('^' + JR).exec(parts[k]);
        if (m) {
          let ex = parts[k - 1]; try { if (tidy) ex = tidy(ex); } catch (e) {}
          const v = snd(ex);
          if (v) { const w = pick(m[1], v); if (w !== m[1]) parts[k] = w + parts[k].slice(m[1].length); }
        }
      }
      if (/[\d)A-Za-z](으로|이|가|은|는|을|를|과|와|로)/.test(parts[k])) parts[k] = plain(parts[k]);
    }
    return parts.join('$');
  }
  root.JOFIX = fix; root.JOSND = snd;
})(typeof window !== 'undefined' ? window : globalThis);
