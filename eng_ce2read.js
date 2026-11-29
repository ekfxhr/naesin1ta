/* 공통영어2 독해 — 고1 모의고사·학교 시험 독해 유형 8가지 (지문은 새로 쓴 글) */
(function (root) {
  const P = (k, t, q) => '[' + k + ']\n' + t + '\n\n' + q;
  const C5 = a => [a].concat(['①', '②', '③', '④', '⑤'].filter(x => x !== a));
  const ORD = a => [a].concat(['(A)-(C)-(B)', '(B)-(A)-(C)', '(B)-(C)-(A)', '(C)-(A)-(B)', '(C)-(B)-(A)'].filter(x => x !== a)).slice(0, 5);
  const it = (k, t, q, ch, why) => [P(k, t, q), ch, why];

  /* R1 목적·주장·요지 */
  const R1 = [
    it('목적', 'Dear Residents,\nAs many of you know, the playground in Green Park has become old and unsafe. Last month, two children were hurt when a swing broke. The city has agreed to build a new playground, but it can only pay for half of the cost. We are therefore holding a fundraising event on Saturday, May 18, at the community center. There will be a bake sale, games, and live music. All money raised will go directly to the new playground. We hope to see you and your family there.\nSincerely,\nMaria Lopez, Green Park Neighborhood Association',
      '다음 글의 목적으로 가장 적절한 것은?', ['놀이터 건립 모금 행사 참여를 요청하려고', '놀이터 사고의 책임을 묻으려고', '공원 이용 시간 변경을 알리려고', '빵 판매 자원봉사자를 모집하려고', '시청의 예산 부족을 비판하려고'],
      ['"We are therefore holding a **fundraising event**... We hope to see you" → 모금 행사 **참여 요청**', '목적 문제는 **therefore, so, I would like to** 뒤를 보세요.']),
    it('주장', 'Many students believe that they should study only when they feel motivated. They wait for the right mood, and when it does not come, they do nothing. But motivation is not something that arrives before action; it usually comes after it. Once you sit down and start working, even for five minutes, your brain begins to engage, and the task feels less heavy. Successful people do not wait to feel like working. They build a routine and follow it on good days and bad days. So do not wait for motivation. Start small, and let the action create the motivation.',
      '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?', ['의욕을 기다리지 말고 작게라도 먼저 시작해야 한다.', '의욕이 생길 때만 공부해야 효과적이다.', '공부는 하루에 다섯 시간 이상 해야 한다.', '성공한 사람들의 일상을 그대로 따라야 한다.', '기분이 좋지 않은 날에는 쉬어야 한다.'],
      ['"So do not wait for motivation. **Start small**, and let the action create the motivation."', '주장은 **명령문, should, must, need to** 문장에서 자주 나와요.']),
    it('요지', 'When we fail, we often blame ourselves harshly: "I am so stupid. I always mess up." We would never speak this way to a friend who made the same mistake. Instead, we would say, "Everyone makes mistakes. You can learn from this." Psychologists call this kinder attitude toward oneself self-compassion. Studies show that people who treat themselves with self-compassion are not lazier; in fact, they are more likely to try again after failure, because they are less afraid of it. Being kind to yourself is not an excuse. It is what helps you get back up.',
      '다음 글의 요지로 가장 적절한 것은?', ['자신에게 너그러운 태도가 실패 후 다시 도전하게 돕는다.', '실패했을 때는 엄격하게 자신을 꾸짖어야 한다.', '친구의 실수를 지적해 주는 것이 진정한 우정이다.', '자기 연민은 게으름의 다른 이름이다.', '실패를 피하려면 쉬운 일만 해야 한다.'],
      ['"Being kind to yourself... is what **helps you get back up**."', '요지는 글 전체를 한 문장으로 줄인 것이에요. 연구 결과(Studies show) 뒤에 핵심이 자주 와요.']),
    it('요지', 'Some people think that recycling is all we need to do to protect the environment. Of course, recycling is helpful. However, recycling a plastic bottle still requires energy, water, and transportation, and much of what we put in recycling bins is never actually recycled. A better approach is to reduce the amount of waste we create in the first place. Bringing your own bottle, refusing unnecessary packaging, and repairing things instead of replacing them prevent waste before it exists. In other words, the best waste is the waste that is never made.',
      '다음 글의 요지로 가장 적절한 것은?', ['재활용보다 쓰레기를 처음부터 줄이는 것이 더 중요하다.', '재활용은 환경에 전혀 도움이 되지 않는다.', '플라스틱병은 모두 재활용해야 한다.', '물건이 고장 나면 바로 새것을 사야 한다.', '쓰레기 운반에는 많은 물이 필요하다.'],
      ['"A better approach is to **reduce** the amount of waste... the best waste is the waste that is **never made**."', '"Of course ~. However ~" 구조: However 뒤가 필자의 진짜 생각이에요. [[2]]처럼 지나친 선택지는 오답!']),
    it('목적', 'Dear Mr. Kim,\nI am writing about the science camp that my son, Junho, signed up for. The camp is scheduled for July 22 to 24. Unfortunately, our family has to attend my sister\'s wedding in Busan on July 23, which we did not know about when we registered. Junho is very disappointed, as he was looking forward to the camp. I was wondering if it would be possible to move him to the second session in August. If that is not possible, I would like to cancel his registration and receive a refund. Thank you for your understanding.\nBest regards,\nSujin Park',
      '다음 글의 목적으로 가장 적절한 것은?', ['과학 캠프 일정 변경 가능 여부를 문의하려고', '과학 캠프 신청 방법을 안내하려고', '결혼식 초대 사실을 알리려고', '캠프 프로그램 내용을 칭찬하려고', '캠프 참가비 인상에 항의하려고'],
      ['"I was wondering if it would be possible to **move him to the second session**" → 일정 변경 문의', 'I was wondering if ~ = 정중한 요청·문의 표현']),
    it('주장', 'Schools often ban smartphones completely, hoping students will focus better. But phones are not going away, and students will use them for the rest of their lives. Simply taking them away does not teach students how to manage them. Instead, schools should teach digital self-control: how to turn off notifications, how to notice when an app is designed to keep us scrolling, and how to set limits on screen time. Students who learn these skills will be better prepared for a world full of screens than students who were only told "no."',
      '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?', ['학교는 스마트폰을 금지하기보다 스스로 조절하는 법을 가르쳐야 한다.', '학교에서 스마트폰을 완전히 금지해야 한다.', '학생들은 하루 종일 스마트폰을 써도 된다.', '앱 개발자들은 알림 기능을 없애야 한다.', '교사는 학생보다 스마트폰을 적게 써야 한다.'],
      ['"Instead, schools **should teach digital self-control**"', 'Instead 뒤 should 문장 = 주장']),
  ];
  /* R2 주제·제목 */
  const R2 = [
    it('주제', 'In many cities, trees are planted along streets mainly for their beauty. But urban trees do much more than look nice. Their leaves absorb pollution and dust from the air. Their shade can lower street temperatures by several degrees in summer, reducing the energy needed for air conditioning. Their roots soak up rainwater, which helps prevent flooding. Some studies even suggest that people who live near more trees report less stress. In short, city trees are not decorations; they are working parts of the city.',
      '다음 글의 주제로 가장 적절한 것은?', ['various benefits that trees provide to cities', 'the best types of trees for city streets', 'why trees should be removed from roads', 'the history of planting trees in cities', 'how to reduce stress through exercise'],
      ['공기 정화, 그늘, 홍수 예방, 스트레스 감소 → 도시 나무의 **다양한 이점**', '"In short, ~" 문장이 주제를 정리해 줘요.']),
    it('제목', 'Before the invention of clocks, people measured time by the sun, and every town had its own local time. This was not a problem until railroads appeared in the nineteenth century. Trains traveled so fast between towns that schedules became confusing: a train leaving one town at noon might arrive in another town where it was a different "noon." To solve this problem, railroad companies divided countries into time zones, and in 1884 an international conference set up a worldwide system based on Greenwich, England. In this way, trains changed not only how far we could travel but also how we measure time.',
      '다음 글의 제목으로 가장 적절한 것은?', ['How Trains Changed the Way We Tell Time', 'The Fastest Trains in History', 'Why Clocks Were Invented', 'Life in a Small English Town', 'The Problem with Modern Time Zones'],
      ['기차 → 시간대(time zone) 도입 → 시간 측정 방식의 변화', '제목은 주제를 **흥미롭게 압축**한 것이에요. 마지막 문장 "trains changed... how we measure time"']),
    it('주제', 'When you learn a new word, you may forget it within a few days. However, if you review it right before you are about to forget it, the memory becomes stronger and lasts longer. Each time you review, you can wait a little longer before the next review: one day, then three days, then a week, then a month. This method, called spaced repetition, is much more effective than studying the same word ten times in one night. Many language-learning apps are designed around this principle.',
      '다음 글의 주제로 가장 적절한 것은?', ['the effectiveness of reviewing at increasing intervals', 'the reasons people forget new words', 'the dangers of studying late at night', 'the history of language-learning apps', 'the best words to learn first'],
      ['간격을 늘려 가며 복습하는 **간격 반복**의 효과', '이 앱의 "복습" 기능도 같은 원리로 만들었어요!']),
    it('제목', 'Octopuses have no bones, yet they are among the smartest animals in the sea. They can open jars to get food, escape from tanks through tiny holes, and use coconut shells as portable shelters. Even more surprising, about two-thirds of their neurons are not in their brain but in their eight arms. This means each arm can taste, touch, and even make simple decisions on its own. Scientists study octopuses to understand how intelligence can develop in a body very different from ours.',
      '다음 글의 제목으로 가장 적절한 것은?', ['A Different Kind of Genius: The Clever Octopus', 'How to Keep an Octopus as a Pet', 'Why Octopuses Have No Bones', 'Coconuts: Food for Sea Animals', 'The Dangers of Deep-Sea Fishing'],
      ['병 열기, 탈출, 도구 사용, 팔에 있는 뉴런 → 우리와 **다른 방식의 지능**', '[[2]][[4]][[5]]는 글에 없거나 일부만 다뤄요.']),
    it('주제', 'Advertisers know that people trust other people more than they trust companies. That is why so many ads feature ordinary customers saying how much they love a product. Online, this effect is even stronger: star ratings and reviews strongly influence what we buy. However, some companies pay for fake reviews or hide negative ones. Consumers, therefore, need to read reviews critically, checking whether they sound natural, whether they give specific details, and whether many of them were posted at the same time.',
      '다음 글의 주제로 가장 적절한 것은?', ['the influence of reviews and the need to read them critically', 'the best ways to write a product review', 'why companies should stop advertising', 'how star ratings are calculated', 'the history of online shopping'],
      ['후기의 강한 영향력 + 가짜 후기 → **비판적으로 읽어야** 함', '앞에서 배운 **사회적 증거**와 이어지는 내용이에요.']),
    it('제목', 'A study once asked people to solve a difficult puzzle. Some were told that the puzzle measured their intelligence, while others were told it was simply a game. Those who thought they were being judged felt more pressure and solved fewer puzzles. Those who thought they were playing stayed relaxed, explored more possibilities, and found more solutions. The lesson is clear: when we treat a challenge as play rather than a test, our minds become more flexible and creative.',
      '다음 글의 제목으로 가장 적절한 것은?', ['Play, Not Pressure, Opens the Mind', 'Intelligence Tests Are Always Accurate', 'Why Puzzles Are Too Difficult', 'Games Waste Valuable Time', 'How to Win Every Competition'],
      ['평가받는다고 느낌 → 압박, 놀이로 여김 → 유연·창의 → "놀이가 마음을 연다"']),
  ];
  /* R3 내용 일치·불일치 */
  const R3 = [
    it('내용 불일치', 'Marie Curie was born in Warsaw, Poland, in 1867. At that time, women were not allowed to attend university in Poland, so she moved to Paris to study physics and mathematics. There she met Pierre Curie, and together they discovered two new elements, polonium and radium. In 1903, she became the first woman to win a Nobel Prize, sharing the prize in physics. In 1911, she won a second Nobel Prize, this time in chemistry, making her the first person to win Nobel Prizes in two different sciences. She died in 1934 from an illness probably caused by long exposure to radiation.',
      'Marie Curie에 관한 다음 글의 내용과 일치하지 **않는** 것은?', ['폴란드의 대학에서 물리학을 공부했다.', '1867년 바르샤바에서 태어났다.', '남편과 함께 두 가지 새로운 원소를 발견했다.', '노벨상을 받은 최초의 여성이다.', '서로 다른 두 과학 분야에서 노벨상을 받았다.'],
      ['"women were not allowed to attend university in Poland, so she moved to **Paris**"', '내용 일치는 선택지 순서가 글의 순서와 같아요. 하나씩 대조하세요.']),
    it('안내문', 'Riverside Library Summer Reading Challenge\nJoin our reading challenge and win prizes!\n• Who: Students aged 12 to 18\n• When: July 1 – August 15\n• How: Read at least 5 books and write a short review of each on our website.\n• Prizes: Everyone who completes the challenge gets a free tote bag. Three winners will be chosen by lottery to receive a 50,000-won bookstore gift card.\n• Registration is free. Sign up at the front desk or on our website.\n※ E-books and audiobooks also count.',
      'Riverside Library Summer Reading Challenge에 관한 다음 안내문의 내용과 일치하는 것은?', ['전자책과 오디오북도 읽은 책으로 인정된다.', '12세 미만 어린이도 참가할 수 있다.', '책 3권을 읽으면 도전을 완료한다.', '참가자 전원에게 상품권을 준다.', '등록은 도서관 안내 데스크에서만 할 수 있다.'],
      ['"※ E-books and audiobooks also count."', '② 12~18세 ③ 5권 이상 ④ 전원은 가방, 상품권은 추첨 3명 ⑤ 웹사이트도 가능']),
    it('내용 불일치', 'The giant panda lives in the mountain forests of central China. Although it belongs to the bear family, about 99 percent of its diet is bamboo. Because bamboo is low in nutrition, a panda must eat for up to 14 hours a day, consuming as much as 12 to 38 kilograms. Pandas have a special wrist bone that works like a thumb, helping them hold bamboo stems. Female pandas usually give birth to one or two cubs, which weigh only about 100 grams at birth. Thanks to conservation efforts, the panda was moved from "endangered" to "vulnerable" in 2016.',
      'giant panda에 관한 다음 글의 내용과 일치하지 **않는** 것은?', ['영양가가 높은 대나무를 조금만 먹는다.', '중국 중부의 산림에 산다.', '곰과에 속한다.', '엄지처럼 쓰이는 손목뼈가 있다.', '2016년에 멸종 위기 등급이 낮아졌다.'],
      ['"bamboo is **low** in nutrition, a panda must eat for up to **14 hours** a day"']),
    it('안내문', 'Hanbit High School Science Fair\nShow your creativity and scientific thinking!\n• Date: Friday, October 11, 1 p.m. – 5 p.m.\n• Place: School Gymnasium\n• Participants: Teams of 2 to 4 students\n• Submission: Send your project plan by email by September 27.\n• Judging: Projects will be judged on creativity, scientific method, and presentation.\n• Awards: Gold, silver, and bronze prizes will be given in each grade.\n※ Each team must prepare a poster. Electricity will be provided for teams that need it.',
      'Hanbit High School Science Fair에 관한 다음 안내문의 내용과 일치하지 **않는** 것은?', ['혼자서도 참가할 수 있다.', '체육관에서 열린다.', '계획서는 이메일로 제출한다.', '창의성도 심사 기준에 포함된다.', '각 팀은 포스터를 준비해야 한다.'],
      ['"Teams of **2 to 4** students" → 혼자서는 참가할 수 없어요.']),
    it('내용 일치', 'Ludwig van Beethoven was born in Bonn, Germany, in 1770. His father, a singer, pushed him hard to become a child star like Mozart. At 21, Beethoven moved to Vienna, where he quickly became known as a brilliant pianist. In his late twenties, he began to lose his hearing, which made him consider giving up. However, he chose to keep composing, and many of his greatest works, including his Ninth Symphony, were written when he was almost completely deaf. He never married and died in Vienna in 1827.',
      'Beethoven에 관한 다음 글의 내용과 일치하는 것은?', ['청력을 거의 잃은 뒤에도 교향곡 제9번을 작곡했다.', '오스트리아 빈에서 태어났다.', '아버지는 그가 음악을 하는 것을 반대했다.', '20대 후반에 작곡을 그만두었다.', '결혼하여 빈에서 가족과 살았다.'],
      ['"many of his greatest works, including his **Ninth Symphony**, were written when he was **almost completely deaf**"', '교양 지문 「베토벤과 「환희의 송가」」와 이어져요.']),
    it('안내문', 'City Marathon Volunteer Program\nWe need 200 volunteers for the City Marathon on Sunday, April 6!\n• Tasks: Handing out water, guiding runners, cleaning up after the race\n• Time: 6:00 a.m. – 1:00 p.m.\n• Requirements: Must be 15 years or older. Volunteers under 18 need a parent\'s permission form.\n• Benefits: Free T-shirt, lunch, and a certificate for 7 volunteer hours\n• Apply online by March 20. No experience necessary!',
      'City Marathon Volunteer Program에 관한 다음 안내문의 내용과 일치하는 것은?', ['18세 미만은 보호자 동의서가 필요하다.', '자원봉사자 100명을 모집한다.', '마라톤은 토요일에 열린다.', '봉사 경험이 있어야 지원할 수 있다.', '점심은 각자 준비해야 한다.'],
      ['"Volunteers **under 18** need a **parent\'s permission form**."', '[[2]] 200명 [[3]] 일요일 [[4]] 경험 불필요 [[5]] 점심 제공']),
  ];
  /* R4 빈칸 추론 */
  const R4 = [
    it('빈칸', 'Many people think that creative ideas come from a sudden flash of genius. But studies of inventors and artists show a different picture. Thomas Edison tested thousands of materials before finding one that worked for his light bulb. Picasso produced tens of thousands of works in his lifetime, and most of them are not famous. The great ideas we remember were chosen from a huge pile of ordinary ones. In other words, creativity is often a matter of ________.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['quantity', 'luck', 'talent', 'silence', 'speed'],
      ['수천 번의 실험, 수만 점의 작품 → 많이 만들어 그중에서 고른다 = **양(quantity)**', '빈칸 앞 "In other words"는 앞 내용을 다시 정리하라는 신호예요.']),
    it('빈칸', 'When people are asked how much they would pay for a mug, they might say 5 dollars. But if they are first given the mug and then asked how much they would sell it for, they often ask for 10 dollars or more. Nothing about the mug has changed; only the fact that it now belongs to them. Economists call this the endowment effect. It shows that people tend to ________ simply because they own them.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['value things more highly', 'forget about things', 'want to share things', 'repair things carefully', 'replace things quickly'],
      ['사는 값 5달러 < 파는 값 10달러 → 가지고 있다는 이유만으로 **더 높게 평가**(보유 효과)']),
    it('빈칸', 'In a famous experiment, two groups of people were asked to remember a list of words. The first group simply read the words several times. The second group was asked to think about how each word related to their own lives. Later, the second group remembered far more words. Information becomes easier to remember when we ________. That is why connecting a new fact to a personal experience is one of the best ways to study.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['link it to ourselves', 'read it many times', 'study it quickly', 'write it in a list', 'learn it with friends'],
      ['단어를 **자기 삶과 연결**한 집단이 더 많이 기억 → 자기 참조 효과', '빈칸 뒤 "connecting a new fact to a personal experience"가 결정적 단서']),
    it('빈칸', 'Penguins live in groups of thousands, and parents leave their chicks to find food in the sea. When they return, how do they find their own chick among so many that look almost exactly alike? The answer is sound. Each chick has a unique call, and parents can recognize it even in a noisy crowd. In a world where everyone looks the same, penguins rely on ________ rather than appearance.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['their voices', 'their colors', 'their size', 'their smell', 'their speed'],
      ['"The answer is **sound**. Each chick has a unique **call**" → 생김새 대신 **목소리**']),
    it('빈칸', 'A shop owner noticed that customers rarely bought the expensive coffee machine on her shelf. Instead of removing it, she placed an even more expensive machine next to it. Suddenly, sales of the first machine increased. Next to the new, very expensive one, the original machine looked reasonable. This shows that we often judge prices not by their actual value but by ________.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['comparing them with other options', 'asking our friends for advice', 'checking the quality carefully', 'reading online reviews', 'thinking about our budget'],
      ['더 비싼 제품 옆에서 원래 제품이 **상대적으로** 싸 보임 → 비교로 판단(미끼 효과)']),
    it('빈칸', 'Some trees in a forest are connected underground by a network of fungi. Through this network, older, larger trees can send sugar and nutrients to young trees growing in the shade, where they cannot get enough sunlight. Trees can even send chemical warning signals when insects attack. Scientists once viewed the forest as a place where each tree competes for light and water. Now they are discovering that a forest is also ________.',
      '다음 빈칸에 들어갈 말로 가장 적절한 것은?', ['a community that cooperates', 'a place without competition', 'a dangerous place for insects', 'a group of identical trees', 'a home only for old trees'],
      ['양분 나누기, 경고 신호 보내기 → 경쟁만이 아니라 **협력하는 공동체**', '"once viewed... Now discovering" = 과거 관점 vs 새 관점 대조']),
  ];
  /* R5 흐름과 무관한 문장 */
  const R5 = [
    it('무관한 문장', 'Sleep is essential for teenagers\' health and learning. ① During sleep, the brain organizes the information learned during the day. ② Teenagers who do not get enough sleep often have trouble concentrating in class. ③ Lack of sleep can also make them more irritable and anxious. ④ Some animals, such as dolphins, sleep with only half of their brain at a time. ⑤ For these reasons, experts recommend that teenagers sleep eight to ten hours a night.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('④'),
      ['글의 흐름: 청소년 수면의 중요성(학습·집중·감정) → 권장 수면 시간', '④ 돌고래의 반쪽 뇌 수면은 청소년과 관계없는 이야기예요.']),
    it('무관한 문장', 'Volunteering benefits not only the people who receive help but also the volunteers themselves. ① Helping others gives volunteers a sense of purpose and satisfaction. ② Volunteers also develop skills such as teamwork and communication. ③ Many volunteer organizations were founded in the twentieth century. ④ In addition, volunteering allows people to meet others with similar interests. ⑤ Some studies even show that volunteers tend to live longer and healthier lives.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('③'),
      ['주제: 봉사가 **봉사자 자신에게** 주는 이점', '③ 봉사 단체가 언제 생겼는지는 이점과 관계없어요.']),
    it('무관한 문장', 'Colors can affect how we feel and behave. ① Red is often linked to energy and excitement, which is why many fast-food restaurants use it. ② Blue tends to make people feel calm, so it is popular in bedrooms and offices. ③ Green reminds people of nature and can reduce stress. ④ The colors of a rainbow are caused by light bending through water drops. ⑤ Designers carefully choose colors to create the mood they want.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('④'),
      ['주제: 색이 **감정과 행동**에 주는 영향', '④ 무지개가 생기는 원리는 과학 설명으로 흐름에서 벗어나요.']),
    it('무관한 문장', 'Reading fiction can make people more empathetic. ① When we read a novel, we see the world through the eyes of characters different from us. ② This practice helps us understand other people\'s thoughts and feelings in real life. ③ Studies have found that frequent fiction readers score higher on tests of empathy. ④ Paper books are heavier than e-books, so many travelers prefer e-readers. ⑤ In this way, stories train us to care about others.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('④'),
      ['주제: 소설 읽기 → **공감 능력** 향상', '④ 종이책과 전자책의 무게 비교는 관계없어요.']),
    it('무관한 문장', 'Bees play a vital role in producing the food we eat. ① As bees move from flower to flower, they carry pollen that allows plants to produce fruits and seeds. ② About one-third of the food crops humans eat depend on such pollinators. ③ Honey has been used as a medicine for thousands of years. ④ However, bee populations have been falling because of pesticides and habitat loss. ⑤ Protecting bees, therefore, is essential for our food supply.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('③'),
      ['흐름: 꽃가루받이 → 식량의 1/3 → 벌 감소 → 보호 필요', '③ 꿀의 약효는 **식량 생산**이라는 흐름과 관계없어요. 소재(벌)가 같아도 **주제**가 다르면 무관한 문장이에요.']),
    it('무관한 문장', 'Laughter is more than a reaction to something funny. ① It is a social signal that helps people bond with each other. ② We are about thirty times more likely to laugh when we are with others than when we are alone. ③ Sharing laughter builds trust and makes groups feel closer. ④ Comedians often practice their jokes in front of small audiences before big shows. ⑤ In this sense, laughter works like a kind of social glue.',
      '다음 글에서 전체 흐름과 관계 없는 문장은?', C5('④'),
      ['주제: 웃음 = 사람을 잇는 **사회적 신호**', '④ 코미디언의 연습 방법은 웃음의 사회적 기능과 관계없어요.']),
  ];
  /* R6 글의 순서 */
  const R6 = [
    it('글의 순서', 'In 1928, Alexander Fleming returned from a vacation to find that one of his bacteria dishes had been contaminated by mold.\n\n(A) He realized that the mold was producing a substance that killed bacteria. He named this substance penicillin.\n(B) Normally, a scientist would simply throw such a dish away. But Fleming noticed something strange: around the mold, the bacteria had disappeared.\n(C) More than a decade later, other scientists found a way to produce penicillin in large amounts, and it went on to save millions of lives.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(A)-(C)'),
      ['곰팡이 오염 → (B) 보통은 버리지만 이상한 점 발견 → (A) 세균을 죽이는 물질 = 페니실린 → (C) 10여 년 뒤 대량 생산', '**such a dish**(B)가 주어진 글의 접시를, **this substance**(A)가 앞의 물질을 가리켜요. 지시어가 순서의 열쇠!']),
    it('글의 순서', 'Imagine you want to build a habit of exercising every day.\n\n(A) Once the habit is firmly in place, you can slowly increase the amount. Small steps repeated daily eventually lead to big changes.\n(B) Most people start with an ambitious goal, such as running five kilometers every morning. However, such goals are hard to keep, and they quickly give up.\n(C) A better strategy is to start with something so easy that you cannot fail, like doing just two push-ups. The point is not the exercise itself but making it automatic.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(C)-(A)'),
      ['(B) 대부분은 큰 목표로 시작 → 실패 → (C) **A better strategy**: 아주 쉽게 시작 → (A) **Once the habit is in place**, 양을 늘림']),
    it('글의 순서', 'Honeybees face a difficult problem every winter: how to stay warm without any heat source.\n\n(A) The bees on the outside of the cluster act as insulation. Over time, they trade places with those inside so that no bee gets too cold.\n(B) Their solution is to gather in a tight ball, called a cluster, around the queen.\n(C) Inside this cluster, bees shiver their flight muscles without moving their wings, producing heat that keeps the center warm.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(C)-(A)'),
      ['문제 → (B) 해결: 뭉친 공(cluster) → (C) **this cluster** 안에서 떨며 열 생산 → (A) 바깥 벌은 단열, 자리 교대']),
    it('글의 순서', 'Many people think that the Great Wall of China can be seen from space with the naked eye.\n\n(A) This is because the wall, though very long, is quite narrow, and its color is similar to the land around it.\n(B) In fact, astronauts have reported that it is extremely difficult, if not impossible, to see the wall from orbit without a camera.\n(C) This example reminds us that even widely repeated "facts" should be checked before we believe them.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(A)-(C)'),
      ['통념 → (B) **In fact**, 실제로는 보기 어렵다 → (A) **This is because** 이유 → (C) **This example** 교훈']),
    it('글의 순서', 'When a company launches a new product, it must decide on a price.\n\n(A) On the other hand, a low price may attract many customers quickly, but it can make the product seem cheap.\n(B) A high price can make the product look premium and bring in more money per sale. However, fewer people may be able to afford it.\n(C) Therefore, companies carefully study their target customers before choosing between these two strategies.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(A)-(C)'),
      ['(B) 높은 가격의 장단점 → (A) **On the other hand**, 낮은 가격 → (C) **these two strategies** 정리']),
    it('글의 순서', 'For centuries, sailors feared a disease called scurvy, which caused bleeding gums and extreme weakness on long voyages.\n\n(A) Later research revealed the reason: citrus fruits contain vitamin C, which the human body cannot produce on its own.\n(B) In 1747, a Scottish doctor named James Lind tested different treatments on sick sailors and found that those who ate oranges and lemons recovered quickly.\n(C) Today, we know that a lack of this vitamin is the true cause of scurvy.',
      '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?', ORD('(B)-(A)-(C)'),
      ['괴혈병 → (B) 1747년 린드의 실험: 오렌지·레몬 → (A) **Later** 이유: 비타민 C → (C) **this vitamin**이 진짜 원인', '시간 표현(1747, Later, Today)도 순서의 단서예요.']),
  ];
  /* R7 주어진 문장 넣기 */
  const R7 = [
    it('문장 넣기', 'Given sentence: However, the opposite turned out to be true.\n\nIn the 1990s, some people worried that the internet would make libraries unnecessary. ( ① ) If everyone could find information online, why would anyone visit a library? ( ② ) Many libraries now have more visitors than ever. ( ③ ) They offer free internet access, study spaces, and classes on everything from coding to cooking. ( ④ ) In many communities, the library has become a center for learning and meeting people. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('②'),
      ['② 앞: 도서관이 필요 없어질 것이라는 걱정 → **However, 반대가 사실** → ② 뒤: 방문객이 더 많아짐', '주어진 문장의 **However**는 앞뒤 내용이 반대로 바뀌는 지점을 찾으라는 신호예요.']),
    it('문장 넣기', 'Given sentence: As a result, they often eat more than they need.\n\nMany people eat while watching TV or looking at their phones. ( ① ) This habit may seem harmless, but it can affect how much we eat. ( ② ) When our attention is on a screen, we do not notice the signals our body sends when it is full. ( ③ ) Researchers suggest putting away devices during meals. ( ④ ) Eating slowly and paying attention to the taste of food helps us stop at the right time. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('③'),
      ['③ 앞: 화면에 집중하면 배부름 신호를 알아차리지 못함 → **As a result**, 필요보다 많이 먹음 → ③ 뒤: 해결책', '**As a result**는 원인 바로 뒤에 와요.']),
    it('문장 넣기', 'Given sentence: This is why they are called "living fossils."\n\nCoelacanths are large fish that were once thought to have died out about 66 million years ago. ( ① ) Scientists knew them only from fossils. ( ② ) Then, in 1938, a fisherman in South Africa caught a living one. ( ③ ) Surprisingly, it looked almost exactly like its ancient ancestors in the fossils. ( ④ ) Since then, more coelacanths have been found in the deep waters of the Indian Ocean. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('④'),
      ['④ 앞: 화석 속 조상과 거의 똑같이 생김 → **This is why** "살아 있는 화석"', '**This**가 가리키는 내용 바로 뒤에 넣어요.']),
    it('문장 넣기', 'Given sentence: For example, the word "sandwich" comes from the Earl of Sandwich, who liked to eat meat between two slices of bread.\n\nMany English words have interesting origins. ( ① ) Some words come from the names of people. ( ② ) Other words are borrowed from different languages. ( ③ ) "Ketchup," for instance, may come from a word in a southern Chinese language. ( ④ ) Learning where words come from can make vocabulary easier to remember. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('②'),
      ['② 앞: 사람 이름에서 온 단어 → **For example**, 샌드위치 백작 → ② 뒤: 다른 언어에서 온 단어', '예시(For example)는 일반 진술 바로 뒤에 와요.']),
    it('문장 넣기', 'Given sentence: But this convenience comes at a cost.\n\nFast fashion brands produce new clothing styles every few weeks at very low prices. ( ① ) Shoppers can buy trendy clothes cheaply and often. ( ② ) Making clothes uses huge amounts of water and energy, and many cheap items are thrown away after being worn only a few times. ( ③ ) Workers in some factories are also paid very little. ( ④ ) Buying fewer, better-quality clothes is one way to reduce these problems. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('②'),
      ['② 앞: 싸고 자주 살 수 있는 장점(convenience) → **But** 대가가 있다 → ② 뒤: 환경·노동 문제']),
    it('문장 넣기', 'Given sentence: Instead, they glow because of a chemical reaction inside their bodies.\n\nOn summer nights, fireflies light up the darkness with tiny flashes. ( ① ) Their light is not produced by heat, like a light bulb. ( ② ) This reaction is so efficient that almost all of the energy becomes light, with very little lost as heat. ( ③ ) Fireflies use their flashes to attract mates, and each species has its own pattern. ( ④ ) Scientists study this "cold light" to design better lighting technology. ( ⑤ )',
      '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?', C5('②'),
      ['② 앞: 열로 빛나는 게 **아니다** → **Instead**, 화학 반응 → ② 뒤: **This reaction**', 'not A → Instead B, 그리고 뒤의 This reaction이 B를 가리켜요.']),
  ];
  /* R8 요약문 완성 */
  const R8 = [
    it('요약문', 'Researchers gave two groups of students the same math problems. Before starting, the first group was told that intelligence is fixed and cannot change. The second group was told that the brain is like a muscle that grows stronger with effort. When the problems became difficult, students in the first group gave up quickly, believing they simply were not smart enough. Students in the second group kept trying and improved more over time.\n\n→ Students who believed that intelligence could (A)________ showed more (B)________ when facing challenges.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['grow – persistence', 'grow – fear', 'disappear – persistence', 'remain – patience', 'remain – fear'],
      ['지능이 **자란다(grow)**고 믿은 집단 → 계속 노력함 = **끈기(persistence)**', '성장 마인드셋(드웩)으로 알려진 연구예요.']),
    it('요약문', 'In one experiment, people were offered free samples of jam at a grocery store. On some days, the table displayed 24 types of jam; on other days, only 6. The larger display attracted more visitors, but people who saw only 6 choices were about ten times more likely to actually buy a jar. With too many options, shoppers felt overwhelmed and often left without deciding.\n\n→ Although a wide (A)________ of choices draws attention, it can make people less likely to (B)________.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['variety – decide', 'variety – visit', 'lack – decide', 'lack – complain', 'price – visit'],
      ['선택지가 **많으면(variety)** 관심은 끌지만 **결정(decide)**은 줄어요. = 선택의 역설']),
    it('요약문', 'A town installed speed cameras on a busy road, and accidents dropped. However, when researchers looked closer, they found that drivers slowed down only near the cameras and sped up again right after passing them. Another town tried a different approach: it narrowed the road and planted trees along it. Drivers naturally slowed down along the entire road, because the narrow, green street simply felt like a place to drive slowly.\n\n→ Changing the (A)________ of a road can influence driver behavior more (B)________ than monitoring drivers.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['design – consistently', 'design – rarely', 'color – briefly', 'speed limit – rarely', 'speed limit – consistently'],
      ['도로 **설계(design)**를 바꾸면 도로 전체에서 **꾸준히(consistently)** 속도가 줄어요. 카메라는 그 앞에서만!', '교양 지문 「넛지」, 「깨진 유리창 이론」의 **환경 설계**와 이어져요.']),
    it('요약문', 'When people watch a sports game in a crowded stadium, they cheer louder and feel more excited than when they watch the same game alone at home. Being surrounded by others who share their emotions seems to strengthen those emotions. Researchers call this emotional contagion. It also works with negative feelings: in a nervous crowd, people tend to feel more anxious.\n\n→ Emotions tend to become (A)________ when they are (B)________ with others.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['stronger – shared', 'stronger – hidden', 'weaker – shared', 'weaker – compared', 'calmer – hidden'],
      ['함께 나누면(shared) 감정이 더 강해짐(stronger) = 감정 전염']),
    it('요약문', 'In a study, students were asked either to type their lecture notes on laptops or to write them by hand. The laptop group wrote down much more, often copying the lecture word for word. However, on tests a week later, the handwriting group performed better. Because they could not write everything, they had to listen carefully, choose the key ideas, and put them in their own words.\n\n→ Taking notes by hand, which requires (A)________ information, leads to (B)________ understanding than typing.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['summarizing – deeper', 'summarizing – weaker', 'copying – deeper', 'copying – faster', 'ignoring – weaker'],
      ['손으로 쓰면 다 못 적으니 **요약(summarizing)** → 더 **깊은(deeper)** 이해']),
    it('요약문', 'Hummingbirds beat their wings up to 80 times per second and have the highest metabolism of any bird. To survive, they must eat almost constantly during the day. At night, when they cannot feed, they enter a sleep-like state called torpor. Their body temperature drops sharply and their heart rate slows dramatically, reducing their energy use by up to 95 percent. In the morning, they warm up and return to their busy lives.\n\n→ To survive periods without food, hummingbirds (A)________ their energy use by entering a state of (B)________ at night.',
      '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?', ['reduce – torpor', 'reduce – excitement', 'increase – torpor', 'increase – flight', 'share – excitement'],
      ['밤에 먹지 못함 → **torpor** 상태 → 에너지 사용 95%까지 **감소(reduce)**']),
  ];
  const T = a => [[a[0], a[1]], [a[2], a[3]], [a[4]], [a[5]]];
  KIT.unit('ce2-read', '독해 · 유형별 독해', { R: '고1 모의고사·학교 시험 독해 유형' }, [
    { id: 'R1', line: 'R', name: '글의 목적·주장·요지', key: '목적은 편지의 "그래서 무엇을 요청하나", 주장은 should·must·명령문, 요지는 글 전체를 한 문장으로. However 뒤가 진짜 생각이에요.', tiers: T(R1) },
    { id: 'R2', line: 'R', name: '주제·제목', key: '주제는 글의 중심 화제 + 핵심 내용, 제목은 그것을 흥미롭게 압축한 말이에요. 일부만 다루거나 너무 넓은 선택지는 오답이에요.', tiers: T(R2) },
    { id: 'R3', line: 'R', name: '내용 일치·불일치(안내문)', key: '선택지 순서가 글의 순서와 같아요. 숫자·날짜·조건(only, must, free)을 하나씩 대조해요.', tiers: T(R3) },
    { id: 'R4', line: 'R', name: '빈칸 추론', key: '빈칸 문장은 글의 핵심이에요. 앞뒤 단서(In other words, That is why, 대조 표현)와 반복되는 내용을 찾아 빈칸에 넣어 봐요.', tiers: T(R4) },
    { id: 'R5', line: 'R', name: '흐름과 무관한 문장', key: '첫 문장에서 주제를 잡고, 소재는 같아도 주제에서 벗어난 문장을 찾아요.', tiers: T(R5) },
    { id: 'R6', line: 'R', name: '글의 순서', key: '지시어(this, such, these), 연결어(However, Therefore, On the other hand), 시간 표현이 순서의 열쇠예요.', tiers: T(R6) },
    { id: 'R7', line: 'R', name: '주어진 문장 넣기', key: '주어진 문장의 연결어·지시어를 보고, 앞뒤 흐름이 끊기는 곳(논리의 빈틈)을 찾아요.', tiers: T(R7) },
    { id: 'R8', line: 'R', name: '요약문 완성', key: '요약문을 먼저 읽고 무엇을 찾을지 정한 뒤, 글의 핵심어를 같은 뜻의 다른 말(paraphrase)로 바꾼 선택지를 골라요.', tiers: T(R8) }
  ]);
  const W = s => '**왜 그럴까?** ' + s;
  root.READ = root.READ || {}; root.MEMO = root.MEMO || {};
  root.READ['ce2-read'] = {
    R1: ['**목적**: 편지·이메일·안내문을 왜 썼는지. 앞부분은 상황 설명, 뒤쪽에 "I am writing to ~, I would like to ~, I was wondering if ~, Please ~"로 진짜 목적이 나와요.',
      '**주장**: 필자가 독자에게 바라는 행동이나 생각. should, must, need to, 명령문, It is important to ~ 문장을 찾아요.',
      '**요지**: 글 전체의 핵심 내용을 한 문장으로 정리한 것. "Of course ~. However ~" 구조라면 However 뒤가 요지예요.',
      W('필자는 독자의 동의를 얻으려고 **흔한 생각(통념)을 먼저 소개하고 반박**하는 경우가 많아요. 그래서 첫 문장만 보고 고르면 함정에 빠져요.')],
    R2: ['**주제**: "무엇에 대해(화제) + 어떻다(핵심)". 영어 선택지는 보통 명사구예요(the effects of ~, ways to ~, the importance of ~).',
      '**제목**: 주제를 흥미롭게 압축한 말. 질문형("Why ~?"), 비유형도 많아요.',
      '오답 유형: ① 글의 **일부만** 다룸 ② 글보다 **너무 넓음** ③ 글에 **없는** 내용 ④ 글과 **반대**',
      W('주제와 제목은 "글 전체를 덮는 우산"이에요. 우산이 너무 작으면 일부만 가리고, 너무 크면 다른 것까지 덮어요.')],
    R3: ['**내용 일치**는 독해력보다 **꼼꼼함** 싸움이에요. 선택지(한국어)를 먼저 읽고, 글에서 해당 부분을 찾아 하나씩 대조해요.',
      '선택지 순서 = 글의 순서. 숫자(나이·날짜·인원), 조건(only, must, free, at least), 예외(※)를 특히 조심해요.',
      W('출제자는 숫자를 바꾸거나(5권 → 3권), 전원/일부를 바꾸거나(everyone → three winners), 장소·주체를 바꿔(Poland → Paris) 오답을 만들어요.')],
    R4: ['**빈칸**은 글의 핵심 자리에 뚫려요. 빈칸이 있는 문장이 곧 주제문인 경우가 많아요.',
      '단서 찾기: ① In other words, In short, That is why 같은 **정리 신호** ② 예시들이 공통으로 말하는 것 ③ but, however, instead 같은 **대조**.',
      '선택지를 빈칸에 넣어 **글 전체와 같은 말**이 되는지 확인해요.',
      W('빈칸 문제는 "글쓴이가 하고 싶은 말을 내가 대신 써 보는" 문제예요. 그래서 예시들을 **한 단어로 묶는 힘**이 필요해요.')],
    R5: ['첫 문장(주제문)을 읽고 **주제**를 한 줄로 정해요.',
      '각 문장이 그 주제를 **뒷받침**하는지 확인해요. 같은 소재(벌, 잠, 색)를 쓰지만 **다른 이야기**를 하는 문장이 정답이에요.',
      W('무관한 문장은 일부러 **같은 단어**를 넣어 자연스러워 보이게 만들어요. 단어가 아니라 **글의 방향**을 봐야 해요.')],
    R6: ['순서 문제의 열쇠 3가지: ① **지시어**(this, these, such, it, they) ② **연결어**(However, Therefore, On the other hand, For example) ③ **시간·논리 순서**(first → later, 문제 → 해결 → 결과).',
      '지시어가 가리키는 대상이 먼저 나와야 해요. "this substance"가 있으면 그 물질이 앞에 나왔는지 확인해요.',
      W('글은 생각이 흐르는 순서대로 쓰여요. 그래서 **문제 → 원인 → 해결 → 교훈** 같은 흐름을 떠올리면 자연스러운 순서가 보여요.')],
    R7: ['주어진 문장의 **연결어(However, As a result, For example, Instead)**와 **지시어(This, These)**를 먼저 봐요.',
      '각 자리의 앞뒤를 읽어 **흐름이 갑자기 끊기는 곳**(논리의 빈틈)을 찾아요. 그 자리에 주어진 문장을 넣으면 앞뒤가 이어져야 해요.',
      W('출제자는 글에서 문장 하나를 빼고 번호를 매겨요. 그래서 문장이 빠진 자리에는 늘 "어? 왜 갑자기?" 하는 **어색함**이 남아요.')],
    R8: ['**요약문을 먼저** 읽고 (A), (B)에 어떤 말이 들어갈지 짐작한 뒤 글을 읽어요.',
      '정답은 글의 낱말을 그대로 쓰지 않고 **같은 뜻의 다른 말(paraphrase)**로 바꾸어요. kept trying → persistence, too many options → variety.',
      W('요약문 문제는 글 전체를 이해했는지 확인하는 **마지막 관문**이에요. 실험 글이라면 "무엇을 바꿨더니(원인) 어떻게 되었나(결과)"를 잡으면 돼요.')]
  };
  root.MEMO['ce2-read'] = {
    R1: ['목적: I am writing to / I would like to / I was wondering if', '주장: should·must·명령문', '!Of course ~. However ~ → However 뒤가 진짜'],
    R2: ['주제 = 화제 + 핵심 (명사구)', '!오답: 일부만 · 너무 넓음 · 없는 내용 · 반대'],
    R3: ['선택지 순서 = 글 순서', '!숫자·전원/일부·장소·조건(only, must, free) 바꿔치기 주의'],
    R4: ['빈칸 문장 = 주제문인 경우 많음', '단서: In other words · That is why · 대조(but, instead)', '!예시들을 한 단어로 묶기'],
    R5: ['첫 문장 → 주제 한 줄', '!같은 소재, 다른 이야기 = 정답'],
    R6: ['지시어(this, such) · 연결어(However, Therefore) · 시간 순서', '!가리키는 대상이 먼저'],
    R7: ['주어진 문장의 연결어·지시어 먼저', '!흐름이 끊기는 곳 = 정답 자리'],
    R8: ['요약문 먼저 읽기', '!정답은 paraphrase (같은 뜻 다른 말)']
  };
  /* 영어 추천 세트에서 쓰도록 ce1-rg에 숨은 역(Y1~Y8)으로 붙여요 */
  const base = root.UNITS && root.UNITS['ce1-rg'], rd = root.UNITS && root.UNITS['ce2-read'];
  if (base && rd) rd.concepts.forEach((c, i) => { const id = 'Y' + (i + 1), cc = Object.assign({}, c, { id, line: 'Y', pre: [], hid: true }); base.concepts.splice(base.concepts.findIndex(x => x.id === 'F'), 0, cc); base.byId[id] = cc; base.pools[id] = rd.pools[c.id];
    if (root.READ['ce2-read'][c.id]) (root.READ['ce1-rg'] = root.READ['ce1-rg'] || {})[id] = root.READ['ce2-read'][c.id];
    if (root.MEMO['ce2-read'][c.id]) (root.MEMO['ce1-rg'] = root.MEMO['ce1-rg'] || {})[id] = root.MEMO['ce2-read'][c.id]; });
})(typeof window !== 'undefined' ? window : globalThis);
