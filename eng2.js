/* 공통영어1 핵심 문법 2장 — 준동사 (내신 대비) */
KIT.unit('ce1-verbal', '준동사', { A: '부정사와 동명사', B: '분사' }, [
  { id: 'A1', line: 'A', name: 'to부정사의 명사적 용법', key: 'to + 동사원형이 "~하는 것"으로 주어·목적어·보어 자리에 와요. 주어가 길면 가주어 it을 앞에 두고 진주어 to부정사를 뒤로 보내요.', tiers: [
    [['To learn English is fun. 에서 To learn English의 역할은?', ['주어', '목적어', '보어', '수식어'], ['"영어를 배우는 것은" → 문장의 주어', 'to부정사가 명사처럼 쓰였어요.']],
     ['My plan is ______ abroad next year.', ['to study', 'study', 'studied', 'to studying'], ['be동사 뒤 보어 자리 → "공부하는 것" → to study']]],
    [['______ is important to exercise every day.', ['It', 'That', 'This', 'There'], ['진주어 to exercise every day가 길어서 뒤로 보냈어요.', '빈 주어 자리에는 **가주어 It**']],
     ['I want ______ a doctor in the future.', ['to become', 'becoming', 'become', 'became'], ['want는 to부정사를 목적어로 써요.']]],
    [['It is hard ______ me to solve this problem.', ['for', 'of', 'to', 'with'], ['to부정사의 의미상 주어는 보통 **for + 목적격**', '(kind, nice, foolish 같은 성격 형용사 뒤에서는 of)']],
     ['It was very kind ______ you to help me.', ['of', 'for', 'to', 'by'], ['사람의 성격을 나타내는 형용사(kind) 뒤 → **of + 목적격**']]],
    [['어법상 옳은 것만 고른 것은? ㄱ. It is easy for him to swim. ㄴ. I decided to not go there. ㄷ. To read books are fun.', ['ㄱ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄷ'], ['ㄴ: to부정사의 부정은 **not to** → I decided not to go there.', 'ㄷ: to부정사 주어는 단수 → is', 'ㄱ만 옳아요.']],
     ['I don\'t know what ______ next.', ['to do', 'doing', 'do', 'to doing'], ['의문사 + to부정사 = "무엇을 ~할지"', 'what to do = what I should do']]]] },

  { id: 'A2', line: 'A', name: 'to부정사의 형용사·부사적 용법', pre: ['A1'], key: '명사 뒤에서 "~할"(형용사적), 문장에서 "~하기 위해, ~해서, ~하기에"(부사적)로 쓰여요.', tiers: [
    [['I have a lot of homework to do. 에서 to do의 쓰임은?', ['명사를 꾸미는 형용사적 용법', '목적을 나타내는 부사적 용법', '주어 역할의 명사적 용법', '감정의 원인'], ['homework를 뒤에서 꾸며 "해야 할 숙제"', '→ 형용사적 용법']],
     ['She went to the library ______ books.', ['to borrow', 'borrowing', 'borrow', 'borrowed'], ['"책을 빌리기 위해" → 목적의 부사적 용법 to borrow']]],
    [['I was happy to hear the news. 에서 to hear의 의미는?', ['소식을 들어서 (감정의 원인)', '소식을 듣기 위해 (목적)', '들을 소식 (형용사적)', '소식을 듣는 것 (명사적)'], ['감정 형용사(happy) 뒤 to부정사 → "~해서"']],
     ['I need a chair to sit ______.', ['on', 'it', 'to', 'for'], ['"앉을 의자" → sit on a chair', '전치사가 필요한 동사는 to부정사 뒤에 전치사를 남겨 둬요.']]],
    [['He studied hard so that he could pass the exam. 과 뜻이 같도록 빈칸에 알맞은 것은? He studied hard ______ pass the exam.', ['in order to', 'so that to', 'because to', 'for to'], ['목적 "~하기 위해서" = to = in order to = so as to', 'so that ~ can … 구문과 바꿔 쓸 수 있어요.']],
     ['This water is not safe ______.', ['to drink', 'drinking it', 'to drink it', 'drink'], ['"마시기에 안전한" → 형용사를 꾸미는 부사적 용법', '주어 This water가 drink의 목적어라 it을 또 쓰지 않아요.']]],
    [['밑줄 친 to부정사의 쓰임이 나머지와 **다른** 것은?', ['I want to be a pilot.', 'He came here to see you.', 'She saved money to buy a bike.', 'We got up early to catch the bus.'], ['나머지는 모두 "~하기 위해"(목적, 부사적 용법)', 'want to be는 want의 목적어 → 명사적 용법']],
     ['He grew up ______ a famous scientist.', ['to be', 'being', 'be', 'to being'], ['grew up to be ~: "자라서 ~가 되었다" (결과의 부사적 용법)']]]] },

  { id: 'A3', line: 'A', name: '동명사와 to부정사', pre: ['A2'], key: '동명사(-ing)도 "~하는 것"이에요. enjoy, finish, mind, avoid, give up은 동명사만, want, hope, decide, plan은 to부정사만 목적어로 써요. remember, forget, stop은 뜻이 달라져요.', tiers: [
    [['I enjoy ______ soccer with my friends.', ['playing', 'to play', 'play', 'played'], ['enjoy는 **동명사**만 목적어로 써요.']],
     ['Thank you for ______ me.', ['helping', 'to help', 'help', 'helped'], ['전치사(for) 뒤에는 동사를 쓸 때 **동명사**']]],
    [['She finished ______ her report.', ['writing', 'to write', 'write', 'wrote'], ['finish + 동명사']],
     ['We decided ______ a trip to Jeju.', ['to take', 'taking', 'take', 'took'], ['decide + to부정사']]],
    [['I remember ______ him last year. (작년에 그를 만났던 것을 기억한다)', ['meeting', 'to meet', 'meet', 'met'], ['remember + -ing: (과거에) ~했던 것을 기억하다', 'remember + to부정사: (앞으로) ~할 것을 기억하다']],
     ['He stopped ______ because it was bad for his health. (담배를 끊었다)', ['smoking', 'to smoke', 'smoke', 'smoked'], ['stop + -ing: ~하던 것을 멈추다', 'stop + to부정사: ~하기 위해 멈추다']]],
    [['어법상 **틀린** 것은?', ['I hope seeing you again.', 'Would you mind opening the window?', 'Don\'t forget to lock the door.', 'She gave up eating fast food.'], ['hope는 to부정사만 목적어로 써요.', '→ I hope to see you again.']],
     ['Don\'t forget ______ the letter tomorrow. (내일 편지 부칠 것을 잊지 마)', ['to send', 'sending', 'send', 'sent'], ['앞으로 할 일 → forget + to부정사']]]] },

  { id: 'B1', line: 'B', name: '현재분사와 과거분사', pre: ['A1'], key: '현재분사(-ing)는 능동·진행 "~하는", 과거분사(p.p.)는 수동·완료 "~된". 감정 동사는 감정을 일으키면 -ing, 감정을 느끼면 p.p.', tiers: [
    [['Look at the ______ baby. (자고 있는 아기)', ['sleeping', 'slept', 'sleep', 'to sleep'], ['아기가 **자고 있는** → 능동·진행 → 현재분사 sleeping']],
     ['I found a ______ window. (깨진 창문)', ['broken', 'breaking', 'break', 'broke'], ['창문이 **깨진** → 수동 → 과거분사 broken']]],
    [['The movie was very ______. (영화가 지루했다)', ['boring', 'bored', 'bore', 'to bore'], ['영화가 지루함을 **일으킴** → boring']],
     ['I was ______ at the news. (나는 놀랐다)', ['surprised', 'surprising', 'surprise', 'to surprise'], ['내가 놀람을 **느낌** → surprised']]],
    [['The boy ______ a book under the tree is my brother.', ['reading', 'read', 'reads', 'to reading'], ['"나무 아래에서 책을 읽고 있는 소년" → 소년이 읽는 것(능동)', '분사가 다른 말과 함께 길어지면 명사 뒤에서 꾸며요.']],
     ['This is a car ______ in Korea.', ['made', 'making', 'make', 'makes'], ['"한국에서 만들어진 차" → 수동 → made']]],
    [['어법상 옳은 것만 고른 것은? ㄱ. I am interesting in music. ㄴ. The game was exciting. ㄷ. Leaves fallen on the ground were yellow.', ['ㄴ, ㄷ', 'ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄱ, ㄴ, ㄷ'], ['ㄱ: 내가 흥미를 느낌 → interested → 틀림', 'ㄴ: 경기가 흥미를 일으킴 → exciting → 옳음', 'ㄷ: 떨어진(완료) 잎 → fallen → 옳음']],
     ['I had my hair ______ yesterday. (머리를 잘랐다 — 미용사가 잘라 줌)', ['cut', 'cutting', 'to cut', 'cuts'], ['have + 목적어 + p.p.: 목적어가 ~되게 하다', '머리카락이 잘리는 것(수동) → 과거분사 cut']]]] },

  { id: 'B2', line: 'B', name: '분사구문', pre: ['B1'], key: '접속사와 주어(주절과 같을 때)를 빼고 동사를 -ing로 바꾸면 분사구문. 수동이면 (Being) p.p., 부정은 Not + 분사.', tiers: [
    [['When I opened the door, I saw a cat. 을 분사구문으로 바꾸면?', ['Opening the door, I saw a cat.', 'Opened the door, I saw a cat.', 'To open the door, I saw a cat.', 'Open the door, I saw a cat.'], ['접속사 When과 같은 주어 I를 빼요.', 'opened → opening (능동)']],
     ['______ tired, she went to bed early. (피곤해서)', ['Feeling', 'Felt', 'To feel', 'Feel'], ['Because she felt tired → 접속사·주어 빼고 Feeling']]],
    [['Not ______ what to say, I kept silent.', ['knowing', 'known', 'to know', 'know'], ['분사구문의 부정: **Not + 분사**', 'Because I didn\'t know … → Not knowing …']],
     ['______ from the mountain, the village looks beautiful. (산에서 보면)', ['Seen', 'Seeing', 'See', 'To see'], ['마을이 **보여지는** 것 → 수동 → (Being) Seen']]],
    [['Walking along the street, I met my teacher. 에서 분사구문의 의미로 알맞은 것은?', ['길을 걷다가 (때)', '길을 걷기 위해 (목적)', '길을 걸었지만 (양보)', '길을 걷는다면 (조건)'], ['문맥상 "~하다가, ~할 때"', '= While I was walking along the street']],
     ['______ in English, the book is hard for me. (영어로 쓰여 있어서)', ['Written', 'Writing', 'Write', 'To write'], ['책이 **쓰여진** 것 → 수동 → Written']]],
    [['어법상 **틀린** 것은?', ['Finished my homework, I went out.', 'Having no money, he couldn\'t buy it.', 'Born in Busan, she speaks the dialect.', 'Not feeling well, I stayed home.'], ['내가 숙제를 **끝낸** 것(능동) → Finishing my homework', '(먼저 끝냈음을 강조하면 Having finished)']],
     ['Because it was rainy, we stayed home. 을 분사구문으로 바르게 바꾼 것은?', ['It being rainy, we stayed home.', 'Being rainy, we stayed home.', 'Raining, we stayed home.', 'It rained, we stayed home.'], ['주절의 주어(we)와 부사절의 주어(it)가 달라요.', '주어가 다르면 주어를 남겨요 → It being rainy (독립분사구문)']]]] },

  { id: 'F', line: 'F', name: '종합 실전 문제', pre: ['A3', 'B2'], key: 'to부정사, 동명사, 분사를 구별해서 써요.', tiers: [
    [['It is important ______ enough sleep.', ['to get', 'getting', 'get', 'got'], ['가주어 It, 진주어 to부정사']],
     ['I\'m looking forward to ______ you.', ['seeing', 'see', 'seen', 'have seen'], ['look forward to의 to는 **전치사** → 뒤에 동명사', '자주 나오는 함정이에요!']]],
    [['The news was ______, so everyone was ______.', ['shocking – shocked', 'shocked – shocking', 'shocking – shocking', 'shocked – shocked'], ['소식이 충격을 일으킴 → shocking', '사람들이 충격을 느낌 → shocked']],
     ['She avoided ______ his question.', ['answering', 'to answer', 'answer', 'answered'], ['avoid + 동명사']]],
    [['어법상 옳은 것은?', ['I have nothing to eat.', 'He wants going home.', 'I was boring in class.', 'Seeing from the sky, the island looks small.'], ['wants going → wants to go', 'was boring → was bored (내가 지루함을 느낌)', 'Seeing → Seen (섬이 보여지는 것)']],
     ['The girl ______ next to me is my cousin.', ['sitting', 'sat', 'sits', 'to sitting'], ['소녀가 앉아 있는(능동·진행) → 현재분사 sitting']]],
    [['밑줄 친 부분의 쓰임이 나머지와 **다른** 것은?', ['Swimming is good exercise.', 'He is swimming in the pool.', 'I like swimming.', 'Her hobby is swimming.'], ['나머지는 "수영하는 것"(동명사)', 'is swimming은 "수영하고 있다"(현재분사, 진행형)']],
     ['______ the bus, I ran to the stop. (버스를 놓치지 않으려고)', ['Not to miss', 'Not missing', 'To not missing', 'Missed'], ['"~하지 않기 위해" → 목적의 to부정사의 부정: Not to + 동사원형']]]] }
]);
