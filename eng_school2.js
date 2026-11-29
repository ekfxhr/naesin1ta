/* 학교 시험형 어법 문항 추가분 (주제마다 8문항) */
(function () {
  const Q = '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?', N = '(A), (B), (C)의 각 네모 안에서 어법에 맞는 표현으로 가장 적절한 것은?';
  const C5 = a => [a].concat(['①', '②', '③', '④', '⑤'].filter(x => x !== a));
  const U = (txt, a, steps) => ['[어법]\n' + txt + '\n\n' + Q, C5(a), steps];
  // o = [[A정답, A오답], [B정답, B오답], [C정답, C오답]] → 문장에 [x / y]를 넣고 보기 5개를 만들어요
  const B = (txt, o, steps) => {
    let i = 0; const t = txt.replace(/\(([ABC])\)/g, (m, k) => { const p = o[i++]; return '(' + k + ') [' + p[0] + ' / ' + p[1] + ']'; });
    const c = (a, b, d) => [o[0][a], o[1][b], o[2][d]].join(' – ');
    return ['[어법]\n' + t + '\n\n' + N, [c(0, 0, 0), c(1, 0, 0), c(0, 1, 0), c(0, 0, 1), c(1, 1, 1)], steps];
  };
  const W = (ok, bad, steps) => ['다음 중 어법상 **틀린** 문장은?', [bad].concat(ok), steps];
  const R = (good, bad, steps) => ['다음 중 어법상 **옳은** 문장은?', [good].concat(bad), steps];
  const K = (s, n, steps) => ['다음 중 어법상 옳은 문장의 개수는? ' + s, [n + '개'].concat(['0개', '1개', '2개', '3개', '4개'].filter(x => x !== n + '개')), steps];

  KIT.more('ce-school', {
    S1: [
      [U('The new library looks ①{very modern}. Students find it ②comfortable. The chairs are ③soft, and the lights are ④bright. The librarian always speaks ⑤{very quiet}.', '⑤', ['동사 speaks를 꾸미는 자리 → 부사 **quietly**', '① look + 형용사, ② find + 목적어 + 형용사 보어는 옳아요.']),
       B('The news made everyone (A). The weather turned (B) suddenly. He handed (C).', [['sad', 'sadly'], ['cold', 'coldly'], ['me the key', 'the key me']], ['(A) make + 목적어 + **형용사**', '(B) turn(~하게 되다) + **형용사**', '(C) 4형식: 간접목적어(me) + 직접목적어(the key)'])],
      [W(['The milk went bad.', 'She kept me waiting.', 'I bought a hat for my brother.', 'They elected him captain.'], 'He introduced me his parents.', ['introduce는 4형식 불가 → He introduced his parents **to me**.']),
       K('ㄱ. The flowers smell sweet. ㄴ. He made his son a doctor. ㄷ. Please explain me the problem. ㄹ. The plan sounds greatly.', 2, ['ㄱ, ㄴ 옳음', 'ㄷ explain the problem **to me**, ㄹ sounds **great**'])],
      [U('Jisu ①{is good} at drawing. Her pictures always look ②alive. Last week she ③{sent me} a card with a drawing. The drawing made me ④{feel happy}. Everyone in my class thinks her drawings are ⑤amazingly.', '⑤', ['be동사 뒤 보어 자리 → 형용사 **amazing**']),
       B('Please keep your hands (A). Mom cooked (B). I found the test (C).', [['clean', 'cleanly'], ['dinner for us', 'dinner to us'], ['easy', 'easily']], ['(A) keep + 목적어 + **형용사**', '(B) cook은 3형식 전치사 **for**', '(C) find + 목적어 + **형용사**'])],
      [R('The baby fell asleep quickly.', ['He became angrily.', 'Can you get to me a chair?', 'She makes us to laugh.', 'The music sounds sadly.'], ['become/sound + 형용사, get me a chair(4형식), make + 목적어 + **동사원형**']),
       U('Our coach ①{made us run} ten laps. It was ②hard, but we ③{felt great} afterward. He also ④{bought us} new uniforms. We promised to keep our uniforms ⑤cleanly.', '⑤', ['keep + 목적어 + **형용사** → clean'])]
    ],
    S2: [
      [U('Tom ①{has been} sick since Monday. He ②went to the doctor yesterday. The doctor ③told him to rest. He ④{has finished} his homework two hours ago. He ⑤{will return} to school next week.', '④', ['two hours ago(과거 시점) → 현재완료 × → **finished**']),
       B('Paper (A) from wood. This temple (B) hundreds of years ago. I (C) to Jeju three times.', [['is made', 'made'], ['was built', 'has built'], ['have been', 'went']], ['(A) 종이가 "만들어지다" → 수동', '(B) 절이 "지어졌다" + 과거 시점', '(C) 경험(세 번) → 현재완료'])],
      [W(['I was born in 2010.', 'She has lived here for ten years.', 'The cake was eaten by the kids.', 'He was seen to enter the room.'], 'The accident was happened last night.', ['happen은 목적어가 없는 자동사 → 수동태 불가 → **happened**']),
       K('ㄱ. The book is belonged to me. ㄴ. I have just finished lunch. ㄷ. The room is cleaned every day. ㄹ. He has gone to Paris last year.', 2, ['ㄴ, ㄷ 옳음', 'ㄱ belong은 수동 불가 → belongs, ㄹ last year → went'])],
      [U('The festival ①{is held} every year. This year, it ②{was visited} by over 5,000 people. Many tents ③{were set up} on the field. A famous singer ④{was appeared} on the stage. The event ⑤{will be remembered} for a long time.', '④', ['appear는 자동사 → 수동태 불가 → **appeared**']),
       B('If it (A) tomorrow, the game will be canceled. I (B) English since I was eight. The thief (C) by the police.', [['rains', 'will rain'], ['have studied', 'studied'], ['was caught', 'caught']], ['(A) 조건의 부사절은 현재가 미래를 대신해요', '(B) since + 과거 시점 → 현재완료', '(C) 도둑이 "잡히다" → 수동'])],
      [U('By the time we ①arrived, the movie ②{had already started}. We ③{were told} to wait outside. While we ④{were waiting}, it ⑤{has begun} to rain.', '⑤', ['과거 이야기 속 한 시점 → 과거 **began**']),
       R('The letter has just been delivered.', ['She has been to London in 2019.', 'I am knowing the answer.', 'He was disappeared suddenly.', 'The door opened by Mike.'], ['in 2019 → went, know는 진행형 ×, disappear 수동 ×, 문이 "열렸다" → was opened'])]
    ],
    S3: [
      [U('Every student in our class ①{has} a smartphone. Some of them ②{use} it too much. The problem with smartphones ③{is} that they waste time. A lot of time ④{are wasted} on games. ⑤{Each of us} needs to change.', '④', ['time은 셀 수 없는 명사 → 단수 **is wasted**']),
       B('The students in the room (A) quiet. Neither my brother nor I (B) tall. The scissors (C) on the desk.', [['are', 'is'], ['am', 'are'], ['are', 'is']], ['(A) 주어는 students(복수)', '(B) neither A nor B → B(I)에 맞춰 am', '(C) scissors는 늘 복수'])],
      [W(['Many of the books are old.', 'Ten years is a long time.', 'The man who sells flowers is kind.', 'Both of my parents work at a hospital.'], 'Physics are difficult for me.', ['학문 이름(physics, mathematics)은 단수 → **is**']),
       K('ㄱ. The number of cars is increasing. ㄴ. A number of students was absent. ㄷ. Each boy and girl has a name tag. ㄹ. The young needs our help.', 2, ['ㄱ, ㄷ 옳음', 'ㄴ a number of(많은) → were, ㄹ the young = 젊은이들 → need'])],
      [U('My parents ①{love} traveling. Each trip ②{teaches} them something. The pictures they took ③{are} on the wall. One of the pictures ④{show} the Eiffel Tower. Looking at them ⑤{makes} me excited.', '④', ['One of + 복수 명사 → 주어는 One → **shows**']),
       B('I have two pets. One is a dog, and (A) is a cat. These shoes are too small. Can you show me (B) pair? Please help (C) to the cookies.', [['the other', 'another'], ['another', 'other'], ['yourself', 'you']], ['(A) 둘 중 나머지 하나 → the other', '(B) 또 다른 하나 → another', '(C) help oneself to ~(마음껏 먹다) → yourself'])],
      [U('Learning languages ①{is} fun. People who speak many languages ②{have} more chances. My cousin, along with her friends, ③{are} learning Spanish. Most of her free time ④{is} spent studying. She and I ⑤{are} planning a trip to Spain.', '③', ['A along with B → 주어는 A(My cousin) → **is**']),
       R('Either my sister or my parents are coming.', ['There is many people here.', 'The news were surprising.', 'Everyone have their own dream.', 'What he said were true.'], ['either A or B → B(my parents)에 맞춰 are', 'many people → are, news → was, everyone → has, What 명사절 → was'])]
    ],
    S4: [
      [U('My brother wants ①{to be} a chef. He enjoys ②cooking for us. He is good at ③{making} pasta. He promised ④{to cook} dinner tonight. I can\'t wait ⑤{tasting} it.', '⑤', ['can\'t wait + **to부정사** → to taste']),
       B('I\'m used to (A) up early. It\'s no use (B) over spilt milk. She is too tired (C) any more.', [['getting', 'get'], ['crying', 'to cry'], ['to walk', 'walking']], ['(A) be used to + -ing(to는 전치사)', '(B) It\'s no use -ing', '(C) too ~ to부정사'])],
      [W(['She agreed to help me.', 'He gave up smoking.', 'I\'m busy doing my homework.', 'It is easy for me to solve the problem.'], 'I don\'t mind to wait for you.', ['mind + **-ing** → waiting']),
       K('ㄱ. I forgot to lock the door, so it was open. ㄴ. Would you mind opening the window? ㄷ. He expected winning the prize. ㄹ. I don\'t know what to say.', 3, ['ㄱ, ㄴ, ㄹ 옳음', 'ㄷ expect + to부정사 → to win'])],
      [U('Thank you for ①{inviting} me. I really wanted ②{to come}, but I had too much work ③{to do}. Please remember ④{calling} me next time. I\'m looking forward to ⑤{seeing} you.', '④', ['앞으로 "할 일을" 기억하다 → remember **to call**', 'remember -ing = 한 일을 기억하다']),
       B('He was the first person (A). She needs a chair (B). This book is worth (C).', [['to arrive', 'arrived'], ['to sit on', 'to sit'], ['reading', 'to read']], ['(A) the first + 명사 + to부정사', '(B) sit on a chair → 전치사 on 필요', '(C) be worth -ing'])],
      [U('Swimming ①{is} a good exercise. It helps you ②{stay} healthy. Some people are afraid of ③{swimming} in deep water. I suggest ④{to take} lessons first. Then you will be able ⑤{to enjoy} it.', '④', ['suggest + **-ing** → taking']),
       R('He kept talking about his trip.', ['I\'m considering to move to Busan.', 'She refused helping us.', 'They spend much money to buy clothes.', 'I\'m sorry for be late.'], ['consider + -ing, refuse + to부정사, spend + 돈 + -ing, 전치사 for + being'])]
    ],
    S5: [
      [U('The movie was very ①{boring}, so I almost fell asleep. The man ②{sitting} next to me was snoring. The ③{broken} seat made it worse. I felt ④{disappointing} with the ending. People ⑤{leaving} the theater looked tired.', '④', ['내가 실망을 "느낀" 것 → **disappointed**']),
       B('Look at the (A) baby. I had my hair (B) yesterday. The game was really (C).', [['sleeping', 'slept'], ['cut', 'cutting'], ['exciting', 'excited']], ['(A) 자고 있는 아기 → 현재분사', '(B) 머리카락이 "잘리는" 것 → 과거분사 cut', '(C) 경기가 흥분을 "주는" 것 → exciting'])],
      [W(['The man wearing a cap is my uncle.', 'This is a letter written in English.', 'He sat reading a book.', 'The result was satisfying.'], 'I was surprising at the news.', ['내가 놀란 것 → **surprised**']),
       K('ㄱ. Walking along the street, I met Jane. ㄴ. Seen from the hill, the town looks beautiful. ㄷ. The girl dancing on the stage is my sister. ㄹ. I heard my name calling.', 3, ['ㄱ, ㄴ, ㄷ 옳음', 'ㄹ 이름이 "불리는" 것 → called'])],
      [U('①{Feeling} hungry, I went to the kitchen. There was a cake ②{made} by my mom. ③{Opened} the fridge, I found milk. With the TV ④{turned} on, I ate the cake. It was a ⑤{satisfying} snack.', '③', ['내가 냉장고를 "연" 것(능동) → **Opening**']),
       B('(A) his homework, he went out to play. (B) in easy English, the book is popular. She stood there with her arms (C).', [['Finishing', 'Finished'], ['Written', 'Writing'], ['folded', 'folding']], ['(A) 그가 숙제를 "끝낸" 것(능동) → Finishing', '(B) 책이 "쓰인" 것 → Written', '(C) with + 목적어 + 과거분사(팔이 "접힌")'])],
      [U('The ①{rising} sun was beautiful. We took pictures of the ②{amazing} view. A boy ③{named} Jun showed us the way. He kept us ④{interesting} with his stories. We returned home ⑤{feeling} happy.', '④', ['우리가 흥미를 "느낀" 것 → **interested**']),
       R('Not knowing what to do, she called her mom.', ['The story was very touched.', 'There is a man calls you.', 'Tired after work, so he went to bed early.', 'I have a friend lived in Canada.'], ['분사구문의 부정은 Not + -ing', 'touching, calling, so 삭제, living'])]
    ],
    S6: [
      [U('I have a friend ①{whose} father is a pilot. The place ②{where} he works is an airport. He told us about the countries ③{which} he visited. That is the reason ④{why} I want to be a pilot. ⑤{That} he said made me excited.', '⑤', ['선행사 없이 "~한 것" → **What** he said']),
       B('This is the house (A) I was born. I met a girl (B) can speak five languages. Tell me (C) you want.', [['where', 'which'], ['who', 'which'], ['what', 'that']], ['(A) 뒤가 완전한 문장 + 장소 → where', '(B) 사람 선행사 → who', '(C) 선행사 없음 → what'])],
      [W(['I know the man who lives next door.', 'The day when we met was rainy.', 'This is the book that I bought.', 'He has a dog whose tail is short.'], 'This is the city which I visited it last year.', ['관계대명사가 목적어 역할 → it을 지워요']),
       K('ㄱ. This is the way how he solved it. ㄴ. I like the pen which you gave me. ㄷ. She is the girl that I told you about. ㄹ. The boy, that is my cousin, is tall.', 2, ['ㄴ, ㄷ 옳음', 'ㄱ the way와 how는 함께 못 써요, ㄹ 콤마 뒤 that 불가 → who'])],
      [U('Seoul is the city ①{where} I grew up. I still remember the school ②{which} I went to. My best friend, ③{who} lived next door, moved to Busan. I visited the park ④{where} we used to play. Everything ⑤{what} I saw brought back memories.', '⑤', ['선행사 Everything이 있으므로 what × → **that**']),
       B('He said nothing, (A) made me angry. The hotel (B) we stayed at was clean. I don\'t know the reason (C) she left.', [['which', 'that'], ['which', 'where'], ['why', 'which']], ['(A) 콤마 뒤 앞 문장 전체 → which', '(B) 뒤에 at이 있어 목적어가 빈 문장 → which', '(C) 이유 + 완전한 문장 → why'])],
      [U('Do you know the man ①{who} is standing there? He is the scientist ②{whose} book became famous. The book is about animals ③{that} live in the sea. This is the aquarium ④{which} he works. Anyone ⑤{who} visits can meet him.', '④', ['he works(완전한 문장) + 장소 → **where**(= in which)']),
       R('Whoever comes first will get a prize.', ['I know the girl which is singing.', 'This is all what I have.', 'The house in that he lives is big.', 'Tell me the time where the bus leaves.'], ['who, that, in which, when으로 고쳐요'])]
    ],
    S7: [
      [U('I wonder ①{if} it will rain tomorrow. The fact ②{that} he lied surprised us. ③{Although} it was cold, we went out. We stayed inside ④{because of} it was raining. Tell me ⑤{whether} you agree or not.', '④', ['뒤에 절(it was raining) → 접속사 **because**']),
       B('(A) he was tired, he kept working. I\'m not sure (B) she will come. (C) I was sleeping, someone called me.', [['Though', 'Despite'], ['whether', 'that'], ['While', 'During']], ['(A) 뒤에 절 → 접속사 Though', '(B) "~인지" 확실하지 않다 → whether', '(C) 뒤에 절 → While'])],
      [W(['I think that she is honest.', 'Unless you hurry, you\'ll be late.', 'Both Tom and Jerry are my friends.', 'He studied hard so that he could pass.'], 'Do you know where does he live?', ['간접의문문 어순: 의문사 + 주어 + 동사 → where **he lives**']),
       K('ㄱ. Tell me what you want. ㄴ. I don\'t know who is he. ㄷ. She was so tired that she fell asleep. ㄹ. Not only he but also I am happy.', 3, ['ㄱ, ㄷ, ㄹ 옳음', 'ㄴ 간접의문문 → who he is'])],
      [U('It is true ①{that} exercise is good for health. ②{If} you exercise regularly, you\'ll feel better. However, ③{unless} you rest enough, you may get hurt. Drink water ④{while} exercising. ⑤{During} you exercise, listen to your body.', '⑤', ['뒤에 절(you exercise) → 접속사 **While**']),
       B('He asked me (A) I wanted for my birthday. Wait here (B) I come back. It was (C) a nice day that we went on a picnic.', [['what', 'that'], ['until', 'by'], ['such', 'so']], ['(A) wanted의 목적어가 빈 자리 → what', '(B) "~할 때까지" 접속사 → until', '(C) such + a + 형용사 + 명사'])],
      [U('I don\'t know ①{what} I should do. My friend asked me ②{why} I looked sad. I told him ③{that} I lost my wallet. He asked me ④{where did I lose} it. I said ⑤{that} I didn\'t remember.', '④', ['간접의문문 → where **I lost** it']),
       R('Whether he will come is not certain.', ['I\'m sure what he will win.', 'Because of he was sick, he stayed home.', 'Either you or I are wrong.', 'He is so a kind boy that everyone likes him.'], ['that he will win, Because, am, such a kind boy'])]
    ],
    S8: [
      [U('If I ①{were} you, I ②{will} apologize. You ③{should} tell her the truth. If you ④{had told} her earlier, she wouldn\'t ⑤{be} so upset now.', '②', ['가정법 과거: If + 과거, 주어 + **would** + 동사원형', '④⑤ 과거 사실 → 지금 결과(혼합 가정법)는 옳아요.']),
       B('I wish I (A) fly. If he (B) harder, he would have passed. You (C) go now.', [['could', 'can'], ['had studied', 'studied'], ['had better', 'had better to']], ['(A) I wish + 과거 → could', '(B) 가정법 과거완료 → had studied', '(C) had better + 동사원형'])],
      [W(['He must be tired after the long trip.', 'You don\'t have to come.', 'I would rather stay home.', 'She can\'t be at school now.'], 'If I have a lot of money, I would buy a car.', ['would가 있으면 가정법 과거 → If I **had**']),
       K('ㄱ. I wish I had a brother. ㄴ. He looks as if he knew everything. ㄷ. You should have came earlier. ㄹ. Without your help, I would have failed.', 3, ['ㄱ, ㄴ, ㄹ 옳음', 'ㄷ should have + 과거분사 → come'])],
      [U('Yesterday I ①{should have} studied more. I ②{could not} answer many questions. If I ③{had} more time, I would have done better. I ④{must} prepare harder next time. I ⑤{would like to} get a good score.', '③', ['would have done(과거완료 가정) → If I **had had**']),
       B('It\'s time you (A) to bed. He (B) be a doctor; he knows nothing about medicine. I (C) play soccer every day when I was young.', [['went', 'go'], ['cannot', 'must'], ['used to', 'am used to']], ['(A) It\'s time + 과거', '(B) "~일 리 없다" → cannot', '(C) "~하곤 했다" → used to + 동사원형'])],
      [U('My grandfather ①{used to} live on a farm. He ②{would} wake up at five every morning. He says, "If I ③{were} young again, I ④{will} live there again." I wish I ⑤{could} visit the farm.', '④', ['If I were ~ → 주어 + **would** + 동사원형']),
       R('If it had not rained, we would have gone camping.', ['You must not to touch it.', 'I wish I am taller.', 'If I knew her number, I will call her.', 'He might has forgotten it.'], ['must not touch, were, would call, might have'])]
    ],
    S9: [
      [U('This bag is ①{as heavy as} that one. My new phone is ②{much lighter} than the old one. Seoul is ③{one of the biggest city} in Asia. Health is ④{more important} than money. He is ⑤{the tallest} boy in my class.', '③', ['one of the + 최상급 + **복수 명사** → cities']),
       B('This is the (A) movie I\'ve ever seen. She is (B) taller than her mother. The more you practice, the (C) you get.', [['best', 'better'], ['even', 'very'], ['better', 'best']], ['(A) 최상급 + I\'ve ever seen', '(B) 비교급 강조 → even/much (very ×)', '(C) the 비교급, the 비교급'])],
      [W(['He runs faster than I do.', 'No other student is as smart as Jane.', 'It\'s getting warmer and warmer.', 'She has twice as many books as I.'], 'This box is more heavier than that one.', ['비교급을 두 번 쓰지 않아요 → **heavier**']),
       K('ㄱ. He is taller than any other boy in his class. ㄴ. Nothing is more precious than time. ㄷ. My score is higher than you. ㄹ. Mt. Everest is higher than any other mountains.', 2, ['ㄱ, ㄴ 옳음', 'ㄷ 점수끼리 비교 → than yours, ㄹ any other + 단수 → mountain'])],
      [U('My dog is ①{bigger than} my cat. But my cat is ②{smarter} than my dog. My cat is ③{the smartest} animal in our house. Of the two, the dog is ④{the stronger}. The dog eats ⑤{two times more as} the cat.', '⑤', ['배수 비교 → **twice as much as** (또는 two times more than)']),
       B('Please answer as soon as (A). The weather is getting (B). The population of Seoul is larger than (C) of Busan.', [['possible', 'possibly'], ['colder and colder', 'cold and cold'], ['that', 'those']], ['(A) as soon as possible', '(B) 비교급 and 비교급(점점 더)', '(C) population(단수)을 받으므로 that'])],
      [U('Time is ①{more valuable than} money. No other thing is ②{as precious as} time. The ③{older} we get, the faster time goes. We should use time ④{wisely}. It is one of the ⑤{most important thing} in life.', '⑤', ['one of the + 최상급 + **복수 명사** → things']),
       R('This is the longest river in the world.', ['He is the more famous singer in Korea.', 'My room is bigger than her.', 'This is very better than that.', 'She is as tall than me.'], ['the most famous, than hers, much better, as tall as'])]
    ],
    S10: [
      [U('Little ①{did I dream} that I would win. ②{It was} my coach that helped me most. Not only ③{did he teach} me skills, but he also encouraged me. Never ④{I will forget} his advice. I am grateful to him, and so ⑤{are my parents}.', '④', ['부정어 Never가 앞으로 → 도치 **will I forget**']),
       B('Only then (A) my mistake. It was in the park (B) I lost my wallet. Hardly (C) arrived when it started to rain.', [['did I realize', 'I realized'], ['that', 'what'], ['had I', 'I had']], ['(A) Only then이 앞 → 도치', '(B) It was ~ that 강조', '(C) Hardly가 앞 → 도치'])],
      [W(['I do love you.', 'Here comes the bus.', 'It was Tom who broke the window.', 'Neither do I.'], 'Rarely he eats breakfast.', ['부정어 Rarely가 앞 → **does he eat**']),
       K('ㄱ. Not until yesterday did I know the truth. ㄴ. She did finished her work. ㄷ. It is you that are responsible. ㄹ. Under the table was a cat.', 3, ['ㄱ, ㄷ, ㄹ 옳음', 'ㄴ 강조의 do + 동사원형 → did finish'])],
      [U('It was at the library ①{that} I met her. She ②{did look} very busy. Seldom ③{have I seen} anyone study so hard. Under her desk ④{were} piles of books. I couldn\'t read her notes, and neither ⑤{her friends could}.', '⑤', ['neither + 조동사 + 주어 → **could her friends**']),
       B('I don\'t like spicy food, and neither (A) my sister. Only after the game (B) home. He (C) work hard every day.', [['does', 'do'], ['did we go', 'we went'], ['does', 'do']], ['(A) neither + does + 단수 주어', '(B) Only after ~ → 도치', '(C) 강조의 does + 동사원형'])],
      [U('There ①{lived} an old man in a small village. Rarely ②{did he leave} his house. ③{It was} his cat that kept him company. One day, into the village ④{came a stranger}. Never ⑤{the man had seen} such a person.', '⑤', ['Never가 앞 → 도치 **had the man seen**']),
       R('So tired was she that she fell asleep.', ['Little I knew about it.', 'She do likes music.', 'It is the bag what I want.', 'Not only she sings well but she dances.'], ['Little did I know, does like, that, Not only does she sing'])]
    ],
    S11: [
      [U('I am interested ①{in} science. I am good ②{at} math, too. My sister is afraid ③{of} insects. She is not ④{similar with} me. We are both proud ⑤{of} our family.', '④', ['similar **to** ~(~와 비슷한)']),
       B('The room is full (A) books. She is famous (B) her voice. I\'m tired (C) eating the same food.', [['of', 'with'], ['for', 'of'], ['of', 'at']], ['(A) be full of', '(B) be famous for', '(C) be tired of'])],
      [W(['Don\'t worry about it.', 'I\'m looking for my keys.', 'She depends on her parents.', 'We arrived at the station.'], 'He married with her last year.', ['marry는 바로 목적어 → **married her**']),
       K('ㄱ. I\'m not familiar with this city. ㄴ. Let\'s discuss about the plan. ㄷ. He is responsible for the team. ㄹ. Please reply to my email.', 3, ['ㄱ, ㄷ, ㄹ 옳음', 'ㄴ discuss는 바로 목적어 → discuss the plan'])],
      [U('We ①{arrived in} Busan in the morning. We ②{entered into} the hotel lobby. The staff were kind ③{to} us. Busan is famous ④{for} its beaches. We were satisfied ⑤{with} the trip.', '②', ['enter(들어가다)는 바로 목적어 → **entered** the lobby']),
       B('This bag belongs (A) my brother. She is capable (B) doing it. The movie is based (C) a true story.', [['to', 'for'], ['of', 'to'], ['on', 'in']], ['(A) belong to', '(B) be capable of', '(C) be based on'])],
      [U('I\'m worried ①{about} my test. I\'m not ready ②{for} it yet. My mom told me to focus ③{at} studying. She always believes ④{in} me. I\'m grateful ⑤{to} her.', '③', ['focus **on** ~(~에 집중하다)']),
       R('He apologized to me for being late.', ['She reached to the top.', 'We discussed about the problem.', 'He resembles with his father.', 'I\'m good in swimming.'], ['reach/discuss/resemble은 바로 목적어, be good at'])]
    ],
    S12: [
      [U('Last summer, I ①{visited} my uncle who ②{lives} on Jeju Island. He ③{has raised} horses for twenty years. He let me ④{to ride} one of them. It was the most exciting experience ⑤{that} I have ever had.', '④', ['let + 목적어 + **동사원형** → ride']),
       B('The students (A) study hard will succeed. I\'m looking forward to (B) from you. If I (C) you, I would accept it.', [['who', 'which'], ['hearing', 'hear'], ['were', 'am']], ['(A) 사람 선행사 → who', '(B) look forward to + -ing', '(C) 가정법 과거 → were'])],
      [W(['Having lost the key, I couldn\'t get in.', 'The more, the better.', 'I\'d rather walk than take a bus.', 'It is said that he is rich.'], 'The girl sat on the bench was crying.', ['동사가 두 개 → 분사 **sitting**으로 꾸며요']),
       K('ㄱ. Each of the boys have a dream. ㄴ. I stopped to buy some water on my way. ㄷ. He made me to clean the room. ㄹ. Never have I been so happy.', 2, ['ㄴ, ㄹ 옳음', 'ㄱ Each of ~ → has, ㄷ make + 목적어 + 동사원형 → clean'])],
      [U('Recycling ①{is} very important. Many things we throw away ②{can be reused}. If everyone ③{recycles}, the earth will be cleaner. Plastic ④{takes} hundreds of years to break down. We should try ⑤{reduce} waste.', '⑤', ['try + **to부정사**(노력하다) → to reduce']),
       B('The book (A) by him is popular. She asked me (B). Seldom (C) eat out.', [['written', 'writing'], ['where I lived', 'where did I live'], ['does he', 'he does']], ['(A) 책이 "쓰인" → 과거분사', '(B) 간접의문문 어순', '(C) Seldom이 앞 → 도치'])],
      [U('Smartphones ①{have changed} our lives. We can talk with people ②{living} far away. However, ③{using} them too much is harmful. Experts say it is important ④{to limit} screen time. That is ⑤{which} we should remember.', '⑤', ['선행사 없이 "~한 것" → **what**']),
       R('It was not until midnight that he came home.', ['I have a friend who live in Canada.', 'She suggested to go shopping.', 'The news were shocking.', 'He was made clean the room.'], ['lives, going, was, was made to clean'])]
    ]
  });
})();
