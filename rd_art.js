/* 서양미술사 지문 — 고대부터 현대까지 시대 순서
   y = 작품 연도. rd_eng.js / rd_kor.js가 이 목록을 읽어 미술 지문을 시대 순으로 내보내요. */
(function (root) {
  const A = (cap, src) => [src, cap];
  Object.assign(root.ART = root.ART || {}, {
    kouros: A('「쿠로스(청년) 대리석 조각」, 기원전 590–580년 무렵 · 메트로폴리탄 미술관', 'art/kouros.jpg'),
    duccio: A('두초, 「성모자」, 1290–1300년 무렵 · 메트로폴리탄 미술관', 'art/duccio.jpg'),
    vaneyck: A('얀 반 에이크, 「십자가에 못 박힘; 최후의 심판」, 1436–38년 무렵 · 메트로폴리탄 미술관', 'art/vaneyck.jpg'),
    durer: A('알브레히트 뒤러, 「아담과 하와」(동판화), 1504 · 메트로폴리탄 미술관', 'art/durer.jpg'),
    raphael: A('라파엘로, 「성인들과 함께 왕좌에 앉은 성모자」, 1504년 무렵 · 메트로폴리탄 미술관', 'art/raphael.jpg'),
    michelangelo: A('미켈란젤로, 「리비아 무녀를 위한 습작」(붉은 분필), 1510–11년 무렵 · 메트로폴리탄 미술관', 'art/michelangelo.jpg'),
    caravaggio: A('카라바조, 「음악가들」, 1597 · 메트로폴리탄 미술관', 'art/caravaggio.jpg'),
    toledo: A('엘 그레코, 「톨레도 풍경」, 1599–1600년 무렵 · 메트로폴리탄 미술관', 'art/toledo.jpg'),
    rubens: A('루벤스, 「루벤스와 아내 엘렌 푸르망, 아들 프란스」, 1635년 무렵 · 메트로폴리탄 미술관', 'art/rubens.jpg'),
    pareja: A('벨라스케스, 「후안 데 파레하」, 1650 · 메트로폴리탄 미술관', 'art/pareja.jpg'),
    fragonard: A('프라고나르, 「연애편지」, 1770년대 초 · 메트로폴리탄 미술관', 'art/fragonard.jpg'),
    socrates: A('자크 루이 다비드, 「소크라테스의 죽음」, 1787 · 메트로폴리탄 미술관', 'art/socrates.jpg'),
    friedrich: A('카스파르 다비트 프리드리히, 「달을 바라보는 두 남자」, 1825–30년 무렵 · 메트로폴리탄 미술관', 'art/friedrich.jpg'),
    delacroix: A('외젠 들라크루아, 「레베카의 납치」, 1846 · 메트로폴리탄 미술관', 'art/delacroix.jpg'),
    daumier: A('오노레 도미에, 「삼등 열차」, 1864 · 메트로폴리탄 미술관', 'art/daumier.jpg'),
    degas: A('에드가 드가, 「발레 수업」, 1874 · 메트로폴리탄 미술관', 'art/degas.jpg'),
    renoir: A('르누아르, 「두 자매(테라스에서)」, 1881 · 시카고 미술관', 'art/renoir.jpg'),
    cezanne: A('폴 세잔, 「사과와 앵초 화분이 있는 정물」, 1890년 무렵 · 메트로폴리탄 미술관', 'art/cezanne.jpg'),
    gauguin: A('폴 고갱, 「이아 오라나 마리아(마리아를 경배하며)」, 1891 · 메트로폴리탄 미술관', 'art/gauguin.jpg'),
    cassatt: A('메리 커셋, 「아이의 목욕」, 1893 · 시카고 미술관', 'art/cassatt.jpg'),
    klimt: A('구스타프 클림트, 「메다 프리마베시」, 1912–13 · 메트로폴리탄 미술관', 'art/klimt.jpg')
  });
  const kor = [], eng = [];
  const K = (y, t, txt, a, b, know) => kor.push({ f: '미술', y, t, txt, a, b, know });
  const E = (y, t, txt, a, b, know) => eng.push({ f: '미술', y, t, txt, a, b, know });
  const Q = (q, ch, why) => [q, ch, why];

  /* ───────── 국어 ───────── */
  K(-590, '고대 그리스 조각', `@@img:kouros@@
서양 미술의 뿌리는 흔히 고대 그리스에서 찾는다. 기원전 6세기 무렵 그리스 사람들은 '쿠로스'라 불리는 젊은 남성의 대리석 조각을 많이 만들었다. 쿠로스는 정면을 바라보고 두 팔을 몸에 붙인 채 왼발을 살짝 앞으로 내민 자세로 서 있는데, 이는 오래전부터 이어져 온 이집트 조각의 형식을 받아들인 것이다. 얼굴에는 '아르카이크 미소'라 불리는 엷은 미소가 떠올라 있지만, 몸은 아직 굳고 딱딱하다. 그러나 그리스 조각가들은 점차 인체를 관찰하며 더 자연스러운 모습을 찾아 나갔다. 기원전 5세기 고전기에 이르면 몸무게를 한쪽 다리에 싣고 다른 쪽 다리는 편하게 구부려 어깨와 엉덩이가 서로 반대로 기울어진 자세가 나타나는데, 이를 '콘트라포스토'라 한다. 이 자세 덕분에 조각은 금방이라도 걸어 나올 듯한 생동감을 얻었다. 이상적인 비례와 자연스러운 인체를 추구한 그리스 미술은 훗날 르네상스와 신고전주의 화가들이 되돌아가려 한 본보기가 되었다.`,
    Q('윗글에서 설명한 **콘트라포스토**에 해당하는 것은?', ['몸무게를 한쪽 다리에 싣고 다른 다리는 편하게 구부린 자세', '두 팔을 몸에 붙이고 정면을 바라보는 자세', '얼굴에 엷은 미소를 띤 표정', '두 발을 나란히 모으고 선 자세', '앉아서 생각에 잠긴 자세'], ['몸무게를 한쪽 다리에 실어 어깨와 엉덩이가 **반대로 기울어진** 자세예요.', '[[2]]는 쿠로스, [[3]]은 아르카이크 미소예요.']),
    Q('위 쿠로스 조각에 대한 설명으로 알맞지 **않은** 것은?', ['고전기의 콘트라포스토 자세를 잘 보여 준다.', '이집트 조각의 형식을 받아들였다.', '왼발을 살짝 앞으로 내밀고 있다.', '몸이 아직 굳고 딱딱한 느낌이다.', '기원전 6세기 무렵에 만들어졌다.'], ['쿠로스는 콘트라포스토 **이전**의 조각이에요. 두 다리에 무게가 고르게 실려 있어요.']),
    '**서양미술사 출발점**: 고대 그리스·로마 → 중세 → 르네상스 → 바로크 → 로코코 → 신고전주의 → 낭만주의 → 사실주의 → 인상주의 → 후기 인상주의 → 20세기 미술. 이 순서로 지문이 이어져요.');

  K(1295, '중세 미술과 금빛 배경', `@@img:duccio@@
로마 제국이 무너진 뒤 약 천 년 동안 이어진 중세 유럽에서 미술의 가장 큰 목적은 신앙을 전하는 일이었다. 글을 읽지 못하는 사람이 많았기 때문에 성당의 그림과 조각은 성경 이야기를 들려주는 '그림책' 역할을 했다. 중세 화가들은 눈에 보이는 세상을 그대로 옮기기보다 성스러운 의미를 전하는 데 힘썼다. 그래서 배경을 실제 풍경 대신 반짝이는 금박으로 채워 하늘나라의 빛을 나타냈고, 중요한 인물일수록 크게 그렸다. 인물은 평면적이고 표정과 자세도 정해진 틀을 따랐다. 13세기 말 이탈리아 시에나의 화가 두초가 그린 「성모자」에도 금빛 배경과 엄숙한 성모가 등장한다. 그런데 이 그림에서는 아기 예수가 어머니의 베일을 만지작거리고, 성모의 얼굴에는 슬픔이 어려 있으며, 그림 아래쪽에는 난간이 그려져 있어 실제 공간 같은 느낌을 준다. 이처럼 인간적인 감정과 공간감을 담으려는 시도는 같은 시기 피렌체의 화가 조토가 더 크게 밀고 나갔다. 조토는 금박 대신 하늘과 땅이 있는 실제 공간을 그리고, 인물을 묵직한 입체로 표현하며, 슬픔과 놀람을 얼굴과 몸짓으로 생생하게 보여 주었다. 그래서 조토는 흔히 "서양 회화의 아버지"라 불리며, 그의 새로운 시도는 약 백 년 뒤 르네상스의 출발점이 되었다.`,
    Q('윗글에 따르면 중세 화가들이 배경을 **금박**으로 채운 까닭은?', ['하늘나라의 빛과 성스러움을 나타내려고', '실제 풍경을 정확하게 그리려고', '그림값을 싸게 하려고', '원근법을 보여 주려고', '그림을 빨리 완성하려고'], ['"실제 풍경 대신 반짝이는 금박으로 채워 **하늘나라의 빛**을 나타냈다"']),
    Q('윗글에서 두초의 「성모자」가 **르네상스를 예고**한다고 볼 수 있는 근거는?', ['아기 예수의 몸짓과 성모의 감정, 난간의 공간감을 담았다.', '배경을 금박으로 채웠다.', '중요한 인물을 크게 그렸다.', '성경 이야기를 전하려 했다.', '인물을 평면적으로 그렸다.'], ['금박·크기·평면성은 **중세**의 특징이에요. 인간적인 감정과 공간감이 새로운 점이에요.']),
    '**중세 미술**: 비잔틴 모자이크, 고딕 성당의 스테인드글라스도 대표적이에요. 금빛 배경은 동방 정교회의 이콘(성화)에도 쓰여요.');

  K(1511, '미켈란젤로와 습작', `@@img:michelangelo@@
르네상스는 '다시 태어남'이라는 뜻으로, 14세기부터 16세기까지 이탈리아를 중심으로 고대 그리스·로마의 학문과 예술을 되살리려 한 움직임이다. 이 시기 화가들은 신앙과 함께 인간 자체에 관심을 두었고, 인체를 정확히 그리기 위해 해부학까지 공부했다. 미켈란젤로는 그 대표 인물이다. 그는 스스로를 조각가라 여겼지만, 교황의 명령으로 1508년부터 약 4년 동안 로마 시스티나 성당의 천장 전체를 그림으로 채웠다. 높은 발판 위에서 고개를 한껏 젖힌 채 그린 이 작업으로 그는 몸이 크게 상했다고 한다. 위 그림은 천장에 그릴 '리비아 무녀'를 위해 붉은 분필로 그린 습작이다. 미켈란젤로는 남성 모델을 보고 근육과 등, 어깨를 여러 번 고쳐 그렸으며, 발가락만 따로 연습하기도 했다. 이처럼 습작은 완성작 뒤에 숨은 화가의 생각과 노력을 보여 주는 귀한 자료이다.`,
    Q('윗글에서 설명한 **습작**에 대한 이해로 가장 알맞은 것은?', ['완성작을 그리기 전에 부분을 여러 번 연습해 보는 그림이다.', '완성작을 그대로 베낀 그림이다.', '전시를 위해 따로 그린 큰 그림이다.', '조각을 만들고 남은 재료로 만든 작품이다.', '다른 화가가 대신 그린 그림이다.'], ['근육, 어깨, 발가락을 **따로 여러 번 연습**한 그림 = 습작이에요.']),
    Q('윗글의 내용과 일치하지 **않는** 것은?', ['미켈란젤로는 스스로를 화가라고만 여겼다.', '르네상스는 고대 그리스·로마의 문화를 되살리려 했다.', '르네상스 화가들은 해부학을 공부하기도 했다.', '시스티나 성당 천장화는 약 4년 동안 그렸다.', '리비아 무녀 습작에는 남성 모델이 쓰였다.'], ['"그는 스스로를 **조각가**라 여겼지만" — [[1]]이 틀렸어요.']),
    '**르네상스 3대 거장**: 레오나르도 다 빈치(「모나리자」, 스푸마토), 미켈란젤로(「다비드」 조각, 시스티나 천장화), 라파엘로(「아테네 학당」). 영어 지문 「라파엘로와 조화」와 이어져요.');

  K(1600, '엘 그레코와 매너리즘', `@@img:toledo@@
르네상스 거장들이 조화와 균형의 정점을 이룬 뒤, 16세기 후반의 화가들은 그 완벽함을 그대로 따르기보다 일부러 비틀기 시작했다. 인체를 길게 늘이고, 공간을 불안정하게 만들고, 차갑고 낯선 색을 쓰는 이런 경향을 '매너리즘'이라 부른다. 엘 그레코는 그 개성이 가장 두드러진 화가이다. 그리스 크레타섬에서 태어난 그는 베네치아와 로마를 거쳐 스페인 톨레도에 자리를 잡았는데, '엘 그레코'는 스페인어로 '그리스 사람'이라는 뜻의 별명이다. 그의 「톨레도 풍경」은 당시 스페인 미술에서 보기 드문 풍경화이다. 먹구름이 몰려든 초록빛 하늘 아래 언덕 위의 도시가 유령처럼 하얗게 빛난다. 흥미롭게도 엘 그레코는 실제 지형을 그대로 옮기지 않고 대성당 같은 건물의 위치를 바꾸어 그렸다. 그는 눈에 보이는 도시보다 자신이 느낀 도시의 기운을 그리려 했던 것이다. 그의 그림은 오랫동안 잊혔다가, 20세기 표현주의 화가들에게 다시 주목받았다.`,
    Q('윗글로 보아 「톨레도 풍경」에 대한 감상으로 적절하지 **않은** 것은?', ['도시의 건물 위치를 지도처럼 정확하게 옮겨 그렸군.', '먹구름 낀 하늘이 불안한 분위기를 만드는군.', '도시가 유령처럼 하얗게 빛나 보이는군.', '화가가 느낀 도시의 기운을 표현했군.', '당시 스페인에서는 드문 풍경화였군.'], ['엘 그레코는 대성당 등 건물의 **위치를 바꾸어** 그렸어요.']),
    Q('윗글에서 설명한 **매너리즘**의 특징이 아닌 것은?', ['완벽한 조화와 균형을 그대로 따른다.', '인체를 길게 늘인다.', '공간을 불안정하게 만든다.', '차갑고 낯선 색을 쓴다.', '르네상스의 완벽함을 일부러 비튼다.'], ['조화와 균형은 **르네상스**의 특징이에요. 매너리즘은 그것을 비틀었어요.']),
    '**매너리즘**은 르네상스와 바로크 사이(16세기 후반)예요. 엘 그레코의 길쭉한 인물들을 「오르가스 백작의 매장」에서 찾아보세요.');

  K(1650, '벨라스케스와 「후안 데 파레하」', `@@img:pareja@@
17세기 스페인의 디에고 벨라스케스는 국왕 펠리페 4세의 궁정화가로, 왕실 사람들의 초상화를 주로 그렸다. 대표작 「시녀들」은 화가 자신이 그림 속에 등장하고 거울에 왕과 왕비가 비치는 복잡한 구성으로 지금도 많은 이야기를 낳고 있다. 위 그림의 주인공 후안 데 파레하는 벨라스케스의 작업실에서 물감을 준비하고 일을 돕던 조수였다. 그는 노예 신분이었으나 훗날 자유를 얻고 스스로 화가가 되었다. 1650년 로마에 머물던 벨라스케스가 그린 이 초상화는 전시되자마자 큰 찬사를 받았다. 인물은 당당한 눈빛으로 정면을 응시하고 있어, 신분과 상관없이 한 사람의 존엄이 느껴진다. 가까이서 보면 하얀 깃은 몇 번의 빠르고 거친 붓질로 툭툭 칠해져 있지만, 조금 떨어져서 보면 레이스의 질감이 살아난다. 2세기 뒤 프랑스의 화가 에두아르 마네는 벨라스케스를 '화가 중의 화가'라 부르며 그 자유로운 붓질에 감탄했다.`,
    Q('윗글로 보아, 벨라스케스의 붓질이 훗날 인상주의 화가들에게 영향을 주었다고 볼 수 있는 까닭은?', ['가까이서는 거친 붓질이 멀리서는 사실적으로 보이게 했기 때문', '그림 속에 화가 자신을 그려 넣었기 때문', '왕실 사람들을 주로 그렸기 때문', '거울을 이용한 구성을 썼기 때문', '조수를 모델로 삼았기 때문'], ['빠르고 거친 붓질이 **떨어져서 보면** 질감이 살아나는 방식 → 인상주의와 통해요.']),
    Q('윗글의 내용과 일치하는 것은?', ['후안 데 파레하는 훗날 자유를 얻고 화가가 되었다.', '이 초상화는 스페인 궁정에서 그려졌다.', '「시녀들」에는 화가가 등장하지 않는다.', '마네는 벨라스케스의 붓질을 비판했다.', '이 그림은 처음에 혹평을 받았다.'], ['[[2]] 로마에서, [[3]] 화가 자신이 등장, [[4]] 감탄했어요, [[5]] 큰 찬사를 받았어요.']),
    '**바로크**(17세기): 카라바조, 루벤스, 렘브란트, 벨라스케스, 페르메이르. 극적인 빛, 강한 움직임, 생생한 사실감이 특징이에요.');

  K(1787, '다비드와 신고전주의', `@@img:socrates@@
18세기 후반 프랑스에서는 귀족들의 가볍고 화려한 로코코 미술에 대한 반발이 일어났다. 마침 고대 로마 도시 폼페이가 발굴되면서 고대에 대한 관심도 높아졌다. 이런 분위기 속에서 고대 그리스·로마의 엄숙함과 도덕적 가치를 되살리려는 '신고전주의'가 등장했다. 그 중심에 선 화가가 자크 루이 다비드이다. 프랑스 혁명 2년 전인 1787년에 그린 「소크라테스의 죽음」은 아테네의 철학자 소크라테스가 사형 선고를 받고 독배를 마시기 직전의 장면을 담았다. 주위의 제자들은 고개를 떨구거나 벽에 기대어 슬퍼하지만, 소크라테스는 꼿꼿이 앉아 한 손은 독배를 향해 뻗고 다른 손은 하늘을 가리키며 마지막까지 영혼에 대해 이야기한다. 인물들은 무대처럼 가로로 나란히 배치되어 있고, 윤곽선은 조각처럼 또렷하며 색은 절제되어 있다. 다비드는 그림을 통해 죽음 앞에서도 신념을 지키는 용기를 가르치고자 했다.`,
    Q('윗글에서 설명한 **신고전주의**의 특징으로 알맞지 **않은** 것은?', ['가볍고 화려한 장식으로 귀족의 즐거움을 표현한다.', '고대 그리스·로마를 본보기로 삼는다.', '도덕적 교훈을 전하려 한다.', '윤곽선이 조각처럼 또렷하다.', '색이 절제되어 있다.'], ['가볍고 화려한 것은 신고전주의가 반발한 **로코코**의 특징이에요.']),
    Q('「소크라테스의 죽음」 속 소크라테스의 모습이 상징하는 것으로 가장 알맞은 것은?', ['죽음 앞에서도 신념을 지키는 용기', '죽음을 두려워하는 인간의 나약함', '제자들에 대한 원망', '재판에 대한 분노', '삶에 대한 무관심'], ['슬퍼하는 제자들과 달리 **꼿꼿이 앉아** 하늘을 가리키며 이야기를 이어 가요.']),
    '**신고전주의**: 다비드, 앵그르. **낭만주의**(들라크루아)와 "선 vs 색" 대결을 벌였어요. 영어 지문 「들라크루아와 색」과 비교해 보세요.');

  K(1825, '프리드리히와 뒷모습', `@@img:friedrich@@
독일 낭만주의를 대표하는 화가 카스파르 다비트 프리드리히의 그림에는 독특한 인물이 자주 등장한다. 바로 관람객에게 등을 돌린 채 풍경을 바라보는 사람이다. 「달을 바라보는 두 남자」에서도 두 사람은 뿌리째 드러난 늙은 참나무 곁에 서서 저녁 하늘에 걸린 초승달을 조용히 바라보고 있다. 우리는 그들의 얼굴 표정을 볼 수 없다. 그 대신 그들의 뒷모습을 따라 자연스럽게 같은 풍경을 바라보게 되고, 마치 그 자리에 함께 서 있는 듯한 느낌을 받는다. 프리드리히는 "화가는 눈앞에 보이는 것만이 아니라 자기 안에서 보이는 것도 그려야 한다"고 말했다. 그에게 자연은 단순한 경치가 아니라 신비롭고 거대한 무언가를 느끼게 하는 장소였다. 고요한 달빛과 어둑한 숲, 작게 그려진 인물들은 자연 앞에서 사람이 느끼는 경외와 쓸쓸함, 그리고 깊은 사색을 전한다. 그는 같은 주제를 여러 번 그렸으며, 이 그림도 그 가운데 하나이다.`,
    Q('윗글에서 프리드리히가 인물을 **뒷모습**으로 그린 효과로 가장 알맞은 것은?', ['관람객이 인물과 함께 풍경을 바라보는 느낌을 준다.', '인물의 표정을 자세히 보여 준다.', '인물이 누구인지 정확히 알려 준다.', '그림을 더 빨리 완성할 수 있게 한다.', '풍경을 덜 중요하게 만든다.'], ['뒷모습을 따라 **같은 풍경을 바라보게** 되어 그 자리에 함께 서 있는 듯해요.']),
    Q('윗글에 나타난 낭만주의 화가 프리드리히의 생각과 거리가 **먼** 것은?', ['자연은 눈에 보이는 대로 정확히 기록할 대상일 뿐이다.', '화가는 자기 안에서 보이는 것도 그려야 한다.', '자연은 신비롭고 거대한 무언가를 느끼게 한다.', '자연 앞에서 사람은 경외와 쓸쓸함을 느낀다.', '그림은 깊은 사색을 전할 수 있다.'], ['프리드리히에게 자연은 "**단순한 경치가 아니라**" 신비로운 무언가를 느끼게 하는 장소였어요.']),
    '**낭만주의**: 터너(영국), 프리드리히(독일), 들라크루아(프랑스), 고야(스페인). 앞의 「터너와 숭고」 지문과 함께 보세요.');

  K(1864, '도미에와 사실주의', `@@img:daumier@@
19세기 중반 프랑스에서는 신화나 역사, 이상화된 영웅 대신 지금 눈앞의 현실을 있는 그대로 그리자는 '사실주의'가 등장했다. 사실주의의 대표 화가 쿠르베는 "나는 천사를 본 적이 없으니 천사를 그릴 수 없다"는 취지의 말로 그 생각을 밝혔다. 산업 혁명으로 도시가 커지고 기차가 달리던 시대, 오노레 도미에는 바로 그 도시의 평범한 사람들에게 눈을 돌렸다. 그는 신문에 왕과 정치인을 날카롭게 꼬집는 풍자화를 그려 감옥에 갇히기도 했던 화가이다. 「삼등 열차」에는 가장 싼 객차에 빽빽이 앉은 승객들이 등장한다. 앞줄에는 아기에게 젖을 먹이는 젊은 엄마, 바구니를 끌어안은 할머니, 잠든 소년이 앉아 있다. 그들은 서로 말이 없고 지쳐 보이지만, 그 모습에는 고단한 삶을 묵묵히 견디는 사람들의 존엄이 담겨 있다. 거칠고 어두운 붓질은 화려함 대신 진실을 택한 사실주의의 태도를 보여 준다.`,
    Q('윗글로 보아 **사실주의** 화가가 그릴 만한 주제로 가장 알맞은 것은?', ['공장에서 일을 마치고 퇴근하는 노동자들', '구름 위에서 날개를 펴는 천사', '그리스 신화 속 영웅의 모험', '왕의 즉위식을 화려하게 꾸민 장면', '상상 속 이상향의 풍경'], ['사실주의 = **지금 눈앞의 현실**, 평범한 사람들의 삶이에요.']),
    Q('윗글의 「삼등 열차」에 대한 설명으로 알맞지 **않은** 것은?', ['승객들이 즐겁게 대화를 나누는 모습을 그렸다.', '가장 싼 객차의 승객들을 그렸다.', '아기에게 젖을 먹이는 엄마가 앞줄에 있다.', '고단한 삶을 견디는 사람들의 존엄이 담겨 있다.', '거칠고 어두운 붓질을 썼다.'], ['"그들은 서로 **말이 없고** 지쳐 보이지만"']),
    '**사실주의**: 쿠르베, 밀레(「이삭 줍기」), 도미에. 사진기가 발명된 시대(1839)와 겹쳐요. 풍자화는 오늘날 신문의 시사만화로 이어졌어요.');

  K(1890, '세잔, 현대 미술의 아버지', `@@img:cezanne@@
폴 세잔은 인상주의 화가들과 함께 전시했지만 곧 다른 길을 걸었다. 인상주의가 순간적인 빛의 효과를 붙잡느라 사물의 단단한 형태가 흐려진다고 느꼈기 때문이다. 세잔은 "자연을 원기둥, 구, 원뿔로 다루라"는 말을 남겼는데, 사물의 복잡한 겉모습 밑에 숨은 기본 형태를 찾아 화면을 탄탄하게 짜고자 한 것이다. 그는 사과 몇 알과 식탁보를 놓고 수없이 그렸다. 위 정물화를 자세히 보면 식탁은 앞쪽으로 기울어진 듯하고, 사과들은 서로 다른 높이에서 내려다본 것처럼 보인다. 한 시점에서 본 모습을 정확히 옮기는 원근법 대신, 여러 방향에서 본 모습을 한 화면에 조합한 것이다. 또 색을 조금씩 바꾸어 칠해 그림자 없이도 사과의 둥근 부피를 만들어 냈다. 생전에 세잔은 크게 인정받지 못했지만, 그의 이런 실험은 젊은 화가 피카소와 브라크에게 큰 영향을 주어 입체파의 탄생으로 이어졌다. 그래서 세잔은 흔히 '현대 미술의 아버지'라 불린다.`,
    Q('윗글로 보아 세잔이 정물화에서 식탁을 **기울어진 듯** 그린 까닭은?', ['여러 방향에서 본 모습을 한 화면에 조합했기 때문', '원근법을 몰랐기 때문', '식탁이 실제로 기울어져 있었기 때문', '빛의 순간적인 효과를 잡으려 했기 때문', '그림을 빨리 끝내려 했기 때문'], ['한 시점의 원근법 대신 **여러 시점**을 조합했어요.']),
    Q('윗글의 내용과 일치하지 **않는** 것은?', ['세잔은 생전에 큰 명성과 인정을 누렸다.', '세잔은 인상주의가 형태를 흐린다고 느꼈다.', '세잔은 사물의 기본 형태를 찾으려 했다.', '세잔은 색의 변화로 부피를 만들었다.', '세잔의 실험은 입체파에 영향을 주었다.'], ['"생전에 세잔은 크게 **인정받지 못했지만**"']),
    '**후기 인상주의 세 갈래**: 세잔(구조 → 입체파), 고흐(감정 → 표현주의), 고갱(상징·색 → 야수파). 고흐 지문, 고갱 지문과 함께 보세요.');

  K(1891, '고갱과 타히티', `@@img:gauguin@@
증권 중개인으로 일하던 폴 고갱은 서른다섯 살 무렵 직장을 그만두고 전업 화가의 길을 택했다. 그는 산업화된 유럽 문명이 인간을 메마르게 한다고 여겨, 때 묻지 않은 원시의 삶을 찾아 1891년 남태평양의 프랑스령 섬 타히티로 떠났다. 그곳에서 그린 「이아 오라나 마리아」는 타히티 말로 "마리아님, 안녕하세요"라는 뜻으로, 성경 속 '수태고지'의 인사말에서 따온 제목이다. 그림 속 성모와 아기 예수는 타히티 사람의 모습을 하고 있고, 주위에는 열대 과일과 꽃이 가득하며, 날개 달린 천사는 꽃나무 뒤에 숨어 있다. 고갱은 그림자와 원근감을 줄이고 넓고 평평한 색면과 굵은 윤곽선으로 화면을 채웠다. 눈에 보이는 대로가 아니라 마음속 상징과 꿈을 그리려 한 것이다. 그의 강렬한 색은 야수파에 영향을 주었다. 다만 오늘날에는 고갱이 타히티를 유럽인의 환상 속 '낙원'으로만 바라보았다는 비판도 함께 제기된다.`,
    Q('윗글에 나타난 고갱의 그림 특징으로 알맞지 **않은** 것은?', ['그림자와 원근감을 강조해 실제처럼 그렸다.', '넓고 평평한 색면을 썼다.', '굵은 윤곽선을 썼다.', '성경 이야기를 타히티의 모습으로 옮겼다.', '마음속 상징과 꿈을 그리려 했다.'], ['고갱은 그림자와 원근감을 **줄였어요**.']),
    Q('윗글의 마지막 문장에 담긴 관점으로 가장 알맞은 것은?', ['예술가가 다른 문화를 바라보는 시선도 비판적으로 살펴야 한다.', '고갱의 그림은 색이 너무 강렬하다.', '타히티는 실제로 낙원이었다.', '고갱은 유럽으로 돌아가야 했다.', '원시의 삶은 문명보다 열등하다.'], ['유럽인의 환상 속 "낙원"으로만 본 **시선**에 대한 비판이에요. 작품을 감상할 때 이런 관점도 함께 생각해 보세요.']),
    '**오리엔탈리즘·식민주의 시선**은 사회·윤리 지문에도 자주 나오는 개념이에요. 고갱은 야수파 마티스의 강렬한 색에 영향을 주었어요.');

  K(1907, '입체파', `20세기 초, 파리의 젊은 화가 파블로 피카소와 조르주 브라크는 수백 년 동안 서양 미술을 지배해 온 원근법에 정면으로 도전했다. 원근법은 한 사람이 한 자리에서 한 순간에 본 모습을 그리는 방법이다. 그러나 실제로 우리는 사물을 이리저리 돌려 보며 그 모습을 알게 된다. 두 화가는 세잔의 실험을 이어받아 사물을 여러 방향에서 본 모습으로 쪼갠 뒤, 그 조각들을 한 화면에 다시 짜 맞추었다. 그래서 입체파 그림 속 얼굴은 정면에서 본 눈과 옆에서 본 코를 동시에 가지기도 한다. 이 운동의 출발점으로 꼽히는 피카소의 「아비뇽의 처녀들」(1907)에는 아프리카 조각에서 받은 영향도 뚜렷하다. 1912년 무렵에는 그림에 신문지나 벽지 조각을 직접 붙이는 '콜라주' 기법까지 등장했다. 입체파는 그림이 세상을 비추는 창문이 아니라, 화가가 새롭게 짜 맞춘 하나의 독립된 세계일 수 있음을 보여 주었다. ※ 피카소와 브라크의 작품은 아직 저작권이 남아 있어 이 앱에는 싣지 않았다.`,
    Q('윗글에 따르면 입체파 화가들이 **원근법**에 도전한 까닭은?', ['실제로 우리는 사물을 여러 방향에서 보며 알게 되기 때문에', '원근법은 그리기가 너무 쉬웠기 때문에', '사진기가 원근법을 쓸 수 없었기 때문에', '아프리카에는 원근법이 없었기 때문에', '빛의 순간적인 효과를 잡기 위해'], ['원근법은 "한 자리에서 한 순간에 본 모습" → 입체파는 **여러 방향에서 본 모습**을 조합했어요.']),
    Q('윗글로 보아 입체파 그림에서 볼 수 있는 모습으로 가장 알맞은 것은?', ['정면에서 본 눈과 옆에서 본 코가 한 얼굴에 함께 있다.', '안개처럼 부드럽게 번진 윤곽선이 있다.', '작은 색 점이 촘촘히 찍혀 있다.', '금박으로 채운 배경에 성인이 있다.', '먼 곳이 작게 보이는 깊은 공간이 있다.'], ['**여러 시점의 조합**이 입체파의 핵심이에요. [[2]]스푸마토, [[3]]점묘법, [[4]]중세, [[5]]원근법']),
    '**저작권**: 우리나라는 작가가 세상을 떠난 뒤 70년 동안 저작권이 보호돼요. 피카소는 1973년에 세상을 떠났어요. 그래서 고흐(1890년 사망)의 그림은 자유롭게 쓸 수 있지만 피카소의 그림은 그렇지 않아요.');

  K(1917, '뒤샹과 "무엇이 예술인가"', `1917년 미국 뉴욕의 한 전시회에 이상한 작품이 출품되었다. 공장에서 만든 남성용 소변기를 눕혀 놓고 'R. Mutt 1917'이라는 서명을 적은 뒤 「샘」이라는 제목을 붙인 것이다. 출품한 사람은 프랑스 출신의 예술가 마르셀 뒤샹이었다. 누구나 돈만 내면 작품을 낼 수 있다던 이 전시회는 결국 「샘」을 전시하지 않았다. 뒤샹은 이렇게 이미 만들어진 물건을 골라 새로운 이름과 관점을 부여한 것을 '레디메이드'라 불렀다. 그가 던진 질문은 단순했다. 작가가 손으로 직접 만들지 않아도 예술이 될 수 있는가? 예술의 가치는 솜씨에 있는가, 아니면 생각에 있는가? 이 질문은 20세기 미술의 방향을 크게 바꾸었다. 그 뒤 작품의 아이디어 자체를 중시하는 개념 미술이 나타났고, 1960년대 미국의 화가 앤디 워홀은 수프 깡통 같은 대량 생산 상품을 그대로 그려 팝아트를 이끌었다. 오늘날 미술관에서 "이것도 예술이야?"라고 묻게 되는 순간, 우리는 뒤샹이 던진 질문 앞에 서 있는 셈이다.`,
    Q('윗글에서 설명한 **레디메이드**에 해당하는 것은?', ['가게에서 산 의자를 골라 제목을 붙여 전시한 것', '물감으로 의자를 정밀하게 그린 그림', '나무를 깎아 직접 만든 의자 조각', '의자를 사진으로 찍어 인쇄한 것', '의자 모양을 점토로 빚은 작품'], ['이미 만들어진 물건을 **골라** 새 이름과 관점을 부여한 것 = 레디메이드']),
    Q('뒤샹의 「샘」이 던진 질문으로 가장 알맞은 것은?', ['예술의 가치는 솜씨에 있는가, 생각에 있는가?', '소변기는 어떻게 만드는가?', '전시회 출품료는 얼마가 적당한가?', '그림은 얼마나 크게 그려야 하는가?', '조각은 대리석으로 만들어야 하는가?'], ['"작가가 직접 만들지 않아도 예술이 될 수 있는가?" — 예술의 **정의**를 묻는 질문이에요.']),
    '**20세기 미술 흐름**: 야수파·표현주의(색과 감정) → 입체파(형태) → 추상(칸딘스키) → 다다·뒤샹(예술이란?) → 초현실주의(꿈) → 추상표현주의(폴록) → 팝아트(워홀) → 개념미술. 미술 수행평가와 비문학 지문에 자주 나와요.');

  /* ───────── English ───────── */
  E(1436, '얀 반 에이크와 유화', `People once believed that the Flemish painter Jan van Eyck invented oil painting. That is not true; oil paints existed before him. What he did was perfect the technique. Instead of mixing all the colors at once, he built up a picture in many thin, transparent layers called glazes. Light passes through each layer and bounces back, so the colors glow like stained glass. Because oil paint dries slowly, he could also blend colors smoothly and add astonishing detail. In The Crucifixion and The Last Judgment, two tall panels painted in the 1430s, you can count the soldiers' armor plates and see tiny figures in the distant city of Jerusalem. Painters across Europe, including those in Italy, soon adopted his methods.
@@img:vaneyck@@`,
    Qz('According to the passage, which is TRUE about Jan van Eyck?', ['He improved oil painting with thin, transparent layers.', 'He was the first person ever to use oil paints.', 'He painted only large, simple shapes.', 'His paints dried very quickly.', 'Italian painters refused to use his methods.'], ['"he did ... perfect the technique" — 발명이 아니라 **완성**했어요.', '얇고 투명한 층(glaze)을 여러 번 쌓았어요.']),
    Qz('Why do van Eyck’s colors seem to glow?', ['Light passes through the transparent layers and reflects back.', 'He mixed gold into every color.', 'He painted on glass instead of wood.', 'He used electric light in his studio.', 'He covered the painting with black paint.'], ['"Light passes through each layer and bounces back" — 스테인드글라스처럼 빛나요.']),
    '**북유럽 르네상스**: 얀 반 에이크, 뒤러, 브뤼헐. 이탈리아가 이상적인 인체와 원근법에 강했다면, 북유럽은 **유화의 정밀한 묘사**에 강했어요.');

  E(1504, '뒤러와 판화', `In 1504, the German artist Albrecht Dürer made an engraving of Adam and Eve. To make an engraving, an artist cuts lines into a copper plate with a sharp tool, fills them with ink, and presses paper onto the plate. Unlike a painting, which exists only once, a print can be made hundreds of times. This allowed Dürer's images to travel across Europe and made him famous in his own lifetime. He had traveled to Italy and studied the Italian interest in ideal human proportions, and his Adam and Eve show that study. Dürer was also a smart businessman. He signed his works with a distinctive "AD" monogram and is said to have taken a copier of his prints to court — an early example of protecting an artist's brand.
@@img:durer@@`,
    Qz('According to the passage, what was the biggest advantage of prints?', ['They could be made many times and spread widely.', 'They used more colors than paintings.', 'They could not be copied by anyone.', 'They were always larger than paintings.', 'They were made without any tools.'], ['"a print can be made hundreds of times" → 널리 퍼질 수 있었어요.']),
    Qz('Why does the writer mention the "AD" monogram?', ['to show that Dürer protected his name like a brand', 'to explain how copper plates are made', 'to prove that Dürer lived in Italy', 'to show that Dürer painted only Adam and Eve', 'to describe the ink he used'], ['서명을 상표처럼 쓰고 베낀 사람을 **법정에 세웠다**고 전해지는 예시예요.']),
    '**판화**: 목판화(호쿠사이), 동판화(뒤러), 석판화(도미에). 인쇄술(구텐베르크, 1450년 무렵)과 함께 그림과 지식을 대중에게 퍼뜨렸어요.');

  E(1504, '라파엘로와 조화', `If Leonardo da Vinci was the curious inventor and Michelangelo the passionate sculptor, Raphael was the master of harmony. His paintings feel calm, balanced, and graceful. He often arranged figures in the shape of a triangle or pyramid, which gives a composition stability. In this altarpiece, painted when he was only about twenty-one, the Virgin Mary sits on a high throne at the top of the triangle, while saints stand symmetrically on each side below. Raphael learned quickly from everyone around him, absorbing the best of Leonardo's softness and Michelangelo's strength. In Rome he painted The School of Athens, which gathers the great philosophers of ancient Greece in one grand hall. He died in 1520 at the age of thirty-seven, yet his style became the model for art academies for centuries.
@@img:raphael@@`,
    Qz('What gives Raphael’s compositions a feeling of stability?', ['arranging figures in a triangle or pyramid shape', 'using only dark colors', 'leaving the background empty', 'painting figures from behind', 'cutting off figures at the edge'], ['삼각형(피라미드) 구도 → **안정감**']),
    Qz('Which is NOT true about Raphael according to the passage?', ['He refused to learn from other artists.', 'He painted this altarpiece when he was young.', 'He painted The School of Athens.', 'He died at the age of thirty-seven.', 'His style influenced art academies for centuries.'], ['"Raphael learned quickly from everyone around him" — 다른 화가들에게서 **적극적으로 배웠어요**.']),
    '**「아테네 학당」**: 가운데에 플라톤과 아리스토텔레스가 있고, 소실점이 두 사람 사이에 있어 원근법의 교과서로 불려요. 국어 「원근법과 명암법」 지문과 이어져요.');

  E(1597, '카라바조의 사실성', `Caravaggio shocked Rome around 1600. Earlier painters made saints and heroes look idealized and beautiful, but Caravaggio used ordinary people from the streets as his models, with dirty feet and wrinkled faces. He also lit his scenes with a single strong light, like a spotlight, leaving the rest in deep darkness. This dramatic contrast is called tenebrism. The Musicians, an early work, shows four young men preparing for a concert; one tunes a lute, and another looks straight out at us. His life was as dramatic as his art. He was often in fights, and in 1606 he killed a man and had to flee Rome. Even so, his realism and theatrical lighting spread across Europe, influencing artists from Rembrandt to Velázquez.
@@img:caravaggio@@`,
    Qz('What was new about Caravaggio’s models?', ['He used ordinary people from the streets.', 'He used only famous kings and queens.', 'He painted from statues instead of people.', 'He never used models at all.', 'He used only children as models.'], ['"Caravaggio used **ordinary people from the streets** as his models"']),
    Qz('What does "tenebrism" refer to?', ['a strong contrast between bright light and deep darkness', 'painting with tiny dots of color', 'using gold leaf for the background', 'painting outdoors in natural light', 'arranging figures in a triangle'], ['한 줄기 강한 빛 + 깊은 어둠 = **테네브리즘**(극단적인 명암법)']),
    '카라바조의 빛은 국어 지문 「원근법과 명암법」의 **키아로스쿠로**를 더 극단으로 밀어붙인 것이에요. 렘브란트, 벨라스케스에게 이어졌어요.');

  E(1635, '루벤스와 바로크', `Peter Paul Rubens of Antwerp was perhaps the busiest painter of the seventeenth century. He ran a large workshop where assistants helped him complete huge paintings for churches and palaces across Europe. He spoke several languages and even worked as a diplomat, carrying peace messages between Spain and England. Baroque art, which Rubens helped define, is full of movement and emotion: swirling figures, rich colors, and diagonal lines that seem to burst out of the frame. In this painting, however, Rubens shows a more personal side. He strolls in his garden with his young wife, Helena Fourment, and their little son Frans. A parrot, blooming flowers, and soft light add to the feeling of family happiness.
@@img:rubens@@`,
    Qz('Which is NOT mentioned as a feature of Baroque art?', ['calm, still figures arranged in straight rows', 'movement and emotion', 'swirling figures', 'rich colors', 'diagonal lines'], ['정적이고 반듯하게 늘어선 인물은 바로크와 반대예요. 바로크는 **움직임과 감정**이 넘쳐요.']),
    Qz('Which is TRUE about Rubens according to the passage?', ['He also worked as a diplomat.', 'He worked completely alone.', 'He spoke only one language.', 'He painted only small pictures.', 'He never painted his own family.'], ['"even worked as a **diplomat**" — 스페인과 영국 사이에서 평화 메시지를 전했어요.']),
    '**바로크(Baroque)**는 "일그러진 진주"라는 포르투갈어에서 왔다고 해요. 음악에서도 바흐·비발디의 시대를 바로크라 불러요.');

  E(1772, '프라고나르와 로코코', `In eighteenth-century France, wealthy aristocrats decorated their elegant homes with paintings that were light, playful, and charming. This style is called Rococo. Compared with the dramatic Baroque, Rococo art uses soft pastel colors, curving lines, and cheerful subjects such as love, games, and parties in beautiful gardens. Jean-Honoré Fragonard was one of its masters. In The Love Letter, a fashionable young woman with powdered hair turns from her desk, holding a bouquet of flowers and a secret note. Her little dog watches her, and the warm golden light makes the room feel cozy and private. Fragonard painted quickly with lively brushstrokes. But when the French Revolution broke out in 1789, the world of the aristocrats collapsed, and the serious Neoclassical style replaced the Rococo.
@@img:fragonard@@`,
    Qz('Which best describes Rococo art?', ['light and playful, with pastel colors and curving lines', 'serious and moral, with sharp outlines', 'dark and dramatic, with strong spotlights', 'made only of geometric shapes', 'showing poor workers in factories'], ['로코코 = 가볍고 경쾌함, **파스텔 색**, 곡선, 사랑과 놀이']),
    Qz('Why did the Rococo style decline?', ['The French Revolution ended the world of the aristocrats.', 'Painters ran out of pastel colors.', 'Fragonard stopped painting women.', 'Photography was invented.', 'People preferred Japanese prints.'], ['1789년 **프랑스 혁명**으로 귀족 사회가 무너지고 신고전주의가 자리를 차지했어요.']),
    '**로코코 → 신고전주의**: 귀족의 즐거움 → 시민의 도덕과 용기. 국어 지문 「다비드와 신고전주의」로 바로 이어져요.');

  E(1846, '들라크루아와 색', `In the early nineteenth century, French painting was divided into two camps. On one side stood Ingres and the Neoclassicists, who believed that line and drawing were the foundation of art. On the other side stood Eugène Delacroix, the leader of Romanticism, who believed that color and movement could express emotion more powerfully. Delacroix's most famous work, Liberty Leading the People, celebrates the July Revolution of 1830. The Abduction of Rebecca takes its story from Walter Scott's novel Ivanhoe: a knight carries off a young woman while a castle burns in the background. Everything twists and moves — horses, bodies, smoke. Delacroix also traveled to North Africa, where the intense light and colors deeply influenced him and, later, the Impressionists.
@@img:delacroix@@`,
    Qz('What did Delacroix believe was most important in painting?', ['color and movement', 'perfect outlines', 'calm, balanced shapes', 'tiny details', 'gold backgrounds'], ['앵그르(선) vs 들라크루아(**색과 움직임**)']),
    Qz('Where does the story of The Abduction of Rebecca come from?', ['a novel by Walter Scott', 'the Bible', 'a Greek myth', 'a newspaper report', 'a Japanese print'], ['"takes its story from Walter Scott’s novel **Ivanhoe**"']),
    '**「민중을 이끄는 자유의 여신」**(1830)은 프랑스 혁명 정신의 상징으로 교과서에 자주 나와요. 낭만주의는 문학(바이런, 위고)·음악(쇼팽, 슈베르트)에서도 함께 일어났어요.');

  E(1874, '드가와 무용수', `Edgar Degas exhibited with the Impressionists, but he disliked the name and preferred to call himself a realist. Unlike Monet, he rarely painted outdoors; he was more interested in people, movement, and modern life in Paris. His favorite subject was ballet dancers, whom he drew and painted hundreds of times. Interestingly, he usually showed them not on stage but at rehearsals: stretching, scratching their backs, waiting for their turn, or listening to the teacher. In The Dance Class, an old ballet master leans on his stick while young dancers gather around him. Degas often cut off figures at the edges and viewed scenes from unusual angles, an approach influenced by photography and Japanese prints. The result feels like a snapshot of a real moment.
@@img:degas@@`,
    Qz('According to the passage, how did Degas usually show ballet dancers?', ['during practice and rehearsals', 'only during the final performance', 'only as small dolls', 'sleeping at home', 'dancing outdoors in gardens'], ['"usually showed them not on stage but at **rehearsals**"']),
    Qz('Which influenced Degas’s unusual angles and cut-off figures?', ['photography and Japanese prints', 'ancient Greek sculpture', 'medieval gold backgrounds', 'Raphael’s triangles', 'Cézanne’s cylinders'], ['"influenced by **photography and Japanese prints**" — 스냅사진 같은 느낌이에요.']),
    '드가는 조각 「14살의 어린 무용수」도 유명해요. 인상주의 화가들은 저마다 달랐어요: 모네(빛과 풍경), 드가(움직임과 사람), 르누아르(행복한 사람들), 커셋(엄마와 아이).');

  E(1881, '르누아르의 기쁨', `"Why shouldn't art be pretty? There are enough unpleasant things in the world." This idea, often linked to Pierre-Auguste Renoir, captures the spirit of his paintings. Renoir loved painting people enjoying themselves: friends dancing, boating, and chatting in the sunshine. Two Sisters (On the Terrace) shows a young woman in a dark blue dress and a little girl in a flowered hat, sitting on a terrace above the river Seine. Behind them, leaves and water melt into soft, feathery brushstrokes. Despite the title, the two models were not actually sisters. Renoir started his career painting flowers on porcelain plates in a factory, which may explain his love of delicate, bright colors. Late in life, his hands were badly damaged by arthritis, but he kept painting, with the brush placed between his stiff fingers.
@@img:renoir@@`,
    Qz('According to the passage, which is TRUE?', ['The two models in Two Sisters were not really sisters.', 'Renoir mostly painted sad and lonely people.', 'Renoir started his career as a sculptor.', 'The painting shows a stormy sea.', 'Renoir stopped painting after he became ill.'], ['"the two models were **not actually sisters**"', '[[5]] 손에 붓을 묶고 **계속** 그렸어요.']),
    Qz('What can we infer about Renoir’s view of art?', ['Art can bring happiness and beauty to people.', 'Art should show only the dark side of life.', 'Art must teach serious moral lessons.', 'Art should avoid bright colors.', 'Art is only for kings and queens.'], ['즐거운 사람들, 밝은 색 → 예술은 **기쁨과 아름다움**을 줄 수 있다는 생각이에요.']),
    '르누아르의 대표작 「물랭 드 라 갈레트의 무도회」(1876)는 햇살 아래 춤추는 파리 시민들을 그렸어요. 인상주의의 **행복한 얼굴**이에요.');

  E(1893, '메리 커셋', `Mary Cassatt was born in the United States but spent most of her career in Paris. At a time when women were not allowed to study at the official art school there, she trained by copying old masters in museums. In 1877 Edgar Degas invited her to exhibit with the Impressionists, and she became the only American to show work with the group in Paris. Cassatt is best known for tender scenes of mothers and children. In The Child's Bath, a mother washes her child's feet in a basin. We look down on them from above, and the bold patterns of the striped dress and the rug flatten the space. Both features come from Japanese prints, which Cassatt saw at a large exhibition in Paris in 1890. She also encouraged American collectors to buy Impressionist paintings, which is one reason many of them are in American museums today.
@@img:cassatt@@`,
    Qz('Which is NOT true about Mary Cassatt according to the passage?', ['She studied at the official art school in Paris.', 'She was born in the United States.', 'Degas invited her to exhibit with the Impressionists.', 'She often painted mothers and children.', 'She helped Americans collect Impressionist art.'], ['"women were **not allowed** to study at the official art school" — 박물관에서 옛 거장들의 그림을 베끼며 배웠어요.']),
    Qz('Which features of The Child’s Bath came from Japanese prints?', ['the view from above and the bold flat patterns', 'the dark background and spotlight', 'the gold leaf and halo', 'the tiny dots of color', 'the triangle composition'], ['위에서 내려다본 시점 + 평평한 무늬 → **일본 판화**의 영향(자포니즘)']),
    '앞의 「자포니즘」 지문과 이어져요. 커셋 덕분에 미국 미술관들이 인상주의 명작을 많이 갖게 되었어요. 시카고 미술관 그림들이 그 예예요.');

  E(1912, '클림트와 빈 분리파', `In 1897, a group of young artists in Vienna broke away from the city's conservative art association. They called themselves the Vienna Secession, and their motto was "To every age its art, to art its freedom." Their leader and first president was Gustav Klimt. Klimt is famous for his "golden phase," when he used real gold leaf in paintings such as The Kiss, combining Western painting with the flat, decorative patterns of Byzantine mosaics and Japanese art. He was also an admired portrait painter. Mäda Primavesi shows a nine-year-old girl standing firmly with her feet apart, looking straight at us with confidence. Around her, flowers and butterflies float on a lilac background like the pattern on fabric. Klimt blurred the line between fine art and decoration.
@@img:klimt@@`,
    Qz('What does the motto "To every age its art, to art its freedom" suggest?', ['Each period should create its own new art freely.', 'Artists should copy the styles of the past.', 'Art should be controlled by the government.', 'Only gold should be used in art.', 'Art should not change over time.'], ['보수적인 협회를 떠나 **시대에 맞는 새로운 예술**을 자유롭게 하자는 뜻이에요.']),
    Qz('According to the passage, which is TRUE about Klimt?', ['He used real gold leaf in some paintings.', 'He was against the Vienna Secession.', 'He painted only landscapes.', 'Mäda Primavesi is a portrait of an old woman.', 'He avoided decorative patterns.'], ['"used **real gold leaf** in paintings such as The Kiss"']),
    '**아르 누보**(1890–1910년 무렵): 덩굴 같은 곡선과 장식이 특징인 양식으로 건축·포스터·가구에도 퍼졌어요. 클림트의 금빛은 중세 금박 배경, 비잔틴 모자이크와 이어져요.');

  function Qz(q, ch, why) { return [q, ch, why]; }
  root.RD_ART = { kor, eng };
})(typeof window !== 'undefined' ? window : globalThis);
