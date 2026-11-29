/* 서양미술사 노선도 — 미술 지문 해설에서 "노선도에서 보기"로 열어요 */
(function (root) {
  const S = [
    { y: '기원전 6~5세기', n: '고대 그리스', g: 0, p: '쿠로스, 콘트라포스토', k: ['쿠로스', 'Kouros', '콘트라포스토', '고대 그리스 조각'], im: ['kouros'], d: '이상적인 비례와 자연스러운 인체. 서양 미술이 되돌아가는 "고향역".' },
    { y: '5~14세기', n: '중세', g: 0, p: '두초, 조토', k: ['두초', '조토', 'Duccio', 'Giotto', '중세'], im: ['duccio'], d: '신앙을 전하는 그림책. 금빛 배경 → 조토가 공간과 감정을 열다.' },
    { y: '15세기', n: '초기 르네상스 · 플랑드르', g: 1, p: '브루넬레스키(원근법), 반 에이크(유화)', k: ['브루넬레스키', '반 에이크', 'van Eyck', 'Eyck', '원근법'], im: ['vaneyck'], d: '선 원근법의 발견과 유화 물감의 완성. 눈에 보이는 세계를 정확하게.' },
    { y: '1500년 무렵', n: '전성기 르네상스', g: 1, p: '레오나르도 다 빈치, 미켈란젤로, 라파엘로', k: ['다 빈치', 'Leonardo', '미켈란젤로', 'Michelangelo', '라파엘로', 'Raphael', '모나리자', '스푸마토', '르네상스'], im: ['raphael', 'michelangelo'], d: '조화와 균형의 정점. 인간과 고대 학문을 되살리다.' },
    { y: '16세기', n: '북유럽 르네상스', g: 1, p: '뒤러(판화), 브뤼헐(농민 풍속화)', k: ['뒤러', 'Dürer', 'Durer', '브뤼헐', 'Bruegel'], im: ['durer', 'bruegel'], d: '판화로 그림을 널리 퍼뜨리고, 평범한 농민의 삶을 그리다.' },
    { y: '16세기 후반', n: '매너리즘', g: 1, p: '엘 그레코', k: ['엘 그레코', 'El Greco', '매너리즘', '톨레도'], im: ['toledo'], d: '완벽한 조화를 일부러 비틀다. 길게 늘인 인체, 불안한 공간.' },
    { y: '17세기', n: '바로크', g: 2, p: '카라바조, 루벤스, 벨라스케스, 렘브란트, 페르메이르', k: ['카라바조', 'Caravaggio', '루벤스', 'Rubens', '벨라스케스', 'Velázquez', 'Velazquez', '파레하', '렘브란트', 'Rembrandt', '페르메이르', 'Vermeer', '바로크', 'Baroque', '명암법', '키아로스쿠로'], im: ['caravaggio', 'rubens', 'pareja', 'rembrandt', 'vermeer'], d: '빛과 어둠의 극적인 대비, 움직임과 감정의 드라마.' },
    { y: '18세기 전반', n: '로코코', g: 2, p: '프라고나르', k: ['프라고나르', 'Fragonard', '로코코', 'Rococo'], im: ['fragonard'], d: '귀족 사회의 가볍고 화사한 사랑 이야기.' },
    { y: '18세기 후반', n: '신고전주의', g: 2, p: '다비드', k: ['다비드', 'David', '신고전주의', 'Neoclassic', '소크라테스의 죽음'], im: ['socrates'], d: '로코코에 반발해 고대의 엄숙함과 도덕을 되살리다.' },
    { y: '19세기 전반', n: '낭만주의', g: 3, p: '프리드리히, 터너, 들라크루아', k: ['프리드리히', 'Friedrich', '터너', 'Turner', '들라크루아', 'Delacroix', '낭만주의', 'Romantic', '숭고'], im: ['friedrich', 'turner', 'delacroix'], d: '이성보다 감정과 상상. 거대한 자연 앞의 숭고.' },
    { y: '19세기 중반', n: '사실주의', g: 3, p: '쿠르베, 도미에', k: ['쿠르베', 'Courbet', '도미에', 'Daumier', '사실주의', 'Realism', '삼등 열차'], im: ['daumier'], d: '영웅 대신 지금 눈앞의 평범한 사람들.' },
    { y: '1870~80년대', n: '인상주의', g: 3, p: '모네, 드가, 르누아르, 커셋, 카유보트 (환승: 일본 우키요에·자포니즘)', k: ['인상주의', 'Impressionis', '모네', 'Monet', '드가', 'Degas', '르누아르', 'Renoir', '커셋', 'Cassatt', '카유보트', 'Caillebotte', '자포니즘', 'Japonism', '우키요에', '호쿠사이', 'Hokusai'], im: ['lilies', 'degas', 'renoir', 'cassatt', 'caillebotte', 'hokusai'], d: '순간의 빛과 색을 붙잡다. 사진과 일본 판화에서 새 길을 찾다.' },
    { y: '1880~90년대', n: '후기 인상주의', g: 3, p: '세잔, 고흐, 고갱, 쇠라', k: ['후기 인상주의', 'Post-Impression', '세잔', 'Cézanne', 'Cezanne', '고흐', 'Gogh', '고갱', 'Gauguin', '쇠라', 'Seurat', '점묘'], im: ['cezanne', 'starry', 'bedroom', 'gauguin', 'seurat'], d: '빛을 넘어 형태(세잔)·감정(고흐)·상징(고갱)·과학(쇠라)으로.' },
    { y: '1890~1910년대', n: '표현주의 · 빈 분리파', g: 4, p: '뭉크, 클림트', k: ['뭉크', 'Munch', '절규', '표현주의', 'Expressionis', '클림트', 'Klimt', '분리파', 'Secession'], im: ['scream', 'klimt'], d: '마음속 불안과 감정을 형태와 색으로 터뜨리다.' },
    { y: '1905년', n: '야수파', g: 4, p: '마티스', k: ['야수파', 'Fauv', '마티스', 'Matisse'], im: ['matisse'], d: '색은 보이는 대로가 아니라 느끼는 대로.' },
    { y: '1907년~', n: '입체파', g: 4, p: '피카소, 브라크', k: ['입체파', 'Cubis', '피카소', 'Picasso', '브라크', 'Braque'], im: [], d: '여러 방향에서 본 모습을 한 화면에. 원근법과의 결별.' },
    { y: '1910년대', n: '추상', g: 4, p: '칸딘스키', k: ['칸딘스키', 'Kandinsky', '추상', 'abstract'], im: ['kandinsky'], d: '아무것도 닮지 않은 그림. 음악처럼 색과 선으로.' },
    { y: '1917년~', n: '다다 · 개념 미술', g: 4, p: '뒤샹', k: ['뒤샹', 'Duchamp', '레디메이드', '샘'], im: [], d: '"무엇이 예술인가?" 손보다 생각.' },
    { y: '1960년대', n: '팝아트', g: 4, p: '앤디 워홀', k: ['워홀', 'Warhol', '팝아트', 'Pop Art'], im: [], d: '대량 생산과 광고의 시대를 그대로 그리다.' }
  ];
  const G = [['고대·중세', '#8a6d3b'], ['르네상스', '#1f5fd6'], ['바로크·로코코·신고전', '#b8326a'], ['19세기', '#0d8a7f'], ['현대', '#d9601a']];
  const find = txt => { let best = -1, bs = 0; S.forEach((s, i) => { const sc = s.k.reduce((a, w) => a + (txt.split(w).length - 1), 0); if (sc > bs) { bs = sc; best = i; } }); return best; };
  root.ARTMAP = {
    stations: S,
    find,
    btn: pr => { const q = String(pr && pr.q || ''); if (!/^\[미술\]/.test(q)) return ''; const i = find(q); return i < 0 ? '' : '<button class="ghost amapb" data-amap="' + i + '">🗺 서양미술사 노선도에서 보기 · ' + S[i].n + '</button>'; },
    html: cur => {
      const A = root.ART || {};
      const rows = S.map((s, i) => { const c = G[s.g][1], on = i === cur, imgs = on ? s.im.filter(k => A[k]).map(k => '<img src="' + A[k][0] + '" alt="" loading="lazy">').join('') : '';
        return '<li class="' + (on ? 'on' : '') + '" style="--gc:' + c + '"><span class="dot"></span><div><small>' + s.y + '</small><b>' + s.n + (on ? ' <em>지금 이 지문</em>' : '') + '</b><span class="pp">' + s.p + '</span>' + (on ? '<p>' + s.d + '</p>' + (imgs ? '<div class="th">' + imgs + '</div>' : '') : '') + '</div></li>'; }).join('');
      return '<div class="amapo" data-amapx="1"><div class="amapw" role="dialog" aria-label="서양미술사 노선도"><div class="amaph"><b>🗺 서양미술사 노선도</b><button class="ghost" data-amapx="1" aria-label="닫기">✕</button></div>' +
        '<div class="amapl">' + G.map(g => '<span style="--gc:' + g[1] + '"><i></i>' + g[0] + '</span>').join('') + '</div><ol class="amapr">' + rows + '</ol>' +
        '<p class="amapn">역 이름을 따라 내려가면 시대 순서예요. 앞 시대에 대한 "반발"이나 "계승"으로 다음 역이 생겨요. 예: 로코코의 가벼움 → 신고전주의의 엄숙함, 사진의 등장 → 인상주의.</p></div></div>';
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
