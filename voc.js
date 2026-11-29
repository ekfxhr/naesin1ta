/* 영어 해설의 '주요 단어' — 지문마다 단어 · 발음기호(IPA, 미국식) · 본문에서 쓴 뜻
   데이터 파일(voc_*.js)은 VOC.add('지문 첫머리', [[단어, 발음기호, 본문 속 뜻], ...]) 형식으로 적어요.
   문제 글에 그 지문 첫머리가 들어 있으면 해설 맨 아래에 단어 칸이 붙어요. */
(function (root) {
  const L = [], D = Object.create(null);
  const norm = s => String(s || '').replace(/\s+/g, ' ');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  root.VOC = {
    add(head, words) { L.push([norm(head), words]); },
    find(q) { const t = norm(q); const hit = L.find(([h]) => t.includes(h)); return hit ? hit[1] : null; },
    word(forms, head, ipa, mean) { const e = [head, ipa, mean]; forms.forEach(f => { D[f.toLowerCase()] = e; }); },   // 짧은 예문용 낱말장
    words(q) { const out = []; (String(q || '').toLowerCase().match(/[a-z]+/g) || []).forEach(w => { const e = D[w]; if (e && !out.includes(e)) out.push(e); }); return out.slice(0, 4); },
    html(pr) {
      const w = pr && pr.q && (root.VOC.find(pr.q) || root.VOC.words(pr.q)); if (!w || !w.length) return '';
      const ko = /[가-힣]/.test(w[0][0]);   // 국어 지문: [어휘, 한자, 뜻] — 한자가 없으면 괄호를 생략해요
      return '<div class="voc"><h3>' + (ko ? '어휘 풀이' : '주요 단어') + '</h3><ul>' + w.map(([a, b, c]) => '<li><b' + (ko ? '' : ' lang="en"') + '>' + esc(a) + '</b> ' + (b ? '<span class="ipa">' + (ko ? '(' + esc(b) + ')' : '[' + esc(b) + ']') + '</span> ' : '') + '<span class="vm">' + esc(c) + '</span></li>').join('') + '</ul></div>';
    },
    size: () => L.length
  };
})(typeof window !== 'undefined' ? window : globalThis);
