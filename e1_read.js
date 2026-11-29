/* 고2 영어Ⅰ — 개념 읽기와 암기노트 (원리 중심, 중학 기초부터) */
(function () {
  const W = s => '**왜 그럴까?** ' + s;
  const J = s => '**중학 기초 다시 보기** ' + s;
  const R = window.READ = window.READ || {}, M = window.MEMO = window.MEMO || {};
  R['e1-gram'] = {
    A1: [J('과거 시제 = 동사 + -ed(불규칙 동사 주의: go-went-gone, see-saw-seen). 현재완료 = have/has + p.p.'),
      '**과거**: "그때" 끝난 일(yesterday, last ~, ago, in 2010, When ~?). **현재완료**: 과거에 시작해 **지금과 이어진** 일 — 경험(ever, never, before), 계속(for, since), 완료(just, already, yet), 결과(have lost = 잃어서 지금 없다). **과거완료**(had p.p.)는 과거의 어느 때보다 더 이전.',
      W('우리말은 "먹었다" 하나지만 영어는 "그때 먹었다(ate)"와 "먹어서 지금 배부르다(have eaten)"를 구별해요. 현재완료는 이름 그대로 "현재"가 중심이라, 끝난 과거 시점(yesterday)과는 어울릴 수 없어요.')],
    A2: [J('수동태 = be + p.p. (+ by 행위자). 시제는 be동사로 나타내요: is made / was made / will be made / has been made.'),
      '행위자가 중요하지 않거나 모를 때, 당한 대상이 주제일 때 수동태를 써요. **자동사**(happen, occur, appear, disappear, arrive, die)는 목적어가 없어서 수동태가 불가능해요. It is said that ~ / 주어 is said to ~.',
      W('수동태는 능동태의 "목적어"를 주어 자리로 올린 문장이에요. 그러니 목적어가 애초에 없는 동사는 수동태로 만들 재료가 없어요.')],
    A3: [J('조동사 + 동사원형: can(능력·허가), may(허가·추측), must(의무·강한 추측), should(충고).'),
      '과거에 대한 추측·후회: **must have p.p.**(~했음에 틀림없다), **may/might have p.p.**(~했을지도 모른다), **can\'t have p.p.**(~했을 리 없다), **should have p.p.**(~했어야 했는데 — 후회), shouldn\'t have p.p.(~하지 말았어야 했는데).',
      W('"지금" 하는 판단(조동사)과 "과거의" 일(have p.p.)을 한 줄에 담는 방법이에요. 조동사 자체는 과거형이 마땅치 않아서 뒤에 have p.p.를 붙여 시간을 뒤로 보내요.')],
    A4: [J('조건문 If + 현재, will ~ 은 실제로 일어날 수 있는 일이에요(If it rains, I will stay home).'),
      '**가정법 과거**(지금 사실의 반대): If + 과거(be → were), would/could + 동사원형. **가정법 과거완료**(과거 사실의 반대): If + had p.p., would/could + have p.p. **I wish / as if** + 가정법. If 생략 시 도치: Were it not for ~ / Had I known ~.',
      W('시제를 한 칸 과거로 밀면 "현실과 거리가 멀다"는 신호가 돼요. 현재의 상상은 과거형으로, 과거의 상상은 과거완료형으로 한 칸씩 밀어요.')],
    B1: [J('to부정사 = to + 동사원형(명사·형용사·부사 역할). 동명사 = 동사 + -ing(명사 역할).'),
      'to부정사만: want, hope, decide, plan, expect, promise, refuse. 동명사만: enjoy, finish, avoid, mind, give up, keep, practice. 뜻이 달라지는 동사: **remember/forget + to**(할 일) vs **+ -ing**(한 일), **stop + -ing**(그만두다) vs **stop + to**(~하려고 멈추다), **try + to**(노력하다) vs **try + -ing**(시험 삼아 해 보다).',
      W('to는 원래 "~쪽으로"라는 방향의 말이에요. 그래서 to부정사에는 "앞으로 할 일, 목적"의 느낌이, 동명사에는 "이미 하고 있거나 한 일"의 느낌이 남아 있어요.')],
    B2: [J('현재분사(-ing): 진행·능동 (a crying baby). 과거분사(p.p.): 완료·수동 (fallen leaves, a stolen bike).'),
      '감정 동사: **-ing = 감정을 일으키는**(boring, surprising), **-ed = 감정을 느끼는**(bored, surprised). **분사구문**: 접속사·같은 주어 생략 → 능동이면 -ing, 수동이면 (Being) p.p. with + 명사 + 분사(~한 채로).',
      W('분사는 "꾸미는 명사가 그 동작을 하는가, 당하는가" 하나만 따지면 돼요. 영화는 지루함을 "주고"(boring movie), 나는 지루함을 "받아요"(I am bored).')],
    B3: [J('관계대명사: 사람 who(m), 사물 which, 둘 다 that, 소유 whose. 목적격 관계대명사는 생략 가능해요.'),
      '**what** = the thing(s) which → 앞에 선행사가 없어요. 관계부사 where(장소)/when(시간)/why(이유)/how(방법) = 전치사 + which. 콤마(,) 뒤에는 that을 쓸 수 없어요(계속적 용법).',
      W('관계대명사 뒤 문장에는 주어나 목적어 한 자리가 비어 있어요(그 자리를 관계대명사가 대신하니까). 관계부사 뒤는 빠진 것 없이 완전해요. 그래서 "장소면 where"가 아니라 "뒤가 완전하면 where"예요.')],
    B4: [J('비교급 -er/more + than, 최상급 the -est/most. 불규칙: good-better-best, bad-worse-worst, many-more-most.'),
      '**the 비교급, the 비교급**(~할수록 더 …), 배수 + as 원급 as / 비교급 than, 비교급 + than any other + 단수 명사. **병렬**: and/or/but 앞뒤는 같은 형태. **수 일치**: 수식어(전치사구·관계사절·분사구)를 건너뛰고 진짜 주어에 맞춰요. each/every/the number of → 단수, a number of → 복수.',
      W('긴 주어 뒤 동사를 고르는 문제는 수식어에 괄호를 치는 습관이 답이에요. "The Amazon rainforest (which covers ~) produces"처럼 괄호 밖만 보면 주어와 동사가 바로 보여요.')]
  };
  M['e1-gram'] = {
    A1: ['과거 = 그때 끝남 · 현재완료 = 지금과 이어짐', '!yesterday·ago·When + 현재완료 ✗', '과거완료 = 과거의 과거'],
    A2: ['be + p.p. (시제는 be로)', '!happen·appear·arrive는 수동태 ✗', 'It is said that ~'],
    A3: ['must have p.p. 틀림없다 · can\'t have p.p. 리 없다', 'should have p.p. = 했어야 했는데(후회)'],
    A4: ['지금 반대: If + 과거, would + 원형', '과거 반대: If + had p.p., would have p.p.', 'Were it not for = If it were not for'],
    B1: ['enjoy·finish·avoid + -ing', 'want·decide·hope + to', 'remember to(할 일) vs -ing(한 일)'],
    B2: ['-ing = 능동·감정을 줌 · p.p. = 수동·감정을 받음', '분사구문: 주어가 하면 -ing'],
    B3: ['뒤가 불완전 → 관계대명사 · 완전 → 관계부사', '!what 앞에는 선행사 ✗'],
    B4: ['the 비교급, the 비교급', '병렬 = 같은 형태', 'the number of 단수 · a number of 복수']
  };
  R['e1-read'] = {
    A1: ['**주제 찾기**: 첫 문장(도입) → However/But 뒤(반전, 핵심) → 마지막 문장(정리). 실험이 나오면 결과 뒤 "In other words / This shows"가 요지예요.',
      '**어휘 추론**: 모르는 단어는 앞뒤 문장의 예시·반대말·재진술로 짐작해요. 비유 표현("a save button")은 무엇과 무엇을 견주었는지 찾아요.',
      W('필자는 독자가 흔히 믿는 생각을 먼저 꺼낸 뒤 "하지만"으로 뒤집으며 자기 주장을 펼쳐요. 그래서 However 뒤가 글의 심장이에요.')],
    A2: ['**설명문의 흐름**: 질문(Why ~?) → 원리 → 결과(As a result, so) → 다른 경우에 적용(however).',
      '원인 표시어(because, due to, since, as)와 결과 표시어(so, therefore, as a result, thus)에 표시하면 인과 관계가 그림처럼 보여요.',
      W('과학 지문은 "어려운 단어"보다 "원인과 결과의 연결"을 묻는 문제가 많아요. 단어를 몰라도 화살표만 그리면 대부분 풀려요.')],
    A3: ['**주장하는 글**: 통념(Many people think ~) → 반박(But) → 주장(must, should, need to) → 근거·예시.',
      '**제목**은 주제를 짧고 인상적으로 바꾼 말이에요. 지문의 핵심어(데이터, 시간 보정)가 들어 있고 너무 넓거나 좁지 않은 것을 골라요.',
      W('"통념"은 필자의 생각이 아니에요. 필자가 반박하려고 꺼낸 생각을 필자의 주장으로 고르는 것이 가장 흔한 오답이에요.')],
    A4: ['**빈칸 추론**: 빈칸 문장은 대개 글의 주제문이에요. 앞 문장들이 말하는 방향(열을 줄임 → cooler, 음식 → food supply)과 같은 말을 골라요.',
      '숫자·비율 표현: one out of three(3분의 1), more than half(절반 이상), several degrees(몇 도).',
      W('필자는 같은 생각을 여러 번 다른 말로 반복해요(재진술). 빈칸은 그 반복 중 하나를 지운 자리라서 다른 반복을 찾으면 답이 보여요.')],
    B1: ['**경제 개념 지문**: 정의(Economists call this ~) → 일상 예시 → 원리 정리. 기회비용(포기한 것 중 최선의 가치), 희소성(한정된 자원), 수요·공급(수요 > 공급 → 가격 ↑).',
      '예시는 개념을 이해하는 도구일 뿐이에요. 주제는 예시(콘서트, 딸기)가 아니라 그 예시가 보여 주는 원리예요.',
      W('경제학은 "모든 선택에는 대가가 있다"는 한 문장에서 시작해요. 공부할지 놀지 고르는 순간에도 경제학이 작동하고 있어요.')],
    B2: ['**역사 지문**: 이전 상황(Before) → 사건(Then, In 1799) → 변화(Suddenly, Within fifty years) → 의미(Thanks to, In this way).',
      '내용 일치 문제는 연도·장소·인물을 지문과 하나씩 대조해요. 반대말(cheaper ↔ more expensive)로 살짝 바꾼 오답에 주의!',
      W('역사 지문의 결론은 대개 "그 일이 세상을 어떻게 바꿨나"예요. 사건 자체보다 그 뒤의 변화가 요지예요.')],
    B3: ['**예술·스포츠 지문**: 새로운 시도의 **배경(원인)** → 시도의 내용 → 처음 반응 → 이후 영향.',
      'be said to have p.p.(~했다고 전해진다), at first ~ but(처음에는 ~했지만) 같은 표현은 "확실하지 않음"과 "반전"을 알려 줘요.',
      W('사진이 그림을 위협하자 화가들은 사진이 못 하는 것(빛의 순간)을 찾았어요. 위기가 새로운 예술을 낳은 거예요. 이런 "원인 → 새로운 방향"이 문제의 단골이에요.')],
    B4: ['**심리 실험 지문**: 실험 설계 → 결과 → 해석(This shows that). 반박 연구(However, a later study)가 나오면 최종 결론은 뒤쪽이에요.',
      '두 집단을 비교하는 실험은 "무엇만 다르게 했는가(칭찬의 종류)"를 찾으면 결론이 보여요.',
      W('과학은 한 번의 실험으로 끝나지 않아요. 마시멜로 실험처럼 더 큰 연구가 결론을 바꾸기도 해요. 그래서 "최신 연구가 무엇을 말하는가"까지 읽어야 해요.')]
  };
  M['e1-read'] = {
    A1: ['주제: 첫 문장 · However 뒤 · 마지막 문장', '비유는 무엇과 무엇을 견주었나'],
    A2: ['원인(because) → 결과(so, as a result)', '질문 → 원리 → 적용'],
    A3: ['!통념(Many people think)은 필자 생각 아님', '주장 = must, should'],
    A4: ['빈칸 = 주제문, 재진술 찾기'],
    B1: ['정의 → 예시 → 원리', '예시는 주제가 아님'],
    B2: ['Before → Then → 변화 → 의미', '!반대말 오답 주의'],
    B3: ['배경(원인) → 시도 → 반응 → 영향'],
    B4: ['무엇만 다르게 했나 → 결론', 'However 뒤 최신 연구가 최종 결론']
  };
})();
