/* 문항 묶음형 단원 만들기 — 과학·영어·국어용
   문항: [질문, 보기(정답을 맨 앞에) 또는 숫자 정답, [해설 줄...]] */
(function (root) {
  'use strict';
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function item(it) {
    const [q, ans, steps] = it;
    if (typeof ans === 'number') return { q, t: 'num', a: ans, steps };
    let ch = shuf(ans);
    if (ch.every(x => /^[①-⑤]$/.test(x))) ch = ch.slice().sort();   // ①~⑤ 보기는 순서대로
    else if (ch.every(x => /^\d+개$/.test(x))) ch = ch.slice().sort((x, y) => parseInt(x) - parseInt(y));   // 개수 보기는 작은 수부터
    // 해설 속 [[n]] = 원래 n번째 보기 → 섞인 뒤 실제 화면 번호(①~⑤)로 바꿔요
    const ON = '①②③④⑤', st = (steps || []).map(s => typeof s === 'string' ? s.replace(/\[\[([1-5])\]\]/g, (m, k) => { const i = ch.indexOf(ans[k - 1]); return i < 0 ? m : ON[i]; }) : s);
    // 오답 이유 줄('② … · ④ …')은 화면 번호 순서로 정렬
    const st2 = st.map(x => { if (typeof x !== 'string' || !x.includes(' · ')) return x; const sg = x.split(' · '); return sg.every(g => /^[①-⑤]/.test(g)) ? sg.sort((p, q2) => ON.indexOf(p[0]) - ON.indexOf(q2[0])).join(' · ') : x; });
    return { q, t: 'mc', ch, a: ch.indexOf(ans[0]), steps: st2 };
  }
  function unit(id, title, lines, list) {
    const C = list.map(c => {
      const last = {};
      return {
        id: c.id, line: c.line, name: c.name, key: c.key, pre: c.pre || [],
        gen: c.tiers.map((pool, lv) => () => {
          // 앱이 문항 고르기 규칙(안 푼 문제·틀린 문제 먼저)을 주면 그것을 따르고, 없으면 무작위
          let k = root.KIT.pick ? root.KIT.pick(id, c.id, lv, pool.length, last[lv]) : null;
          if (k == null) do k = Math.floor(Math.random() * pool.length); while (pool.length > 1 && k === last[lv]);
          last[lv] = k;
          const p = item(pool[k]); p._k = k; p._lv = lv; return p;
        })
      };
    });
    const byId = {}; C.forEach(c => { byId[c.id] = c; });
    const api = { title, lines, concepts: C, byId, make(cid, lv) { const c = byId[cid]; const p = c.gen[Math.min(lv, c.gen.length - 1)](); p.cid = cid; p.lv = lv; return p; } };
    api.pools = {}; list.forEach(c => { api.pools[c.id] = c.tiers; });
    root.UNITS = root.UNITS || {}; root.UNITS[id] = api;
    return api;
  }
  // 이미 만든 단원에 문항 더하기: KIT.more('단원', { A1: [[개념…], [기본…], [연습…], [실전…]] })
  function more(id, add) {
    const api = root.UNITS && root.UNITS[id]; if (!api) return;
    for (const cid in add) { const P = api.pools[cid]; if (!P) continue; add[cid].forEach((items, lv) => { if (P[lv]) P[lv].push(...items); }); }
  }
  // 서술형(스스로 채점): KIT.sa('단원', { A1: [[질문, 모범답안, [채점 기준…], 힌트(선택)]] })
  function sa(id, add) { root.SA = root.SA || {}; const u = root.SA[id] = root.SA[id] || {}; for (const cid in add) (u[cid] = u[cid] || []).push(...add[cid]); }
  root.KIT = { unit, more, mk: item, sa };
  if (typeof module !== 'undefined') module.exports = root.KIT;
})(typeof window !== 'undefined' ? window : globalThis);
