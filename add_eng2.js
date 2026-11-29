/* 고2 영어Ⅰ 문법의 원리 · 독해와 작문 영작 문항 더하기 (단계마다 난이도별 2문제씩) */
(function (root) {
  const KIT = root.KIT; if (!KIT) return;
  const B = '빈칸에 알맞은 것은? ', U = '밑줄 친 부분 중 어법상 틀린 것은? ', C5 = a => [a].concat(['①', '②', '③', '④', '⑤'].filter(x => x !== a));
  KIT.more('e1-gram', {
    A1: [
      [[B + 'The Berlin Wall ______ in 1989.', ['fell', 'has fallen', 'falls', 'has been falling'], ['in 1989 = 끝난 과거 시점 → **과거 시제**', '베를린 장벽은 1989년 11월에 무너졌어요.']],
       [B + 'I ______ this book three times.', ['have read', 'read yesterday', 'am reading', 'had read'], ['three times = 지금까지의 **경험** → 현재완료']]],
      [['어법상 틀린 문장은?', ['When have you arrived in Seoul?', 'When did you arrive in Seoul?', 'I have lived here since 2015.', 'She has been to Paris twice.'], ['when(언제)은 **과거 시점**을 묻는 말 → 현재완료와 함께 못 써요.']],
       [B + 'Korea ______ the World Cup with Japan in 2002.', ['hosted', 'has hosted', 'hosts', 'has been hosting'], ['in 2002 → **과거**']]],
      [['현재완료가 "계속"의 뜻으로 쓰인 것은?', ['They have lived in Busan since 2010.', 'I have just eaten lunch.', 'Have you ever seen a whale?', 'He has lost his key.'], ['since 2010 → 그때부터 **지금까지 계속**', '[[2]] 완료 [[3]] 경험 [[4]] 결과']],
       [B + 'When I got to the station, the train ______.', ['had already left', 'has already left', 'already leaves', 'is leaving'], ['내가 도착한 것(과거)보다 **더 먼저** 떠남 → 과거완료 had p.p.']]],
      [[U + 'Humans ①have used tools for millions of years. The first stone tools ②were made about 3.3 million years ago. Since then, technology ③has changed our lives, and it ④is changing even faster today than it ⑤has been in 2000.', C5('⑤'), ['in 2000 = 과거 시점 → ⑤ **was**', '현재완료는 명확한 과거 시점과 함께 못 써요.']],
       ['어법상 옳은 것은?', ['I have known her since we were children.', 'I know her since we were children.', 'I have known her when we were children.', 'I knew her since we were children.'], ['since + 과거 시점 → 주절은 **현재완료**(계속)']]]
    ],
    A2: [
      [[B + 'The Eiffel Tower ______ in 1889.', ['was built', 'built', 'is built', 'has built'], ['탑은 "지어진" 것 + 1889년 → **과거 수동태**']],
       [B + 'These cars ______ in Korea.', ['are made', 'make', 'are making', 'made by'], ['자동차는 "만들어지는" 것 → **are made**']]],
      [['어법상 틀린 문장은?', ['The letter was wrote by my grandfather.', 'The letter was written by my grandfather.', 'The windows are cleaned every week.', 'The song has been sung by millions.'], ['수동태는 be + **과거분사** → written']],
       [B + 'A new bridge ______ across the river now.', ['is being built', 'is building', 'has built', 'builds'], ['now + 수동 → 진행형 수동태 **is being p.p.**']]],
      [['다음 문장을 수동태로 바르게 바꾼 것은? They will open the new library next month.', ['The new library will be opened next month.', 'The new library will open by them next month.', 'The new library is opened next month.', 'The new library will be open by next month.'], ['조동사 + **be p.p.**']],
       [B + 'The singer is known ______ her powerful voice.', ['for', 'to', 'by', 'as'], ['be known **for** = ~로 유명하다(이유), be known to = ~에게 알려지다']]],
      [[U + 'The Hunminjeongeum ①was published in 1446. It ②is called one of the most scientific writing systems. Every year on October 9, Hangeul Day ③celebrates. The book ④was registered as a UNESCO Memory of the World in 1997, and it ⑤is kept at the Gansong Art Museum.', C5('③'), ['한글날은 "기념되는" 것 → ③ **is celebrated**']],
       [B + 'The thief ______ running out of the store.', ['was seen', 'saw', 'was seeing', 'has seen'], ['도둑이 "목격된" 것 → **was seen** + -ing']]]
    ],
    A3: [
      [[B + 'Her eyes are red. She ______ have cried.', ['must', 'should', 'can\'t', 'need'], ['눈이 빨갛다 → 울었던 게 **틀림없다** → must have p.p.']],
       [B + 'You ______ run in the hallway. Someone could get hurt.', ['must not', 'don\'t have to', 'need not', 'had better'], ['금지 = **must not**', 'don\'t have to는 "~할 필요 없다"예요.']]],
      [['다음 문장의 의미로 알맞은 것은? I should have left earlier.', ['더 일찍 떠났어야 했는데 (그러지 못했다)', '더 일찍 떠났음에 틀림없다', '더 일찍 떠났을지도 모른다', '더 일찍 떠날 필요가 없었다'], ['should have p.p. = 과거에 하지 않은 일에 대한 **후회**']],
       [B + 'She ______ the answer. She was absent that day.', ['can\'t have known', 'must have known', 'should have known', 'may know'], ['결석했으니 알았을 **리가 없다** → can\'t have p.p.']]],
      [['다음 문장의 뜻으로 알맞은 것은? You don\'t have to bring your lunch.', ['점심을 가져올 필요가 없다.', '점심을 가져오면 안 된다.', '점심을 꼭 가져와야 한다.', '점심을 가져왔음에 틀림없다.'], ['don\'t have to = **~할 필요 없다**']],
       ['어법상 틀린 것은?', ['He might have miss the bus.', 'He might have missed the bus.', 'You should have told me.', 'She can\'t have said that.'], ['조동사 + have + **과거분사** → missed']]],
      [['다음 상황에 가장 알맞은 말은? (친구가 지갑을 찾지 못하고 있다. 마지막으로 본 것은 버스 안이었다.)', ['You might have left it on the bus.', 'You should leave it on the bus.', 'You must leave it on the bus.', 'You can\'t have had a wallet.'], ['과거 일에 대한 **추측** → might have p.p.(~했을지도 모른다)']],
       ['어법·의미상 어색한 것은? The ancient Romans ①must have been skilled engineers. Their roads ②can still be seen today. Some aqueducts ③may have carried water for over 500 years. They ④should have used a special concrete that became stronger in seawater. Today scientists ⑤have studied this concrete closely.', C5('④'), ['④ should have used = "썼어야 했는데(안 썼다)" → 문맥상 "썼음에 틀림없다" **must have used**가 알맞아요.']]]
    ],
    A4: [
      [[B + 'If I ______ rich, I would travel around the world.', ['were', 'am', 'will be', 'had been'], ['현재 사실과 반대 → 가정법 과거 **were**']],
       [B + 'If it rains tomorrow, we ______ the picnic.', ['will cancel', 'would have canceled', 'canceled', 'had canceled'], ['일어날 수 있는 일 → **조건문**(현재 + will)']]],
      [[B + 'If I had left home earlier, I ______ the bus.', ['would have caught', 'would catch', 'will catch', 'caught'], ['과거 사실 반대 → would **have p.p.**']],
       [B + 'I wish I ______ taller.', ['were', 'am', 'will be', 'have been'], ['지금 이룰 수 없는 소망 → I wish + **과거**']]],
      [['다음 문장과 의미가 같은 것은? I\'m sorry I can\'t go with you.', ['I wish I could go with you.', 'I wish I can go with you.', 'I wish I had gone with you.', 'I wish I won\'t go with you.'], ['현재의 아쉬움 → I wish + **could**']],
       [B + 'If she had taken the medicine yesterday, she ______ better now.', ['would feel', 'would have felt', 'will feel', 'felt'], ['과거(yesterday) 조건 → **현재(now)** 결과: 혼합 가정법 would + 동사원형']]],
      [[B + 'Without the Internet, our lives ______ very different.', ['would be', 'will be', 'are', 'had been'], ['Without = If it were not for → 가정법 과거 **would be**']],
       [U + 'If the dinosaurs ①had not disappeared, humans ②might not have evolved. If an asteroid ③did not hit the Earth 66 million years ago, mammals ④would not have had the chance ⑤to spread.', C5('③'), ['66 million years ago = 과거 사실 반대 → ③ **had not hit**']]]
    ],
    B1: [
      [[B + 'We hope ______ the final match.', ['to win', 'winning', 'win', 'won'], ['hope + **to부정사**(앞으로 할 일)']],
       [B + 'He gave up ______ meat for his health.', ['eating', 'to eat', 'eat', 'ate'], ['give up + **동명사**']]],
      [[B + 'Please stop ______ noise. The baby is sleeping.', ['making', 'to make', 'make', 'made'], ['stop -ing = **하던 것을 멈추다**']],
       ['다음 문장의 뜻으로 알맞은 것은? He stopped to talk to his friend.', ['그는 친구와 이야기하려고 (하던 일을) 멈췄다.', '그는 친구와 이야기하는 것을 멈췄다.', '그는 친구에게 말을 걸지 않았다.', '그는 친구와 이야기한 것을 기억했다.'], ['stop + **to부정사** = ~하기 위해 멈추다(목적)']]],
      [['어법상 틀린 것은?', ['She is used to wake up early.', 'I\'m looking forward to seeing you.', 'He is good at playing chess.', 'They decided to leave early.'], ['be used to(익숙하다)의 to는 **전치사** → waking']],
       [B + 'It\'s not easy ______ a new language.', ['to learn', 'learn', 'learned', 'learns'], ['가주어 It ~ 진주어 **to부정사**']]],
      [[B + 'I\'m not sure ______ next.', ['what to do', 'what doing', 'to do what', 'what do'], ['의문사 + to부정사 = **what to do**(무엇을 해야 할지)']],
       [U + 'Scientists ①hope to find life on Mars. They are interested in ②finding signs of water. Robots ③are designed to collect rocks, and scientists expect ④analyzing them carefully. They look forward to ⑤discovering something new.', C5('④'), ['expect + **to부정사** → ④ to analyze']]]
    ],
    B2: [
      [[B + 'The news was ______. Everyone was surprised.', ['shocking', 'shocked', 'shock', 'to shock'], ['소식이 놀라게 **하는** 것 → 현재분사 shocking']],
       [B + 'I saw a ______ glass on the floor.', ['broken', 'breaking', 'break', 'broke'], ['유리잔은 "깨진" 것 → 과거분사 **broken**']]],
      [[B + 'She was ______ by the loud noise.', ['frightened', 'frightening', 'frighten', 'to frighten'], ['사람이 놀라게 **된** 것 → frightened']],
       [B + 'The man ______ by the window is my uncle.', ['standing', 'stood', 'stands', 'to stand'], ['남자가 "서 있는" 능동·진행 → **standing**']]],
      [['다음 문장을 분사구문으로 바르게 바꾼 것은? Because he was tired, he went to bed early.', ['Being tired, he went to bed early.', 'Tiring, he went to bed early.', 'Being tiring, he went to bed early.', 'He being tired, went to bed early.'], ['접속사·주어 생략 → was → **Being**']],
       [B + '______ in 1883, the Brooklyn Bridge is still used today.', ['Built', 'Building', 'Having building', 'Build'], ['다리는 "지어진" 것 → **Built**']]],
      [[B + 'She sat on the sofa with her legs ______.', ['crossed', 'crossing', 'cross', 'to cross'], ['with + 명사 + 분사: 다리가 "꼬아진" 상태 → **crossed**']],
       [U + '①Surrounded by water, Jeju has a mild climate. ②Visiting the island, many tourists enjoy its beaches. The ③amazed views of Hallasan attract hikers, and ④walking along the Olle trails, people can feel ⑤relaxed.', C5('③'), ['경치가 놀라게 **하는** 것 → ③ amazing']]]
    ],
    B3: [
      [[B + 'This is the book ______ I bought yesterday.', ['which', 'who', 'what', 'where'], ['사물 선행사 + 목적격 → **which**(that)']],
       [B + 'The girl ______ hat is red is my sister.', ['whose', 'who', 'which', 'that'], ['소녀**의** 모자 → 소유격 whose']]],
      [[B + '______ he said was true.', ['What', 'That', 'Which', 'Who'], ['선행사 없이 "그가 말한 **것**" → What']],
       ['어법상 틀린 문장은?', ['This is the reason which I was late.', 'This is the reason why I was late.', 'The town where I grew up is small.', 'The man who called me is my teacher.'], ['이유 → **why**(관계부사)']]],
      [[B + 'I remember the year ______ the Olympics were held in Seoul.', ['when', 'where', 'which', 'what'], ['시간 선행사 + 완전한 문장 → **when**', '서울 올림픽은 1988년에 열렸어요.']],
       [B + 'He lent me some books, ______ were very helpful.', ['which', 'that', 'what', 'who'], ['콤마 뒤 계속적 용법에는 **that을 못 써요** → which']]],
      [['어법상 옳은 것은?', ['This is the house in which I was born.', 'This is the house in that I was born.', 'This is the house which I was born.', 'This is the house what I was born in.'], ['전치사 + **which**(= where)', '전치사 뒤 that ✗']],
       [U + 'The Amazon, ①which is the largest rainforest, is home to animals ②that live nowhere else. Scientists ③who study it say that ④that we lose today may never return. It is a place ⑤where nature is still full of mysteries.', C5('④'), ['"우리가 오늘 잃는 **것**" → ④ what']]]
    ],
    B4: [
      [[B + 'Mount Everest is ______ mountain in the world.', ['the highest', 'higher', 'high', 'the higher'], ['in the world → **최상급**']],
       [B + 'Neither he nor I ______ ready.', ['am', 'is', 'are', 'be'], ['neither A nor B → 동사는 **B(I)**에 맞춰요.']]],
      [[B + 'This phone is ______ more expensive than that one.', ['much', 'very', 'many', 'so'], ['비교급 강조: **much**, far, even, a lot']],
       ['병렬 구조가 틀린 문장은?', ['He enjoys reading, swimming, and to run.', 'He enjoys reading, swimming, and running.', 'She wants to travel and to learn.', 'I like apples, bananas, and grapes.'], ['and로 이어진 것들은 **같은 형태**로 → running']]],
      [[B + 'The students in this class ______ from different countries.', ['come', 'comes', 'is coming', 'has come'], ['주어 = students(복수), in this class는 수식어']],
       [B + 'This bridge is twice ______ that one.', ['as long as', 'longer as', 'as longer than', 'long as'], ['배수 + **as 원급 as**']]],
      [[B + 'One of the most famous paintings in the world ______ the Mona Lisa.', ['is', 'are', 'were', 'be'], ['주어 = **One**(단수)']],
       [U + 'Cheetahs are ①the fastest land animals. They can run ②faster than any other animal on land. A cheetah\'s body is long, light, and ③built for speed. However, they can run at top speed only for a short time, because running fast ④use a lot of energy. Lions are ⑤much stronger than cheetahs.', C5('④'), ['동명사 주어(running fast)는 **단수** → ④ uses']]]
    ]
  });

  KIT.more('erw-write', {
    A1: [
      [['우리말을 영어로 바르게 옮긴 것은? "나는 어제 친구에게 편지를 보냈다."', ['I sent a letter to my friend yesterday.', 'I sent to my friend a letter yesterday.', 'Yesterday I a letter sent my friend.', 'I a letter sent to my friend yesterday.'], ['주어 – 동사 – 목적어 – 전치사구 – 시간']],
       ['어순이 옳은 문장은?', ['He is always late for school.', 'He always is late for school.', 'Always he late is for school.', 'He is late always for school.'], ['빈도부사는 **be동사 뒤**, 일반동사 앞']]],
      [['우리말을 영어로 바르게 옮긴 것은? "선생님은 우리에게 숙제를 하라고 말씀하셨다."', ['The teacher told us to do our homework.', 'The teacher told us do our homework.', 'The teacher told to us doing homework.', 'The teacher said us to do homework.'], ['tell + 목적어 + **to부정사**']],
       ['다음 단어를 바르게 배열한 것은? (can / tell / you / me / where / the station / is)', ['Can you tell me where the station is?', 'Can you tell me where is the station?', 'Can you tell where me the station is?', 'Where can you tell me the station is?'], ['간접 의문문 = 의문사 + **주어 + 동사**']]],
      [['우리말을 영어로 바르게 옮긴 것은? "그는 너무 피곤해서 걸을 수 없었다."', ['He was too tired to walk.', 'He was very tired to walk.', 'He was too tired walking.', 'He was so tired to walk.'], ['too + 형용사 + **to부정사** = 너무 ~해서 …할 수 없다']],
       ['다음 단어를 바르게 배열한 것은? (how / I / know / to / don\'t / use / this machine)', ['I don\'t know how to use this machine.', 'I don\'t know to how use this machine.', 'How I don\'t know to use this machine.', 'I know don\'t how to use this machine.'], ['how to + 동사원형 = ~하는 방법']]],
      [['우리말을 영어로 바르게 옮긴 것은? "우리가 지난여름에 방문한 섬은 아름다웠다."', ['The island we visited last summer was beautiful.', 'The island was beautiful we visited last summer.', 'We visited the island last summer was beautiful.', 'The island which we visited it last summer was beautiful.'], ['주어(The island + 꾸미는 절) – 동사(was)', '[[4]] 관계대명사절 안에 it을 또 쓰면 안 돼요.']],
       ['다음 단어를 바르게 배열한 것은? (never / I / such / have / seen / a / beautiful / sunset)', ['I have never seen such a beautiful sunset.', 'I have seen never such a beautiful sunset.', 'I never have seen a such beautiful sunset.', 'Never I have seen such a beautiful sunset.'], ['have + **never** + p.p., **such a** + 형용사 + 명사']]]
    ],
    A2: [
      [['두 문장을 하나로 바르게 연결한 것은? "I met a man. He was very kind."', ['I met a man who was very kind.', 'I met a man which was very kind.', 'I met a man he was very kind.', 'I met a man what was very kind.'], ['사람 + 주격 → **who**']],
       ['두 문장을 하나로 바르게 연결한 것은? "She was tired. She kept working."', ['Though she was tired, she kept working.', 'Because she was tired, she kept working.', 'She was tired, so she kept working.', 'If she was tired, she kept working.'], ['피곤했지만 계속 일함 → **양보**(Though)']]],
      [['두 문장을 하나로 바르게 연결한 것은? "This is the park. I play soccer there every Sunday."', ['This is the park where I play soccer every Sunday.', 'This is the park which I play soccer every Sunday.', 'This is the park where I play soccer there every Sunday.', 'This is the park what I play soccer every Sunday.'], ['there(장소) → **where**, 뒤에 there는 지워요.']],
       ['두 문장을 하나로 바르게 연결한 것은? "It was cold. I wore a coat."', ['It was cold, so I wore a coat.', 'It was cold, but I wore a coat.', 'Although it was cold, I wore a coat.', 'It was cold, or I wore a coat.'], ['원인 → 결과: **so**']]],
      [['두 문장을 분사구문으로 바르게 연결한 것은? "She opened the door. She saw a cat."', ['Opening the door, she saw a cat.', 'Opened the door, she saw a cat.', 'She opening the door, saw a cat.', 'To open the door, she saw a cat.'], ['같은 주어, 능동 → **Opening**']],
       ['두 문장을 가장 자연스럽게 연결한 것은? "The Wright brothers built the first airplane. Their dream was to fly."', ['The Wright brothers, whose dream was to fly, built the first airplane.', 'The Wright brothers, who dream was to fly, built the first airplane.', 'The Wright brothers, which dream was to fly, built the first airplane.', 'The Wright brothers built the first airplane, that dream was to fly.'], ['Their dream → 소유격 **whose**']]],
      [['다음 세 문장을 가장 자연스럽게 하나로 쓴 것은? "Jeju is an island. It is in Korea. It is famous for Hallasan."', ['Jeju, an island in Korea, is famous for Hallasan.', 'Jeju is an island, it is in Korea, it is famous for Hallasan.', 'Jeju is famous for Hallasan is an island in Korea.', 'An island is Jeju in Korea famous for Hallasan.'], ['동격(an island in Korea)으로 짧게 묶었어요.', '[[2]] 콤마만으로 문장을 이으면 틀려요(comma splice).']],
       ['두 문장을 가장 자연스럽게 연결한 것은? "Trees absorb carbon dioxide. This helps slow global warming."', ['Trees absorb carbon dioxide, which helps slow global warming.', 'Trees absorb carbon dioxide, that helps slow global warming.', 'Trees absorb carbon dioxide, what helps slow global warming.', 'Trees absorb carbon dioxide which help slow global warming.'], ['앞 문장 전체를 받는 계속적 용법 **, which**', '[[4]] 수 일치(helps)와 콤마가 빠졌어요.']]]
    ],
    A3: [
      [['다음 문장과 뜻이 같은 것은? "My mother made this cake."', ['This cake was made by my mother.', 'This cake made my mother.', 'My mother was made this cake.', 'This cake is making by my mother.'], ['능동 → **수동태**(be p.p. + by)']],
       ['다음 문장과 뜻이 같은 것은? "This box is heavier than that one."', ['That box is not as heavy as this one.', 'That box is heavier than this one.', 'This box is as heavy as that one.', 'That box is the heaviest.'], ['비교급 ↔ **not as 원급 as**']]],
      [['다음 문장과 뜻이 같은 것은? "He was so tired that he couldn\'t walk."', ['He was too tired to walk.', 'He was tired enough to walk.', 'He was so tired to walk.', 'He was not tired to walk.'], ['so ~ that … can\'t = **too ~ to**']],
       ['다음 문장과 뜻이 같은 것은? "Seoul is the largest city in Korea."', ['No other city in Korea is as large as Seoul.', 'Seoul is as large as any other city in Korea.', 'Seoul is not larger than other cities in Korea.', 'Other cities in Korea are larger than Seoul.'], ['최상급 = No other ~ **as 원급 as**']]],
      [['다음 문장과 뜻이 같은 것은? "I\'m sorry that I didn\'t study harder."', ['I wish I had studied harder.', 'I wish I studied harder.', 'I wish I will study harder.', 'I wish I have studied harder.'], ['과거에 대한 후회 → I wish + **had p.p.**']],
       ['다음 문장과 뜻이 같은 것은? "It is said that he is a genius."', ['He is said to be a genius.', 'He is said being a genius.', 'He says to be a genius.', 'He said to be a genius.'], ['It is said that 주어 + 동사 = 주어 + is said **to부정사**']]],
      [['다음 문장과 뜻이 같은 것은? "As soon as she arrived, it began to rain."', ['No sooner had she arrived than it began to rain.', 'No sooner she arrived than it began to rain.', 'She arrived no sooner it began to rain.', 'No sooner did she arrived when it began to rain.'], ['No sooner + **had 주어 p.p.** + than = ~하자마자']],
       ['다음 문장과 뜻이 가장 가까운 것은? "The harder you work, the more you learn."', ['If you work harder, you will learn more.', 'If you work hard, you will learn nothing.', 'Working hard is harder than learning.', 'You learn more than you work.'], ['the 비교급, the 비교급 = **~할수록 더 …하다**']]]
    ],
    A4: [
      [['"배고파 죽겠어."를 가장 자연스럽게 옮긴 것은?', ['I\'m starving.', 'I\'m hungry to die.', 'I will die because hungry.', 'Hungry kills me.'], ['과장 표현은 그대로 옮기지 말고 **영어의 관용 표현**으로']],
       ['"잘 지냈어?"(오랜만에 만났을 때)를 가장 자연스럽게 옮긴 것은?', ['How have you been?', 'Did you live well?', 'Were you good live?', 'How did you live well?'], ['오랜만의 안부 → **How have you been?**']]],
      [['"그는 나보다 두 살 많다."를 바르게 옮긴 것은?', ['He is two years older than me.', 'He is older two years than me.', 'He is two older years than me.', 'He has two years more than me.'], ['차이 + 비교급: **two years older**']],
       ['"비가 올 것 같아."를 가장 자연스럽게 옮긴 것은?', ['It looks like it\'s going to rain.', 'It seems to rain will come.', 'Rain looks like coming.', 'It is like raining to come.'], ['look like + 절 / be going to = 곧 ~할 것 같다']]],
      [['"그 일은 생각보다 오래 걸렸다."를 가장 자연스럽게 옮긴 것은?', ['It took longer than I expected.', 'The work took long than I thought it.', 'It was long more than my thinking.', 'The work took more long than expected.'], ['It takes + 시간 / longer than I expected']],
       ['"나는 그녀가 올지 안 올지 모르겠다."를 바르게 옮긴 것은?', ['I\'m not sure whether she will come or not.', 'I\'m not sure that she will come or not.', 'I\'m not sure she will come whether.', 'I\'m not sure if or not she will come.'], ['~인지 아닌지 = **whether ~ or not**']]],
      [['"책을 읽으면 읽을수록 더 많이 알게 된다."를 바르게 옮긴 것은?', ['The more you read, the more you know.', 'More you read, more you know.', 'The most you read, the most you know.', 'The more you read, you know the more.'], ['**the 비교급 + 주어 + 동사, the 비교급 + 주어 + 동사**']],
       ['"그 박물관은 가 볼 만한 가치가 있다."를 바르게 옮긴 것은?', ['The museum is worth visiting.', 'The museum is worth to visit.', 'The museum is worthy visit.', 'The museum worths visiting.'], ['be worth **-ing** = ~할 가치가 있다']]]
    ],
    B1: [
      [['빈칸에 알맞은 연결어는? I was hungry. ______, I ate a sandwich.', ['So', 'However', 'For example', 'Instead'], ['원인 → 결과 = **So**']],
       ['빈칸에 알맞은 연결어는? She is smart. ______, she is very kind.', ['Besides', 'However', 'Instead', 'Otherwise'], ['좋은 점을 **더하기** = Besides(게다가)']]],
      [['빈칸에 알맞은 연결어는? Many people like summer. ______, I prefer winter.', ['However', 'Therefore', 'For example', 'Similarly'], ['대조 = **However**']],
       ['빈칸에 알맞은 연결어는? There are many ways to save energy. ______, you can turn off the lights when you leave a room.', ['For instance', 'However', 'In contrast', 'Otherwise'], ['구체적인 예 = **For instance**']]],
      [['빈칸 (A), (B)에 알맞은 것은? Plastic is cheap and useful. (A)______, it causes serious pollution. (B)______, we should use less of it.', ['(A) However – (B) Therefore', '(A) Therefore – (B) However', '(A) For example – (B) However', '(A) Moreover – (B) In contrast'], ['장점 ↔ 단점(However) → 결론(Therefore)']],
       ['빈칸에 알맞은 연결어는? He practiced the piano every day. ______, he won the contest.', ['As a result', 'However', 'For example', 'Instead'], ['노력 → **결과**']]],
      [['빈칸에 알맞은 연결어는? Some people think AI will take away jobs. ______, others believe it will create new ones.', ['On the other hand', 'For example', 'As a result', 'In addition'], ['두 관점의 **대조** = On the other hand']],
       ['빈칸 (A), (B)에 알맞은 것은? Exercise strengthens your body. (A)______, it improves your mood. (B)______, everyone should exercise regularly.', ['(A) Furthermore – (B) In conclusion', '(A) However – (B) For example', '(A) In conclusion – (B) Furthermore', '(A) Instead – (B) Otherwise'], ['근거 추가(Furthermore) → 결론(In conclusion)']]]
    ],
    B2: [
      [['다음 문단의 주제문으로 가장 알맞은 것은? "______ First, it saves time. Second, you can compare prices easily. Finally, products are delivered to your door."', ['Online shopping has several advantages.', 'Online shopping is dangerous.', 'Shopping malls are crowded.', 'Prices are rising these days.'], ['뒷받침 문장이 모두 **장점** → 주제문은 "장점이 있다"']],
       ['다음 중 주제문으로 가장 적절한 것은?', ['Regular exercise improves both physical and mental health.', 'I went jogging yesterday.', 'Exercise is a word.', 'My shoes are blue.'], ['주제문 = 뒷받침할 수 있는 **중심 생각**(사실 하나가 아니라)']]],
      [['"Dogs make great pets."를 주제문으로 하는 문단에 들어갈 뒷받침 문장으로 가장 알맞은 것은?', ['They are loyal and friendly to their owners.', 'Cats are also popular pets.', 'Some dogs are expensive to buy.', 'Wolves live in the wild.'], ['주제(좋은 반려동물)를 **직접 뒷받침**하는 문장']],
       ['다음 중 주제문으로 쓰기에 범위가 너무 좁은 것은?', ['My dog\'s name is Max.', 'Pets can reduce stress.', 'Owning a pet teaches responsibility.', 'Dogs need regular exercise.'], ['단순한 **사실 하나**라 더 뒷받침할 내용이 없어요.']]],
      [['다음 문단의 마무리 문장으로 가장 알맞은 것은? "Reading every day has many benefits. It improves your vocabulary. It also helps you understand other people\'s feelings. Moreover, it reduces stress. ______"', ['In short, reading every day helps us grow in many ways.', 'However, books are expensive.', 'My favorite book is about space.', 'For example, I read a comic book.'], ['마무리 문장 = 주제문을 **다른 말로 다시 강조**']],
       ['다음 문단에서 통일성을 해치는 문장은? "(a) Sleep is essential for students. (b) It helps the brain store memories. (c) It also improves concentration. (d) Some students like to drink coffee with milk. (e) Therefore, students should get enough sleep."', ['(d)', '(a)', '(b)', '(c)', '(e)'], ['(d)는 수면의 중요성과 **관계없는** 문장이에요.']]],
      [['주장하는 글의 주제문 "Students should learn to cook."을 뒷받침하는 근거로 가장 설득력 있는 것은?', ['Cooking teaches them to make healthy choices about food.', 'Some students don\'t like vegetables.', 'Restaurants are everywhere.', 'My mother is a good cook.'], ['주장과 직접 연결되는 **일반적인 이유**가 설득력이 있어요.']],
       ['좋은 결론 문장이 해야 할 일로 가장 알맞은 것은?', ['주제문의 핵심을 다른 말로 다시 강조한다', '새로운 주제를 꺼낸다', '뒷받침 문장을 그대로 반복한다', '질문만 던지고 끝낸다'], ['결론 = **주제 재진술** + 마무리']]]
    ],
    B3: [
      [['다음 글을 한 문장으로 가장 잘 요약한 것은? "Penguins cannot fly, but they are excellent swimmers. Their wings work like flippers, and their bodies are shaped to move smoothly through water."', ['Penguins cannot fly, but their bodies are built for swimming.', 'Penguins are the fastest birds in the sky.', 'Penguins have wings and feathers.', 'All birds are good swimmers.'], ['핵심 2가지: 날지 못함 + **수영에 맞는 몸**']],
       ['요약할 때 가장 먼저 해야 할 일은?', ['글의 주제(무엇에 대한 글인가)를 찾는다', '모르는 단어를 모두 찾는다', '예시를 모두 옮겨 적는다', '내 의견을 정한다'], ['주제 → 핵심 내용 → **짧게 다시 쓰기**']]],
      [['다음 글을 한 문장으로 가장 잘 요약한 것은? "Volunteering helps people in need. At the same time, volunteers feel happier and learn new skills."', ['Volunteering benefits both the people who are helped and the volunteers.', 'Volunteers are always tired.', 'Only rich people can volunteer.', 'People in need do not like volunteers.'], ['돕는 사람과 도움받는 사람 **모두에게** 이로움']],
       ['요약문을 쓸 때 피해야 할 것은?', ['지문에 없는 내 의견을 덧붙이는 것', '핵심 내용을 짧게 쓰는 것', '같은 뜻의 다른 말로 바꾸어 쓰는 것', '주제를 분명히 하는 것'], ['요약은 **글쓴이의 생각**을 줄이는 것이에요.']]],
      [['다음 글의 요약문 빈칸에 알맞은 것은? "In a study, students who ate breakfast every day scored higher on morning tests than those who skipped it." → Eating breakfast can improve ______.', ['students\' performance in school', 'the taste of food', 'the price of breakfast', 'students\' height'], ['아침 식사 → 시험 점수↑ → **학업 성취**']],
       ['다음 글의 요약문으로 가장 적절한 것은? "Honeybees pollinate many crops we eat. However, their numbers are falling because of pesticides and habitat loss. Without bees, food production could drop."', ['Honeybees are important for food, but they are declining, which threatens our food supply.', 'Honeybees make honey for people.', 'Pesticides help crops grow.', 'Bees are dangerous insects.'], ['중요성 + 감소 + **결과(식량 위협)**']]],
      [['요약문의 (A), (B)에 알맞은 것은? "Students who explained what they had learned to classmates remembered it much better a week later than students who only reread their notes." → (A)______ others what you have learned helps you (B)______ it longer.', ['(A) Teaching – (B) remember', '(A) Hiding – (B) forget', '(A) Teaching – (B) forget', '(A) Asking – (B) lose'], ['설명하기 = **가르치기**, 더 오래 **기억**']],
       ['다음 글을 20단어 이내로 요약할 때 가장 알맞은 것은? "Many cities are creating car-free zones. These areas reduce air pollution and noise. People walk and bike more, and local shops often see more customers."', ['Car-free zones in cities reduce pollution and noise and encourage walking and local shopping.', 'Cars are faster than bicycles.', 'Many cities have air pollution.', 'Local shops sell many things.'], ['핵심 3가지(오염·소음 감소, 걷기 증가, 상점 활성화)를 **한 문장**에']]]
    ],
    B4: [
      [['감사 이메일에서 글을 쓰는 목적을 밝히는 표현으로 가장 알맞은 것은?', ['I am writing to thank you for your help.', 'Thank you very much is what I write.', 'I want thanks.', 'This email is thanks.'], ['목적 표현: **I am writing to ~**']],
       ['친한 친구에게 쓰는 편지의 맺음말로 가장 알맞은 것은?', ['Take care,', 'To whom it may concern,', 'Dear Sir,', 'Yours faithfully, (모르는 사람에게)'], ['친구 → **Take care,** / Love, / Best,']]],
      [['늦어서 정중하게 사과하는 표현으로 가장 알맞은 것은?', ['I sincerely apologize for the delay.', 'Sorry late.', 'It is your fault.', 'Delay is not my problem.'], ['**sincerely apologize for** + 명사']],
       ['이메일에 파일을 첨부했다고 알리는 표현으로 가장 알맞은 것은?', ['Please find the attached file.', 'File is in it.', 'Look file.', 'I attach you.'], ['공식 이메일 관용 표현']]],
      [['책 감상문의 구성 순서로 가장 적절한 것은?', ['책 소개 → 줄거리 요약 → 인상 깊은 부분과 이유 → 추천', '추천 → 책 소개 → 줄거리', '인상 깊은 부분 → 결말 → 제목', '줄거리만 길게 쓰기'], ['소개 → 요약 → **내 생각(이유)** → 추천/마무리']],
       ['요청 이메일에서 답장 기한을 정중하게 알리는 표현은?', ['Could you reply by Friday, May 3?', 'Reply now.', 'You must answer me.', 'Friday answer.'], ['Could you ~? + **by**(~까지)']]],
      [['수업 시간을 묻는 문의 이메일의 문장으로 가장 적절한 것은?', ['I would like to know what time the class starts.', 'What time class start?', 'Tell me time.', 'I would like to know what time does the class start.'], ['간접 의문문: what time **the class starts**', '[[4]]는 어순이 틀렸어요.']],
       ['책 감상문에서 "추천"에 해당하는 문장은?', ['I recommend this book to anyone who loves adventure.', 'The book was published in 2015.', 'The main character lives in a small town.', 'The story begins on a rainy day.'], ['**recommend ~ to …** = …에게 ~을 추천하다']]]
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
