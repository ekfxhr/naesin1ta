/* 영어 추천 세트에 섞기: 문장의 구조·준동사·고2 문법·영작(G 역), 고2 세상 독해·유형 독해(W 역)를 ce1-rg의 숨은 역으로 붙여요 */
(function (root) {
  const base = root.UNITS && root.UNITS['ce1-rg']; if (!base) return;
  const add = (src, line, pre) => { const s = root.UNITS[src]; if (!s) return [];
    return s.concepts.filter(c => c.id !== 'F' && !c.hid).map(c => { const id = pre + '_' + c.id, cc = Object.assign({}, c, { id, line, pre: [], hid: true, src });
      base.concepts.splice(base.concepts.findIndex(x => x.id === 'F'), 0, cc); base.byId[id] = cc; base.pools[id] = s.pools[c.id];
      ['READ', 'MEMO'].forEach(K => { const r = (root[K] || {})[src]; if (r && r[c.id]) (root[K]['ce1-rg'] = root[K]['ce1-rg'] || {})[id] = r[c.id]; });
      return id; }); };
  const G = [].concat(add('ce1-sent', 'G', 'GS'), add('ce1-verbal', 'G', 'GV'), add('e1-gram', 'G', 'GE'), add('erw-write', 'G', 'GW'));
  const W1 = add('e1-read', 'W', 'WA'), W2 = add('e2-read', 'W', 'WB');
  // 세상 독해 지문 목록: [cid, [lv, j], [lv, j]] — 같은 지문의 두 문제
  const WL = [];
  W1.forEach(id => { WL.push([id, [0, 0], [1, 0]], [id, [0, 1], [1, 1]]); });
  W2.forEach(id => { for (let t = 0; t < 4; t++) WL.push([id, [t, 0], [t, 1]]); });
  // e1-read와 e2-read 지문을 번갈아 (주제가 몰리지 않게)
  const a = WL.filter(x => x[0].startsWith('WA')), b = WL.filter(x => x[0].startsWith('WB')), mix = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) mix.push(a[i]); if (b[i]) mix.push(b[i]); }
  root.ENG_MIX = { G, W: mix };
})(typeof window !== 'undefined' ? window : globalThis);
