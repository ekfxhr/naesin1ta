/* 공통영어1 핵심 문법 1장 — 문장의 구조 (내신 대비) */
KIT.unit('ce1-sent', '문장의 구조', { A: '문장의 형식', B: '동사 바로 쓰기' }, [
  { id: 'A1', line: 'A', name: '문장의 성분', key: '주어(S)·동사(V)·목적어(O)·보어(C)가 문장의 뼈대예요. 수식어(M)는 빼도 문장이 성립해요.', tiers: [
    [['In the morning, my brother reads books. 에서 **주어**는?', ['my brother', 'In the morning', 'reads', 'books'], ['"누가 읽니?" → my brother', 'In the morning은 때를 나타내는 수식어예요.']],
     ['She looks happy. 에서 happy의 역할은?', ['보어', '목적어', '주어', '수식어'], ['happy는 주어 She의 상태를 설명해요.', '주어를 보충 설명하는 말 = **보어**']]],
    [['I met him at the station yesterday. 에서 수식어(M)만 모두 고른 것은?', ['at the station, yesterday', 'him, yesterday', 'met, at the station', 'I, him'], ['뼈대: I(S) met(V) him(O)', '장소 at the station, 때 yesterday는 빼도 문장이 성립 → 수식어']],
     ['My dream is to become a doctor. 에서 **보어**는?', ['to become a doctor', 'My dream', 'is', 'a doctor'], ['be동사 뒤에서 주어 My dream이 무엇인지 설명하는 말 전체가 보어예요.', 'to become a doctor (의사가 되는 것)']]],
    [['The students in the library were quiet. 에서 동사와 수를 맞추는 주어의 핵심어는?', ['students', 'library', 'quiet', 'were'], ['in the library는 students를 꾸미는 수식어구예요.', '핵심 주어는 students(복수) → 동사 were']],
     ['The old man gave the boy some money. 에서 목적어를 모두 고른 것은?', ['the boy, some money', 'the boy', 'some money', 'the old man, the boy'], ['gave 뒤에 "~에게"(the boy)와 "~을"(some money) 두 개의 목적어가 와요.', '간접목적어 + 직접목적어']]],
    [['밑줄 친 말의 문장 성분이 나머지 셋과 **다른** 것은?', ['a new bag (I bought a new bag.)', 'a teacher (He became a teacher.)', 'tired (She seems tired.)', 'good (The soup smells good.)'], ['a teacher, tired, good은 주어를 설명하는 **보어**예요.', 'a new bag은 bought의 대상인 **목적어**예요.']],
     ['Running every day keeps you healthy. 에서 **주어**는?', ['Running every day', 'Running', 'you', 'healthy'], ['동명사구 "매일 달리는 것" 전체가 주어예요.', '동명사 주어는 단수 취급 → keeps']]]] },

  { id: 'A2', line: 'A', name: '1형식·2형식', pre: ['A1'], key: '1형식 S+V(+수식어), 2형식 S+V+C. 감각동사(look, sound, smell, taste, feel) 뒤에는 형용사 보어가 와요.', tiers: [
    [['The baby cried loudly. 는 몇 형식 문장인가?', ['1형식', '2형식', '3형식', '4형식'], ['The baby(S) cried(V) + loudly(수식어)', '목적어·보어가 없으니 1형식']],
     ['This cake tastes ______.', ['sweet', 'sweetly', 'sweeting', 'to sweet'], ['감각동사 taste 뒤에는 **형용사** 보어', '"달콤하게"로 해석돼도 부사(sweetly)는 쓸 수 없어요.']]],
    [['어법상 **틀린** 것은?', ['She looks sadly.', 'He feels tired.', 'The music sounds great.', 'The milk went bad.'], ['look은 감각동사 → 형용사 보어가 와야 해요.', 'She looks sad. 가 맞아요.']],
     ['2형식 문장은?', ['He became a famous singer.', 'He sang a song.', 'He sang loudly.', 'He gave me a song.'], ['became 뒤 a famous singer는 주어 He를 설명하는 보어 → 2형식', 'sang a song은 3형식, sang loudly는 1형식, gave me a song은 4형식']]],
    [['The leaves turn ______ in autumn.', ['red', 'redly', 'to red', 'reddening'], ['turn(~하게 되다)은 2형식 동사 → 형용사 보어', 'The leaves turn red. (잎이 빨개진다)']],
     ['Your idea sounds ______.', ['interesting', 'interestingly', 'interest', 'to interesting'], ['sound(~하게 들리다)는 감각동사 → 형용사 보어']]],
    [['어법상 옳은 것만 고른 것은? ㄱ. The flower smells sweet. ㄴ. You look nicely today. ㄷ. The story sounds strange.', ['ㄱ, ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], ['ㄴ: look 뒤에는 형용사 → You look nice today. 로 고쳐야 해요.', 'ㄱ, ㄷ 옳음']],
     ['There are many books on the desk. 의 **주어**는?', ['many books', 'There', 'the desk', 'are'], ['There is/are 구문에서 there는 형식상 말이고, 진짜 주어는 동사 뒤에 와요.', '주어 many books(복수) → are']]]] },

  { id: 'A3', line: 'A', name: '3형식·4형식', pre: ['A1'], key: '3형식 S+V+O, 4형식 S+V+IO(~에게)+DO(~을). 4형식을 3형식으로 바꿀 때 to(give, send, show), for(make, buy, cook), of(ask)를 써요.', tiers: [
    [['He gave me a book. 에서 직접목적어(~을)는?', ['a book', 'me', 'He', 'gave'], ['me: ~에게 (간접목적어)', 'a book: ~을 (직접목적어)']],
     ['4형식 문장은?', ['She sent me a letter.', 'She sent a letter.', 'She sent it to me.', 'She is a writer.'], ['동사 뒤에 "~에게(me) + ~을(a letter)"가 연달아 오면 4형식']]],
    [['She bought me a cake. 를 3형식으로 바르게 바꾼 것은?', ['She bought a cake for me.', 'She bought a cake to me.', 'She bought me for a cake.', 'She bought a cake of me.'], ['buy는 3형식으로 바꿀 때 **for**를 써요. (make, buy, cook, get도 for)']],
     ['He showed us his photos. → He showed his photos ______ us.', ['to', 'for', 'of', 'with'], ['show, give, send, tell, teach는 **to**']]],
    [['Can I ask you a question? → Can I ask a question ______ you?', ['of', 'to', 'for', 'with'], ['ask는 3형식으로 바꿀 때 **of**를 써요.']],
     ['어법상 **틀린** 것은?', ['She explained me the rule.', 'She explained the rule to me.', 'He gave the book to me.', 'He made a kite for me.'], ['explain은 4형식으로 쓸 수 없어요.', 'explain + 설명할 것 + to + 사람 → She explained the rule to me.']]],
    [['4형식을 3형식으로 바꿀 때 쓰는 전치사가 나머지 셋과 **다른** 동사는?', ['make', 'give', 'send', 'show'], ['give, send, show → to', 'make → **for**']],
     ['I\'ll cook you dinner. 를 3형식으로 바르게 바꾼 것은?', ['I\'ll cook dinner for you.', 'I\'ll cook dinner to you.', 'I\'ll cook you for dinner.', 'I\'ll cook dinner of you.'], ['cook은 for를 써요. (make, buy, cook과 같은 무리)']]]] },

  { id: 'A4', line: 'A', name: '5형식', pre: ['A2', 'A3'], key: 'S+V+O+목적격보어. make·keep·find + 형용사/명사, want·ask·tell·allow·advise + to부정사, 사역동사(make·have·let)와 지각동사(see·hear) + 동사원형.', tiers: [
    [['The news made her happy. 에서 목적격보어는?', ['happy', 'her', 'The news', 'made'], ['her(목적어)가 happy한 상태가 됨 → 목적어를 설명하는 말 = 목적격보어']],
     ['5형식 문장은?', ['We call him Captain.', 'We called him.', 'He called me yesterday.', 'He is a captain.'], ['him(목적어) = Captain(목적격보어)', '"그를 캡틴이라고 부른다" → 5형식']]],
    [['My mom wants me ______ my room.', ['to clean', 'clean', 'cleans', 'to cleaning'], ['want + 목적어 + **to부정사**']],
     ['She let me ______ her bike.', ['use', 'to use', 'using', 'used'], ['let은 사역동사 → 목적어 + **동사원형**']]],
    [['I heard someone ______ my name.', ['call', 'to call', 'calls', 'to calling'], ['hear는 지각동사 → 목적어 + 동사원형(또는 -ing)', 'to부정사는 쓸 수 없어요.']],
     ['어법상 **틀린** 것은?', ['The teacher told us be quiet.', 'Keep the door open.', 'They elected him captain.', 'I saw him cross the street.'], ['tell + 목적어 + **to부정사**', 'The teacher told us to be quiet. 가 맞아요.']]],
    [['어법상 옳은 것만 고른 것은? ㄱ. He had me carry the box. ㄴ. She asked me help her. ㄷ. I found the movie boring.', ['ㄱ, ㄷ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], ['ㄱ: have(사역) + 동사원형 → 옳음', 'ㄴ: ask + 목적어 + to부정사 → She asked me to help her. → 틀림', 'ㄷ: find + 목적어 + 형용사 → 옳음']],
     ['The doctor advised him ______ smoking.', ['to stop', 'stop', 'stopping', 'stopped'], ['advise + 목적어 + **to부정사**']]]] },

  { id: 'B1', line: 'B', name: '주어와 동사의 수 일치', pre: ['A1'], key: '동사는 주어의 핵심어에 맞춰요. 꾸며 주는 말(전치사구·관계사절)은 건너뛰기. 동명사·to부정사 주어, each·every, one of ~, the number of ~는 단수.', tiers: [
    [['The box of apples ______ heavy.', ['is', 'are', 'be', 'being'], ['of apples는 꾸며 주는 말', '핵심 주어 The box(단수) → is']],
     ['Reading books ______ fun.', ['is', 'are', 'were', 'be'], ['동명사 주어(~하는 것)는 **단수** 취급 → is']]],
    [['Each student ______ a locker.', ['has', 'have', 'are having', 'having'], ['each + 단수 명사 → 단수 동사 has']],
     ['A number of people ______ waiting outside.', ['are', 'is', 'was', 'has'], ['a number of ~ = "많은 ~" → 복수 동사']]],
    [['The number of cars ______ increasing.', ['is', 'are', 'were', 'have'], ['the number of ~ = "~의 수" → 수 하나 → 단수 동사', 'a number of(많은)와 구별하세요.']],
     ['The girls who live next door ______ very kind.', ['are', 'is', 'was', 'has'], ['who live next door는 girls를 꾸며 주는 말', '핵심 주어 The girls(복수) → are']]],
    [['어법상 **틀린** 것은?', ['The books on the shelf is old.', 'Every child loves toys.', 'To learn languages is useful.', 'Many students like music.'], ['on the shelf는 꾸미는 말, 핵심 주어 The books(복수)', '→ The books on the shelf **are** old.']],
     ['One of my friends ______ in Canada.', ['lives', 'live', 'are living', 'have lived'], ['one of + 복수 명사 → 주어는 one(하나) → 단수 동사 lives']]]] },

  { id: 'B2', line: 'B', name: '시제: 과거와 현재완료', pre: ['B1'], key: '현재완료(have + p.p.)는 과거부터 지금까지 이어진 일. yesterday, ago, last ~, when 처럼 분명한 과거 시점과는 함께 쓰지 않아요.', tiers: [
    [['I ______ here since 2020.', ['have lived', 'lived', 'live', 'will live'], ['since(~ 이후로 지금까지) → 현재완료 have lived']],
     ['He ______ to Busan yesterday.', ['went', 'has gone', 'goes', 'has been'], ['yesterday는 분명한 과거 시점 → 과거 시제 went']]],
    [['어법상 **틀린** 것은?', ['I have seen the movie last week.', 'I saw the movie last week.', 'I have seen the movie twice.', 'I have never seen the movie.'], ['last week는 분명한 과거 시점 → 현재완료와 함께 못 써요.', '→ I saw the movie last week.']],
     ['She has gone to Paris. 의 뜻으로 알맞은 것은?', ['파리에 가서 지금 여기 없다', '파리에 가 본 적이 있다', '파리에 갈 것이다', '파리에서 돌아왔다'], ['has gone to: 가 버려서 지금 없음 (결과)', 'has been to: 가 본 적 있음 (경험)']]],
    [['How long ______ you known her?', ['have', 'did', 'do', 'are'], ['How long ~? 으로 지금까지의 기간을 물을 때 → 현재완료 have you known']],
     ['When ______ you finish the work?', ['did', 'have', 'has', 'are'], ['When은 분명한 과거 시점을 묻는 말 → 현재완료 불가, 과거 시제 did']]],
    [['어법상 옳은 것만 고른 것은? ㄱ. I have finished my homework just now. ㄴ. He has lived here for ten years. ㄷ. When have you met him?', ['ㄴ', 'ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄱ, ㄴ, ㄷ'], ['ㄱ: just now(방금 전)는 과거 시점 → I finished ~ just now.', 'ㄷ: When과 현재완료는 함께 못 씀 → When did you meet him?', 'ㄴ만 옳아요.']],
     ['It ______ raining since this morning.', ['has been', 'was', 'is', 'had'], ['since this morning(오늘 아침부터 지금까지) → 현재완료 진행 has been raining']]]] },

  { id: 'F', line: 'F', name: '종합 실전 문제', pre: ['A4', 'B2'], key: '문장 형식, 목적격보어, 수 일치, 시제를 섞어서 풀어요.', tiers: [
    [['My parents made me ______ my homework first.', ['do', 'to do', 'doing', 'done'], ['make(사역) + 목적어 + 동사원형']],
     ['The students in my class ______ very friendly.', ['are', 'is', 'was', 'has'], ['in my class는 꾸미는 말, 주어 students(복수) → are']]],
    [['어법상 옳은 것은?', ['He sent a gift to me.', 'He looks happily.', 'She explained me the plan.', 'I have met him yesterday.'], ['looks happily → happy', 'explained me the plan → explained the plan to me', 'have met ~ yesterday → met']],
     ['Each of the boys ______ his own room.', ['has', 'have', 'are', 'were'], ['each of + 복수 명사 → 주어는 each → 단수 동사 has']]],
    [['I have known him ______ ten years.', ['for', 'since', 'ago', 'during'], ['기간(ten years) 앞 → for', '시작 시점 앞 → since']],
     ['The music sounds ______, so I want to listen to it again.', ['beautiful', 'beautifully', 'beauty', 'to beautiful'], ['sound는 감각동사 → 형용사 보어 beautiful']]],
    [['문장의 형식이 **3형식**인 것은?', ['She made a doll.', 'She made me a doll.', 'She made me happy.', 'She became a doctor.'], ['made a doll: 목적어 하나 → 3형식', 'made me a doll: 4형식, made me happy: 5형식, became a doctor: 2형식']],
     ['Seeing the stars at night ______ me happy.', ['makes', 'make', 'making', 'to make'], ['동명사 주어 → 단수 동사 makes', 'make + me + happy → 5형식']]]] }
]);
