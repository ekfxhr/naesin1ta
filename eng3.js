/* 공통영어1 문법과 독해 — 한 문장 빈칸(A선), 짧은 글 빈칸(B선)
   글 문항: 같은 글로 빈칸마다 한 문항씩 만들어요. */
(function () {
  // 글 하나 → 빈칸 4개짜리 문항 4개. 빈칸 k번 문항이 tiers[k]로 들어가요.
  function passage(kind, text, blanks) {
    return blanks.map((b, k) => {
      const shown = text.replace(/\{(\d)\}/g, (m, d) => (+d === k + 1 ? '**[\u00a0' + d + '\u00a0]**' : '[\u00a0' + d + '\u00a0]'));
      return ['[' + kind + ']\n' + shown + '\n\n빈칸 [ ' + (k + 1) + ' ]에 들어갈 가장 알맞은 것은?', b[0], b[1]];
    });
  }
  function group(list) { const t = [[], [], [], []]; list.forEach(p => p.forEach((it, k) => t[k].push(it))); return t; }

  /* ── B선 글감 ── */
  const MAIL = [
    passage('이메일', 'To: Ms. Jenna Park\nFrom: Daniel Lee, Riverside Library\nSubject: Your library card\n\nDear Ms. Park,\n\nThank you for {1} for a library card. Your new card is ready, and you can pick it up at the front desk. Please bring a photo ID when you come. {2}, you can borrow up to five books at a time. Books must be returned within two weeks. {3}. We look forward to {4} you soon.\n\nSincerely,\nDaniel Lee', [
      [['applying', 'apply', 'applied', 'to apply'], ['전치사 **for** 뒤에는 명사나 **동명사**가 와요 → applying', '해석: 도서관 카드를 **신청해** 주셔서 감사합니다.']],
      [['With this card', 'Although this card', 'Because this card', 'Unless this card'], ['빈칸 뒤가 콤마 후 바로 주절(you can borrow …)이에요. 빈칸 안에는 동사가 없으니 **전치사구**가 와야 해요.', 'Although, Because, Unless는 접속사라 뒤에 주어+동사가 와야 해요.', '해석: **이 카드로** 한 번에 5권까지 빌릴 수 있어요.']],
      [['If you need more time, you can renew them online', 'The library was built in 1985', 'Our café sells fresh sandwiches', 'Ms. Park works at a bank'], ['앞 문장: 책은 2주 안에 반납해야 한다.', '이어지는 말로는 "시간이 더 필요하면 온라인으로 **연장**할 수 있다"가 자연스러워요.', '나머지는 반납 이야기와 관계없는 내용이에요.']],
      [['seeing', 'see', 'seen', 'to be seen'], ['**look forward to**의 to는 **전치사** → 뒤에 동명사', 'look forward to -ing: ~하기를 고대하다', '해석: 곧 **뵙기를** 고대합니다.']]
    ]),
    passage('이메일', 'Dear Mr. Kim,\n\nI am writing to tell you about a change to our science club schedule. Our next meeting {1} on Friday instead of Thursday. The teacher who leads the club has a school event on Thursday. {2}, we will meet in Room 204, not in the science lab, because the lab is being cleaned. Please {3} your notebook and a pencil. {4}.\n\nBest regards,\nSora Han, Club President', [
      [['will be held', 'held', 'has held', 'holds'], ['meeting은 스스로 여는 것이 아니라 **열리는** 것 → 수동태(be + p.p.)', '다음 모임은 앞으로의 일 → **will be held**', '해석: 다음 모임은 목요일 대신 금요일에 **열릴 거예요**.']],
      [['In addition', 'However', 'For example', 'Instead'], ['앞: 날짜가 바뀌었다. 뒤: 장소도 바뀌었다 → 바뀐 점을 **더하는** 말', '**In addition**(게다가, 또한)', 'However는 반대 내용, For example은 예시를 들 때 써요.']],
      [['bring', 'brings', 'brought', 'bringing'], ['Please 뒤에는 **동사원형**(명령문)', '해석: 공책과 연필을 **가져오세요**.']],
      [['If you have any questions, feel free to contact me', 'The lab has many new microscopes', 'Thursday is my favorite day', 'Mr. Kim teaches math at our school'], ['이메일의 마지막 문장 자리예요.', '"궁금한 점이 있으면 연락 주세요"가 이메일을 마무리하는 자연스러운 말이에요.']]
    ]),
    passage('이메일', 'Dear customer,\n\nThank you for your recent order from Green Garden Store. We are sorry to tell you that the blue flower pot you ordered is {1} out of stock. We expect to receive more next week. {2} you would rather not wait, we can send you a green one instead at no extra cost. Please let us know {3} you prefer by replying to this email. {4}.\n\nGreen Garden Store', [
      [['currently', 'current', 'currency', 'more current'], ['be동사와 형용사구(out of stock) 사이에서 꾸미는 말 → **부사**', 'currently: 현재', '해석: 주문하신 화분은 **현재** 품절이에요.']],
      [['If', 'Because of', 'Despite', 'During'], ['빈칸 뒤에 주어+동사(you would rather not wait)가 있는 **절** → 접속사', 'Because of, Despite, During은 전치사라 뒤에 명사가 와요.', '해석: 기다리고 싶지 **않으시면**, 대신 초록색을 보내 드릴 수 있어요.']],
      [['which', 'who', 'whose', 'where'], ['"어느 것을 더 좋아하는지" → 두 가지 중 고르기 → **which**', 'which you prefer: 어느 것을 더 좋아하시는지', 'who는 사람, where는 장소예요.']],
      [['We apologize for any inconvenience', 'Our store opened ten years ago', 'Flowers need water every day', 'Blue is a popular color for cars'], ['품절을 알리는 이메일의 마지막 → **"불편을 드려 죄송합니다"**가 자연스러워요.', '나머지는 글의 목적(주문 변경 안내)과 관계없어요.']]
    ]),
    passage('이메일', 'Hi Minji,\n\nI hope you are doing well. I wanted to thank you for {1} me with my English presentation last week. Your advice was very {2}. Thanks to you, I felt much more confident in front of the class. My teacher even said that my speech was the best one {3} she had heard that day. {4}, I would like to buy you lunch this weekend. Let me know when you are free!\n\nYour friend,\nYuna', [
      [['helping', 'help', 'helped', 'to helping'], ['전치사 **for** 뒤 → 동명사 helping', 'thank you for -ing: ~해 줘서 고마워']],
      [['helpful', 'help', 'helpfully', 'helpfulness'], ['be동사(was) 뒤 보어 자리, very가 꾸미는 말 → **형용사**', 'helpful: 도움이 되는']],
      [['that', 'what', 'who', 'where'], ['선행사 the best one(사물)을 꾸미는 관계대명사, 최상급이 있으면 **that**을 주로 써요.', 'what은 선행사가 없을 때만 써요.', '해석: 그날 들은 것 중 **최고의** 발표']],
      [['To show my thanks', 'Instead of thanks', 'Without your help', 'Before the class'], ['고마움을 표현하려고 점심을 사겠다는 흐름', 'To show my thanks: **고마움을 표현하려고**(to부정사의 목적)', '해석: 고마움의 표시로 이번 주말에 점심을 사고 싶어.']]
    ])
  ];
  const NOTICE = [
    passage('공지', 'Notice to All Students\n\nThe school library will be closed from July 20 to July 25 {1} the installation of new computers. During this time, students can use the study room on the second floor. All books {2} before July 19. Students who return books late will not be able to borrow books for one week. {3}. We thank you for your {4}.\n\nSchool Library Office', [
      [['due to', 'because', 'although', 'so that'], ['빈칸 뒤 the installation of new computers는 **명사구** → 전치사(구)', '**due to** = because of: ~ 때문에', 'because, although, so that은 접속사라 뒤에 절이 와요.']],
      [['must be returned', 'must return', 'returning', 'have returned'], ['책은 반납"되는" 것 → **수동태**', '조동사 + be + p.p. → must be returned', '해석: 모든 책은 7월 19일 전에 **반납되어야 합니다**.']],
      [['The library will reopen with faster computers on July 26', 'The cafeteria menu changes every week', 'Many students like reading comics', 'The second floor has a large window'], ['닫히는 기간(20~25일) 다음에 이어질 정보 → **언제 다시 여는지**', '26일 재개관 안내가 글의 흐름에 맞아요.']],
      [['cooperation', 'cooperate', 'cooperative', 'cooperatively'], ['소유격 your 뒤 → **명사** 자리', 'Thank you for your cooperation: 협조에 감사드립니다']]
    ]),
    passage('안내문', 'City Park Summer Concert\n\nJoin us for a free outdoor concert at City Park on Saturday, August 3. The concert begins at 7 p.m. and will last about two hours. Local bands will perform songs {1} all ages can enjoy. Seats are not provided, so please bring your own blanket or chair. {2}, food trucks will be available near the main gate. In case of rain, the concert {3} to Sunday. {4} information, visit the city website.', [
      [['that', 'what', 'whose', 'who'], ['선행사 songs(사물)를 꾸미는 관계대명사 → **that**(= which)', '뒤 문장에 enjoy의 목적어가 빠져 있어요(목적격).', 'what은 앞에 선행사가 없을 때 써요.']],
      [['Also', 'However', 'Otherwise', 'Therefore'], ['좌석 안내에 이어 **추가 정보**(푸드트럭)를 더해요 → Also(또한)', 'However는 반대, Therefore는 결과, Otherwise는 "그렇지 않으면"']],
      [['will be moved', 'moved', 'is moving', 'had moved'], ['concert는 옮겨"지는" 것 → 수동태', '비가 올 경우의 미래 일 → **will be moved**', '해석: 비가 오면 콘서트는 일요일로 **옮겨집니다**.']],
      [['For more', 'More than', 'Most of', 'Much more'], ['"더 많은 정보를 원하시면" → **For more information**', '안내문 끝에 자주 나오는 표현이에요.']]
    ]),
    passage('공지', 'Attention, Hikers\n\nThe east trail of Green Mountain is temporarily closed. Heavy rain last week {1} part of the path. Workers are now repairing it, and the work is expected to take two weeks. {2}, the west trail remains open. It is a little longer, but it offers beautiful views of the lake. Hikers are asked to stay on marked paths and {3} trash behind. {4}.\n\nGreen Mountain Park Office', [
      [['damaged', 'damages', 'has been damaged', 'damaging'], ['last week(지난주)는 분명한 **과거** 시점 → 과거 시제', '주어 heavy rain이 길을 망가뜨린 것(능동) → **damaged**', '현재완료는 last week과 함께 쓰지 않아요.']],
      [['Meanwhile', 'For example', 'As a result', 'In other words'], ['앞: 동쪽 길은 닫혔다. 뒤: 서쪽 길은 열려 있다 → "**한편**"', 'As a result(결과적으로), In other words(다시 말해)와 구별해요.']],
      [['not to leave', 'not leaving', 'leave not', 'no leave'], ['be asked to + 동사원형 → "~하도록 요청받다"', 'and로 to stay와 나란히 이어져요 → (to) **not** leave … 부정은 not을 to 앞에: **not to leave**', '해석: 쓰레기를 **남기지 않도록** 요청드립니다.']],
      [['We appreciate your understanding', 'The lake is the deepest in the country', 'Hiking boots are on sale this week', 'Workers start at 6 a.m. every day'], ['공지를 마무리하는 말 → "**양해해 주셔서 감사합니다**"', '나머지는 안내 내용과 관계없거나 흐름에 맞지 않아요.']]
    ]),
    passage('안내문', 'Welcome to the Science Museum!\n\nPlease read the following rules before you enter. First, food and drinks are not allowed {1} the exhibition halls. You can eat in the café on the first floor. Second, taking photos is allowed, but please do not use a flash, {2} it can damage some objects. Third, children under 10 must be {3} by an adult. {4}. Thank you, and enjoy your visit!', [
      [['inside', 'during', 'while', 'until'], ['뒤에 장소 명사 the exhibition halls → **장소 전치사** inside', 'during은 기간, while은 접속사, until은 시간의 계속']],
      [['because', 'because of', 'so', 'unless'], ['뒤에 주어+동사(it can damage …)인 절 → 접속사', '플래시를 쓰지 말라는 **이유** → **because**', 'because of는 뒤에 명사가 와요.']],
      [['accompanied', 'accompany', 'accompanying', 'accompanies'], ['must be + **p.p.** → 수동태', '아이들은 어른과 "동행되는" 것 → accompanied', '해석: 10세 미만 어린이는 어른과 **동행해야** 합니다.']],
      [['If you need help, please ask any staff member wearing a blue shirt', 'The museum was designed by a famous artist', 'Many fish live in the deep sea', 'Photos are the best way to remember a trip'], ['규칙 안내 다음, 인사 앞 → "**도움이 필요하면 직원에게 물어보세요**"가 자연스러워요.', '나머지는 규칙 안내의 흐름과 관계없어요.']]
    ])
  ];
  const ARTICLE = [
    passage('기사', 'Students Grow Vegetables on School Roof\n\nStudents at Hanbit High School have turned their school roof into a garden. The project started last spring {1} a group of students wanted to learn about healthy food. Now, the garden produces tomatoes, lettuce, and peppers. The vegetables are {2} in the school cafeteria. "It is exciting to eat food that we grew ourselves," said one student. {3}. The school plans to {4} the garden next year so that more students can take part.', [
      [['when', 'during', 'for', 'despite'], ['뒤에 주어+동사(a group of students wanted …) → **접속사**', '"~했을 때" → **when**', 'during, for, despite는 전치사예요.']],
      [['used', 'using', 'use', 'uses'], ['채소는 사용"되는" 것 → be + p.p. → **used**', '해석: 채소들은 학교 식당에서 **사용됩니다**.']],
      [['The garden has also helped students learn to work as a team', 'Tomatoes were first grown in South America', 'The cafeteria opens at noon', 'Some students do not like peppers'], ['학생 인터뷰 다음 → 텃밭의 **또 다른 좋은 점**을 덧붙이는 문장이 자연스러워요.', '마지막 문장(텃밭을 넓힐 계획)으로 이어지기에도 좋아요.']],
      [['expand', 'expanding', 'expanded', 'expansion'], ['plan to + **동사원형**', 'expand: 넓히다', '해석: 학교는 내년에 텃밭을 **넓힐** 계획이에요.']]
    ]),
    passage('광고', 'Learn to Swim This Summer!\n\nBlue Wave Swimming Center is offering classes for beginners of all ages. Our teachers are friendly and {1} experienced. Classes are small, with no more than eight students in each group, {2} everyone gets enough attention. Classes start on July 1 and meet three times a week. {3}. Sign up before June 20, and you will receive a 10% discount. Do not miss this chance to {4} a new skill!', [
      [['highly', 'high', 'height', 'higher'], ['형용사 experienced를 꾸미는 말 → **부사**', 'highly experienced: **매우** 경험이 많은', 'high도 부사로 쓰이지만 "높이"라는 뜻이라 여기서는 highly가 맞아요.']],
      [['so', 'but', 'or', 'although'], ['소규모 수업 → 그 **결과** 모두가 충분히 관심을 받는다 → **so**(그래서)', '앞 내용이 원인, 뒤가 결과예요.']],
      [['Each class lasts 50 minutes', 'Swimming is an Olympic sport', 'Our building was painted blue', 'Summer is the hottest season'], ['수업 시작일·횟수에 이어 **수업 시간** 정보가 자연스러워요.', '광고의 수업 안내 흐름에 맞는 문장이에요.']],
      [['learn', 'learning', 'learned', 'learns'], ['명사 chance를 꾸미는 to부정사 → to + **동사원형**', 'a chance to learn: 배울 기회']]
    ]),
    passage('기사', 'Town Opens New Bike Lanes\n\nThe town of Sunville opened five kilometers of new bike lanes last month. The lanes connect the train station {1} the city center. Since the lanes opened, the number of people riding bikes to work {2} by 30 percent. Town officials say that the lanes are good for both health and the environment. {3}, some drivers complain that the roads have become narrower. The town will hold a meeting next month to listen to {4} opinions.', [
      [['to', 'at', 'from', 'by'], ['**connect A to B**: A를 B에 연결하다', '해석: 기차역과 도심을 **연결해요**.']],
      [['has increased', 'increased', 'have increased', 'is increased'], ['**Since** + 과거 시점 → 그때부터 지금까지 → **현재완료**', '주어의 핵심은 the number(단수) → **has** increased', 'the number of ~는 단수, a number of ~는 복수예요.']],
      [['However', 'Therefore', 'For instance', 'Similarly'], ['앞: 좋은 점(건강, 환경). 뒤: 불만(도로가 좁아짐) → **반대** 내용 → However']],
      [['residents\'', 'resident', 'residence', 'reside'], ['opinions(명사) 앞에서 "누구의" 의견인지 → **소유격** residents\'', '복수 명사의 소유격은 s 뒤에 \' 만 붙여요.', '해석: **주민들의** 의견을 듣기 위해']]
    ]),
    passage('광고', 'Spring Sale at Bookworm Bookstore\n\nThis week only, all novels are 20% off! We also have a special section for students {1} you can find study guides and dictionaries. Members get an extra 5% discount, and joining is free. {2} you buy three or more books, you will receive a free bookmark. The store is open from 9 a.m. to 9 p.m. every day {3} Mondays. {4} visit us and find your next favorite book!', [
      [['where', 'which', 'what', 'who'], ['선행사 a special section(**장소**) + 뒤 문장이 완전함(you can find study guides …) → 관계부사 **where**', 'which는 뒤 문장에 빠진 성분이 있을 때 써요.']],
      [['If', 'Unless', 'Although', 'Until'], ['"3권 이상 사면 책갈피를 받는다" → **조건** → If', 'Unless는 "~하지 않으면"이라 뜻이 반대예요.']],
      [['except', 'besides', 'without', 'among'], ['매일 열지만 월요일은 **빼고** → except(~을 제외하고)', 'besides는 "~ 외에도(더하여)"라는 뜻이에요.']],
      [['Come', 'Coming', 'To come', 'Came'], ['문장 맨 앞, 주어가 없는 **명령문** → 동사원형 Come', 'Come visit us = Come and visit us', '해석: **오셔서** 다음으로 좋아할 책을 찾아보세요!']]
    ])
  ];

  const PF = passage('이메일', 'Dear Parents,\n\nThis is a reminder that our school sports day {1} on May 15. Students should wear their class T-shirts and comfortable shoes. Parents are welcome to come and cheer for the students. {2}, please note that parking is limited, so we recommend {3} public transportation. {4}.\n\nPrincipal Kim', [
        [['will be held', 'held', 'was held', 'holding'], ['sports day는 열리는 것(수동) + 다가올 날 → **will be held**']],
        [['However', 'For example', 'As a result', 'Similarly'], ['앞: 오셔도 환영. 뒤: 주차가 부족하다 → **반대·제한** → However']],
        [['using', 'to use', 'use', 'used'], ['**recommend**는 목적어로 동명사 → using']],
        [['We hope to see many of you there', 'The school was founded in 1960', 'Students must wear uniforms every day', 'Sports are good for health'], ['학부모에게 보내는 안내를 마무리 → "**많이 와 주시길 바랍니다**"']]
  ]);

  KIT.unit('ce1-rg', '문법과 독해', { A: '문장 속 문법', B: '글 속 문법' }, [
    { id: 'A1', line: 'A', name: '품사 자리', key: '빈칸의 자리를 보고 품사를 정해요. 관사·소유격·형용사 뒤는 명사, be동사 뒤·명사 앞은 형용사, 동사·형용사·문장을 꾸미면 부사예요.', tiers: [
      [['The ______ of the new library will take two years.', ['construction', 'construct', 'constructive', 'constructed'], ['관사 The 뒤, 전치사 of 앞 → **명사** 자리', 'construction: 건설', '해석: 새 도서관의 **건설**은 2년이 걸릴 것이다.']],
       ['Please read the instructions ______ before you start the test.', ['carefully', 'careful', 'care', 'carefulness'], ['동사 read와 목적어 뒤에서 동사를 꾸미는 말 → **부사**', 'carefully: 주의 깊게']],
       ['The museum is ______ to visitors every day except Monday.', ['open', 'opens', 'opening', 'openly'], ['be동사 is 뒤 보어 자리 → **형용사**', 'be open to ~: ~에게 열려 있다']],
       ['My brother gave me some useful ______ about choosing a school club.', ['advice', 'advise', 'advisable', 'advised'], ['형용사 useful 뒤 → **명사**', 'advice(명사, 충고) / advise(동사, 충고하다)']]],
      [['The new phone is ______ lighter than the old model.', ['much', 'very', 'many', 'more'], ['비교급(lighter)을 강조하는 말 → **much**, far, even, still, a lot', 'very는 비교급을 꾸미지 못해요.', 'more는 안 돼요: light**er**에 이미 "더"가 들어 있어서 more lighter는 비교를 두 번 한 것(이중 비교)이에요.', 'many는 셀 수 있는 명사 앞에 쓰는 말이라 형용사를 꾸미지 못해요.']],
       ['Our team worked ______ to finish the project on time.', ['hard', 'hardly', 'hardness', 'harden'], ['worked를 꾸미는 부사 → **hard**(열심히)', '!hardly는 "거의 ~않다"라는 뜻이라 의미가 반대예요.']],
       ['She was ______ with the result of the science contest.', ['satisfied', 'satisfying', 'satisfy', 'satisfaction'], ['사람이 감정을 **느끼는** 것 → 과거분사 satisfied', 'satisfying은 "만족스럽게 하는"(사물이 감정을 일으킴)']],
       ['The ______ students can join the trip to the science center.', ['interested', 'interesting', 'interest', 'interestingly'], ['명사 students를 꾸미는 형용사 자리', '학생이 관심을 **느끼는** 것 → interested', '해석: **관심 있는** 학생들은 과학관 견학에 참여할 수 있다.']]],
      [['The festival was ______ successful, so the city will hold it again next year.', ['extremely', 'extreme', 'extremity', 'more extreme'], ['형용사 successful을 꾸미는 말 → **부사**', 'extremely: 매우, 극도로']],
       ['All visitors must show a valid ticket at the ______.', ['entrance', 'enter', 'entered', 'entering'], ['관사 the 뒤, 문장 끝 → **명사**', 'entrance: 입구']],
       ['The teacher explained the rules so ______ that everyone understood them.', ['clearly', 'clear', 'clearness', 'clearer'], ['so + 부사/형용사 + that … : 너무 ~해서 …하다', '동사 explained를 꾸미므로 **부사** clearly']],
       ['Mr. Choi is ______ for planning the school festival this year.', ['responsible', 'responsibly', 'responsibility', 'respond'], ['be동사 뒤 보어 자리 → **형용사**', 'be responsible for ~: ~을 책임지다']]],
      [['______, the bus arrived just before the rain started.', ['Fortunately', 'Fortunate', 'Fortune', 'More fortunate'], ['콤마 앞에서 **문장 전체**를 꾸미는 말 → 부사', 'Fortunately: 다행히']],
       ['The company hired three ______ to design its new website.', ['designers', 'designs', 'designing', 'designed'], ['숫자 three 뒤, 동사 hired의 목적어 → **복수 명사**', '회사가 고용한 것은 사람 → designers(디자이너들)', 'designs는 "디자인들"이라 뜻이 맞지 않아요.']],
       ['Students should keep the classroom ______ at all times.', ['clean', 'cleanly', 'cleaning', 'cleanness'], ['5형식 keep + 목적어 + **형용사**(목적격 보어)', 'keep the classroom clean: 교실을 깨끗하게 유지하다', '!부사는 목적격 보어가 될 수 없어요.']],
       ['The price of the ticket is ______ higher than we expected.', ['considerably', 'considerable', 'consider', 'consideration'], ['비교급 higher를 꾸미는 **부사**', 'considerably: 상당히']]]
    ] },
    { id: 'A2', line: 'A', name: '시제와 태', pre: ['A1'], key: '시간 단서로 시제를 정해요: yesterday·ago·last → 과거, since·for·already → 현재완료, tomorrow·next → 미래. 주어가 동작을 받으면(뒤에 목적어가 없으면) 수동태 be + p.p.를 써요.', tiers: [
      [['We ______ the museum two days ago.', ['visited', 'visit', 'have visited', 'will visit'], ['**ago**(~ 전) → 분명한 과거 → 과거 시제', '!현재완료는 ago와 함께 쓰지 않아요.']],
       ['The concert ______ at 7 p.m. tomorrow.', ['will start', 'started', 'has started', 'starting'], ['**tomorrow** → 미래 시제', '해석: 콘서트는 내일 저녁 7시에 **시작할 것이다**.']],
       ['This bridge ______ in 1990.', ['was built', 'built', 'has built', 'is building'], ['다리는 지어"진" 것 → **수동태**', 'in 1990 → 과거 → was built']],
       ['Look! The children ______ in the playground now.', ['are playing', 'played', 'play', 'have played'], ['Look!, now → 지금 **진행 중** → 현재진행형 be + -ing']]],
      [['I ______ in this town since I was five.', ['have lived', 'lived', 'live', 'am living'], ['**since** + 과거 시점 → 그때부터 지금까지 → **현재완료**']],
       ['The results of the test ______ next Monday.', ['will be announced', 'will announce', 'announced', 'have announced'], ['결과는 발표"되는" 것 → 수동', 'next Monday → 미래 → **will be announced**']],
       ['English ______ in many countries around the world.', ['is spoken', 'speaks', 'is speaking', 'spoke'], ['영어는 말해"지는" 것 → 수동태', '일반적 사실 → 현재 → **is spoken**']],
       ['When I got home, my sister ______ dinner.', ['was cooking', 'cooks', 'has cooked', 'will cook'], ['내가 집에 왔을 **때**(과거의 한 순간) 하고 있던 일 → **과거진행형**']]],
      [['She ______ her homework yet.', ['has not finished', 'did not finish', 'does not finish', 'will not finish'], ['**yet**(부정문: 아직) → 현재완료와 잘 어울려요', '해석: 그녀는 **아직** 숙제를 끝내지 못했다.']],
       ['The package ______ to the wrong address last week.', ['was sent', 'sent', 'has been sent', 'is sent'], ['소포는 보내"진" 것 → 수동', 'last week → 과거 → **was sent**']],
       ['If it ______ tomorrow, the soccer game will be canceled.', ['rains', 'will rain', 'rained', 'raining'], ['**조건(if)·시간(when) 부사절**에서는 미래 일도 **현재 시제**로 써요.', '!will rain (×) → rains (○)']],
       ['Many trees ______ by the strong wind last night.', ['were knocked down', 'knocked down', 'have knocked down', 'are knocking down'], ['나무가 쓰러뜨려"진" 것 → 수동, 주어 trees는 복수', 'last night → 과거 → **were** knocked down', 'by + 행위자: 강한 바람에 의해']]],
      [['The new shopping mall ______ since last year.', ['has been under construction', 'was under construction', 'is constructing', 'will construct'], ['**since** last year → 현재완료', '쇼핑몰은 짓는 주체가 아님 → has been under construction(공사 중)']],
       ['By the time we arrived at the station, the train ______.', ['had already left', 'already leaves', 'has already left', 'will leave'], ['도착한 것(과거)보다 **더 먼저** 떠남 → **과거완료** had + p.p.', 'By the time + 과거: ~했을 때는 이미']],
       ['The documents must ______ by Friday.', ['be signed', 'sign', 'signing', 'have signing'], ['서류는 서명"되는" 것 → 조동사 + **be + p.p.**']],
       ['Since the app ______, more than a million people have downloaded it.', ['was released', 'released', 'has released', 'is releasing'], ['Since 뒤에는 **과거의 시점**(언제부터) → 과거 시제', '앱은 출시"된" 것 → 수동 → **was released**']]]
    ] },
    { id: 'A3', line: 'A', name: '수 일치와 대명사', pre: ['A1'], key: '동사는 주어의 핵심 명사에 맞춰요(꾸미는 말은 건너뛰기). 대명사는 자리와 가리키는 대상을 봐요: 주어 자리 주격, 명사 앞 소유격, 주어 자신이면 재귀대명사(-self).', tiers: [
      [['The students in my class ______ very friendly.', ['are', 'is', 'was', 'be'], ['주어의 핵심은 The **students**(복수)', 'in my class는 꾸미는 말이라 건너뛰어요 → are']],
       ['Each student ______ a locker.', ['has', 'have', 'having', 'are having'], ['**Each** + 단수 명사 → 단수 동사 → has']],
       ['Mr. Lee teaches music, and ______ students love his class.', ['his', 'him', 'he', 'himself'], ['명사 students 앞 → **소유격** his']],
       ['Minho hurt ______ while playing basketball.', ['himself', 'him', 'his', 'he'], ['주어(Minho)와 목적어가 같은 사람 → **재귀대명사** himself']]],
      [['The list of books for the summer ______ on the board.', ['is', 'are', 'were', 'have been'], ['핵심 주어는 The **list**(단수)', 'of books for the summer는 꾸미는 말 → is']],
       ['Playing sports ______ good for your health.', ['is', 'are', 'were', 'have'], ['**동명사** 주어는 단수 취급 → is']],
       ['One of my friends ______ in Canada.', ['lives', 'live', 'living', 'are living'], ['**One of** + 복수 명사 → 주어는 One(단수) → lives']],
       ['These shoes are too small. I need a bigger pair of ______.', ['them', 'it', 'they', 'their'], ['shoes(복수)를 가리키고 전치사 of 뒤 → 목적격 **them**']]],
      [['The number of visitors to the park ______ every year.', ['increases', 'increase', 'are increasing', 'have increased'], ['**The number of** ~ : ~의 수 → 단수', '!a number of ~(많은 ~)는 복수 취급']],
       ['A number of students ______ volunteered for the event.', ['have', 'has', 'is', 'was'], ['**A number of** + 복수 명사 = many → 복수 동사 have']],
       ['The teacher who teaches us science ______ from Busan.', ['comes', 'come', 'coming', 'are coming'], ['핵심 주어 The **teacher**(단수)', 'who teaches us science는 관계절(꾸미는 말)']],
       ['Neither of the answers ______ correct.', ['is', 'are', 'were', 'have been'], ['**Neither of** + 복수 명사 → 단수 취급(내신·시험 기준) → is']]],
      [['Everyone in the two classes ______ to bring a lunch box.', ['needs', 'need', 'are needing', 'have needed'], ['**Everyone**, everything 등 -one, -thing은 단수 → needs']],
       ['Students who finish early can check ______ answers with the teacher.', ['their', 'his', 'them', 'theirs'], ['Students(복수)의 → 명사 answers 앞 **소유격** their']],
       ['What we need now ______ more time to practice.', ['is', 'are', 'were', 'be'], ['**What** 절 주어(What we need now)는 단수 취급 → is']],
       ['The books on the top shelf, which are very old, ______ to the school.', ['belong', 'belongs', 'belonging', 'is belonged'], ['핵심 주어 The **books**(복수)', 'on the top shelf, which are very old는 꾸미는 말 → belong', '!belong은 수동태로 쓰지 않아요.']]]
    ] },
    { id: 'A4', line: 'A', name: '준동사 자리', pre: ['A2'], key: '동사가 이미 있으면 빈칸은 준동사예요. 목적 "~하기 위해"는 to부정사, 전치사 뒤는 동명사, 명사를 꾸밀 때 능동이면 -ing, 수동이면 p.p.예요.', tiers: [
      [['I went to the library ______ some books.', ['to borrow', 'borrow', 'borrowed', 'borrows'], ['"책을 빌리기 **위해**" → 목적의 to부정사', '문장에 동사 went가 이미 있어요.']],
       ['She is good at ______ pictures.', ['drawing', 'draw', 'to draw', 'drew'], ['전치사 at 뒤 → **동명사**', 'be good at -ing: ~을 잘하다']],
       ['Look at the ______ baby in the bed.', ['sleeping', 'sleep', 'slept', 'to sleep'], ['아기가 스스로 자고 있음(능동·진행) → **현재분사** sleeping']],
       ['We decided ______ a picnic this weekend.', ['to have', 'having', 'have', 'had'], ['**decide**는 목적어로 to부정사 → to have']]],
      [['The window ______ by the ball has been fixed.', ['broken', 'breaking', 'broke', 'to break'], ['창문은 깨"진" 것(수동) → **과거분사** broken', '해석: 공에 **깨진** 창문은 수리되었다.']],
       ['He finished ______ his report late at night.', ['writing', 'to write', 'write', 'wrote'], ['**finish**는 목적어로 동명사 → writing']],
       ['There are many people ______ for the bus.', ['waiting', 'waited', 'wait', 'to waiting'], ['사람들이 기다리고 있음(능동) → **현재분사** waiting', 'people waiting for the bus: 버스를 기다리는 사람들']],
       ['It is important ______ enough sleep before an exam.', ['to get', 'get', 'got', 'gets'], ['가주어 It ~ 진주어 **to부정사**']]],
      [['I am looking forward to ______ you at the party.', ['seeing', 'see', 'seen', 'be seeing'], ['look forward to의 **to는 전치사** → 동명사 seeing']],
       ['The man ______ a red cap is my uncle.', ['wearing', 'worn', 'wears', 'to wear'], ['남자가 모자를 쓰고 있음(능동, 뒤에 목적어 a red cap) → **wearing**']],
       ['Please remember ______ the door when you leave.', ['to lock', 'locking', 'lock', 'locked'], ['**remember to** + 동사원형: (앞으로) ~할 것을 기억하다', 'remember -ing: (과거에) ~한 것을 기억하다']],
       ['The language ______ in Brazil is Portuguese.', ['spoken', 'speaking', 'speaks', 'to speak'], ['언어는 말해"지는" 것(수동) → **spoken**']]],
      [['______ the news, she started to cry.', ['Hearing', 'Heard', 'Hear', 'To hearing'], ['분사구문: When she heard → 주어 she가 들은 것(능동) → **Hearing**']],
       ['______ in simple English, the book is easy to read.', ['Written', 'Writing', 'Write', 'To write'], ['책이 쓰"인" 것(수동) → (Being) **Written**']],
       ['Would you mind ______ the window?', ['opening', 'to open', 'open', 'opened'], ['**mind**는 목적어로 동명사 → opening']],
       ['The teacher asked us ______ quiet in the library.', ['to be', 'being', 'be', 'been'], ['**ask** + 목적어 + **to부정사**(5형식)']]]
    ] },
    { id: 'A5', line: 'A', name: '전치사와 접속사', pre: ['A1'], key: '빈칸 뒤가 명사(구)면 전치사, 주어+동사가 있는 절이면 접속사예요. because of/during/despite는 전치사, because/while/although는 접속사예요.', tiers: [
      [['We stayed inside ______ the heavy rain.', ['because of', 'because', 'although', 'so'], ['뒤에 명사구 the heavy rain → **전치사** because of']],
       ['______ it was cold, we went swimming.', ['Although', 'Despite', 'Because of', 'During'], ['뒤에 주어+동사(it was cold) → **접속사**', '"추웠지만" → 양보 → Although']],
       ['I fell asleep ______ the movie.', ['during', 'while', 'when', 'for'], ['뒤에 명사 the movie → 전치사 **during**(~ 동안)', 'while은 접속사(뒤에 절)']],
       ['The store is open ______ 9 a.m. to 6 p.m.', ['from', 'since', 'at', 'until'], ['**from** A **to** B: A부터 B까지']]],
      [['Please submit your essay ______ Friday.', ['by', 'until', 'since', 'during'], ['**by**: ~까지(한 번 끝내면 되는 마감)', '**until**: ~까지 계속(상태 유지) — I will wait until Friday.']],
       ['She called me ______ she arrived at the airport.', ['as soon as', 'during', 'because of', 'in spite of'], ['뒤에 절(she arrived …) → 접속사', '"도착하자마자" → **as soon as**']],
       ['______ the noise, I could not concentrate.', ['Because of', 'Because', 'Although', 'Unless'], ['뒤에 명사구 the noise → **전치사**', '"소음 때문에" → Because of']],
       ['You cannot enter the hall ______ you have a ticket.', ['unless', 'if', 'because', 'since'], ['"표가 **없으면** 들어갈 수 없다" → **unless**(= if … not)']]],
      [['______ his injury, he finished the marathon.', ['Despite', 'Although', 'Even though', 'Because'], ['뒤에 명사구 his injury → **전치사** Despite(~에도 불구하고)', 'Although, Even though는 접속사']],
       ['I have known her ______ we were in elementary school.', ['since', 'for', 'during', 'by'], ['뒤에 절(we were …) + 현재완료 → **since**(~ 이후로)', 'for는 기간(for ten years)']],
       ['Take an umbrella ______ it rains later.', ['in case', 'so that', 'because of', 'unless'], ['**in case**: ~할 경우에 대비해서', '해석: 나중에 비가 **올 경우를 대비해** 우산을 가져가라.']],
       ['We arrived early ______ we could get good seats.', ['so that', 'because of', 'such', 'in order to'], ['**so that** + 주어 + can: ~할 수 있도록', 'in order to 뒤에는 동사원형이 와요.']]],
      [['The project was successful ______ the efforts of all team members.', ['thanks to', 'so that', 'although', 'whereas'], ['뒤에 명사구 → 전치사(구)', '"팀원들의 노력 **덕분에**" → thanks to']],
       ['______ you study hard, you will not pass the exam.', ['Unless', 'If', 'Since', 'Because'], ['"열심히 공부하지 **않으면** 통과하지 못할 것이다" → Unless']],
       ['Some students like math, ______ others prefer history.', ['while', 'during', 'despite', 'because of'], ['뒤에 절 → 접속사', '두 대상을 **대조** → **while**(반면에)']],
       ['______ the test was difficult, most students passed it.', ['Even though', 'Despite', 'In spite of', 'Because'], ['뒤에 절 → 접속사', '"어려웠는데도" → 양보 → **Even though**', 'Despite, In spite of는 전치사(구)']]]
    ] },
    { id: 'A6', line: 'A', name: '관계사', pre: ['A3'], key: '선행사가 사람이면 who, 사물이면 which, 둘 다 that을 써요. 뒤에 명사가 바로 오며 "~의"이면 whose, 선행사가 없으면 what, 장소·시간 뒤에 완전한 문장이 오면 where·when이에요.', tiers: [
      [['I have a friend ______ lives in Jeju.', ['who', 'which', 'what', 'whose'], ['선행사 a friend(**사람**) + 뒤에 주어가 빠짐 → **who**']],
       ['This is the book ______ I bought yesterday.', ['which', 'who', 'what', 'where'], ['선행사 the book(**사물**) + bought의 목적어가 빠짐 → **which**(= that)']],
       ['I know a girl ______ father is a pilot.', ['whose', 'who', 'which', 'what'], ['뒤에 명사 father가 바로 오고 "그녀의 아버지" → 소유격 **whose**']],
       ['______ I want for my birthday is a new bike.', ['What', 'That', 'Which', 'Who'], ['앞에 선행사가 없고 "~하는 것" → **What**', 'What I want: 내가 원하는 것']]],
      [['This is the house ______ my grandfather was born.', ['where', 'which', 'what', 'who'], ['선행사 the house(**장소**) + 뒤 문장이 완전함 → 관계부사 **where**']],
       ['I still remember the day ______ we first met.', ['when', 'where', 'what', 'who'], ['선행사 the day(**시간**) + 뒤 문장 완전 → **when**']],
       ['The cake ______ my mom made was delicious.', ['that', 'what', 'who', 'where'], ['선행사 The cake(사물) + made의 목적어가 빠짐 → **that**(= which)', 'what은 선행사가 있으면 쓸 수 없어요.']],
       ['Students ______ want to join the club should sign up today.', ['who', 'which', 'whose', 'what'], ['선행사 Students(사람) + 주어가 빠짐 → **who**']]],
      [['Tell me ______ you did last weekend.', ['what', 'that', 'which', 'who'], ['선행사 없음 + did의 목적어가 빠짐 → **what**(~한 것)']],
       ['The company, ______ was founded in 1995, makes robots.', ['which', 'that', 'what', 'who'], ['콤마 뒤(계속적 용법)에는 **that을 쓸 수 없어요** → which']],
       ['He is the only person ______ I can trust.', ['that', 'what', 'which', 'whose'], ['선행사에 **the only**, 최상급, all 등이 있으면 주로 **that**']],
       ['This is the town ______ I visited last summer.', ['which', 'where', 'what', 'when'], ['visited의 **목적어가 빠진** 불완전한 문장 → 관계대명사 **which**', '!장소 선행사라고 무조건 where가 아니에요. 뒤 문장이 완전할 때만 where.']]],
      [['The reason ______ he was late was the traffic jam.', ['why', 'which', 'what', 'where'], ['선행사 The reason + 뒤 문장 완전 → **why**']],
       ['I met a man ______ car had broken down on the road.', ['whose', 'who', 'that', 'which'], ['"그 남자의 차" → 소유격 **whose**']],
       ['She showed me ______ she had painted.', ['what', 'that', 'which', 'whose'], ['showed의 목적어 자리 + 선행사 없음 → **what**']],
       ['The museum, ______ many tourists visit every year, is closed today.', ['which', 'where', 'that', 'what'], ['콤마 뒤 + visit의 **목적어가 빠짐** → which', 'that은 콤마 뒤에 쓸 수 없고, where는 뒤 문장이 완전할 때 써요.']]]
    ] },
    { id: 'A7', line: 'A', name: '조동사', pre: ['A2'], key: '조동사 뒤에는 항상 동사원형이 와요. can(능력·허가), may(허가·추측), must(의무·강한 추측), should(충고), have to(의무), had better(~하는 게 낫다). 과거에 대한 추측·후회는 조동사 + have p.p.로 나타내요.', tiers: [
      [['You must ______ your seat belt in the car.', ['wear', 'wearing', 'to wear', 'wears'], ['조동사 **must** 뒤 → **동사원형**']],
       ['She can ______ three languages.', ['speak', 'speaks', 'speaking', 'to speak'], ['조동사 **can** 뒤 → 동사원형', '!주어가 3인칭 단수여도 조동사 뒤에는 -s를 붙이지 않아요.']],
       ['You ______ not use your phone during the test. (금지)', ['must', 'may', 'can', 'would'], ['**must not**: ~해서는 안 된다(금지)']],
       ['It is cloudy. It ______ rain this afternoon. (추측)', ['may', 'must not', 'has to', 'had better'], ['**may**: ~일지도 모른다(약한 추측)']]],
      [['You don\'t have to ______ today. It\'s a holiday.', ['come', 'coming', 'to come', 'came'], ['have to 뒤 → 동사원형', '**don\'t have to**: ~할 필요가 없다(불필요)', '!must not(금지)과 뜻이 달라요.']],
       ['You ______ better take an umbrella. It looks like rain.', ['had', 'have', 'would', 'should'], ['**had better** + 동사원형: ~하는 게 낫다(충고)']],
       ['I ______ play soccer every weekend when I was young. (예전에는 ~하곤 했다)', ['used to', 'am used to', 'use to', 'was used to'], ['**used to** + 동사원형: (과거에) ~하곤 했다', '지금은 하지 않는다는 뜻이 들어 있어요.']],
       ['He ______ be tired. He worked all night. (강한 추측)', ['must', 'can\'t', 'may not', 'need not'], ['밤새 일했으니 "피곤한 게 **틀림없다**" → **must**(강한 추측)']]],
      [['She is used to ______ up early.', ['getting', 'get', 'got', 'to get'], ['**be used to -ing**: ~하는 데 익숙하다 (to는 전치사)', '!used to + 동사원형(~하곤 했다)과 구별']],
       ['You should ______ harder. (충고)', ['study', 'studying', 'studied', 'to study'], ['should 뒤 → 동사원형']],
       ['That ______ be true. He never lies. (그럴 리가 없다)', ['can\'t', 'must', 'should', 'may'], ['**can\'t**: ~일 리가 없다(강한 부정 추측)']],
       ['You had better not ______ too much fast food.', ['eat', 'to eat', 'eating', 'eaten'], ['had better의 부정은 **had better not** + 동사원형']]],
      [['I ______ studied harder for the test. I failed it. (더 공부했어야 했는데)', ['should have', 'must have', 'may have', 'can have'], ['**should have p.p.**: ~했어야 했는데(과거에 대한 후회)']],
       ['The ground is wet. It ______ rained last night. (비가 온 게 틀림없다)', ['must have', 'should have', 'can\'t have', 'need have'], ['**must have p.p.**: ~했음에 틀림없다(과거에 대한 강한 추측)']],
       ['He ______ have seen me. I was hiding. (봤을 리가 없다)', ['can\'t', 'must', 'should', 'would'], ['**can\'t have p.p.**: ~했을 리가 없다']],
       ['어법상 **틀린** 것은?', ['She musts finish the work today.', 'You may leave now.', 'He has to wait.', 'We used to live here.'], ['조동사에는 **-s를 붙이지 않아요** → She must finish …', 'has to는 have to의 3인칭 단수형이라 맞아요.']]]
    ] },
    { id: 'A8', line: 'A', name: '제안·요구·명령의 동사원형', pre: ['A7'], key: '제안(suggest, recommend), 요구(ask, demand, require), 명령(order), 주장(insist)의 동사 뒤 that절이 "~해야 한다"는 뜻이면 (should) + 동사원형을 써요. should는 흔히 생략돼서 주어가 3인칭 단수여도 동사원형만 남아요. It is important/necessary/essential that ~ 뒤도 같아요.', tiers: [
      [['The teacher suggested that we ______ the report by Friday.', ['submit', 'submits', 'submitted', 'submitting'], ['suggest(제안) + that + 주어 + (should) **동사원형**', 'should가 생략되어 동사원형만 남았어요.']],
       ['The doctor recommended that he ______ more water.', ['drink', 'drinks', 'drank', 'drinking'], ['recommend + that + 주어 + (should) **동사원형**', '!주어 he가 3인칭 단수여도 drinks가 아니에요.']],
       ['My mom insisted that I ______ home by 9 p.m.', ['be', 'am', 'was', 'being'], ['insist(~해야 한다고 주장) + that + (should) **동사원형** → be']],
       ['The manager ordered that the room ______ cleaned immediately.', ['be', 'is', 'was', 'been'], ['order(명령) + that + (should) **be** + p.p.', '방은 청소"되는" 것 → be cleaned']]],
      [['It is important that every student ______ the safety rules.', ['follow', 'follows', 'followed', 'following'], ['**It is important that** + 주어 + (should) **동사원형**', 'important, necessary, essential 뒤도 같은 규칙이에요.']],
       ['The law requires that all drivers ______ a license.', ['have', 'has', 'had', 'having'], ['require(요구) + that + (should) **동사원형** → have']],
       ['She asked that the meeting ______ postponed.', ['be', 'is', 'was', 'were being'], ['ask(요구) + that + (should) **be** + p.p.']],
       ['It is necessary that he ______ a doctor right away.', ['see', 'sees', 'saw', 'seeing'], ['It is necessary that + (should) **동사원형**']]],
      [['The committee demanded that the company ______ its prices.', ['lower', 'lowers', 'lowered', 'lowering'], ['demand + that + 주어 + (should) **동사원형**', 'the company(단수)라도 lowers가 아니에요.']],
       ['We propose that the new park ______ near the river.', ['be built', 'is built', 'builds', 'was building'], ['propose(제안) + that + (should) **be + p.p.**', '공원은 지어"지는" 것 → be built']],
       ['It is essential that the patient ______ quiet.', ['stay', 'stays', 'stayed', 'staying'], ['It is essential that + (should) **동사원형**']],
       ['He suggested ______ to the beach this weekend.', ['going', 'to go', 'go', 'went'], ['**suggest**가 that절 없이 바로 목적어를 가질 때는 **동명사**', 'suggest to go (×)']]],
      [['He insisted that he ______ the money the day before. (어제 돈을 이미 돌려줬다고 주장)', ['had returned', 'return', 'should return', 'be returned'], ['insist가 "**~했다는 사실**을 주장"하는 뜻이면 that절은 **보통 시제**를 따라요.', '"~해야 한다"는 주장일 때만 (should) 동사원형이에요.', '전날 일이 주장한 때보다 앞서므로 had returned']],
       ['어법상 **틀린** 것은?', ['The coach suggested that he practices more.', 'The coach suggested that he practice more.', 'The coach suggested that he should practice more.', 'The coach suggested practicing more.'], ['"더 연습해야 한다"는 제안 → (should) **practice**', 'practices는 틀려요.']],
       ['The results suggest that the new medicine ______ effective.', ['is', 'be', 'should be', 'being'], ['여기서 suggest는 "**시사하다, 암시하다**"(사실 전달)라서 보통 시제를 따라요 → is', '"제안하다"일 때만 (should) 동사원형이에요.']],
       ['It is vital that the information ______ secret.', ['be kept', 'is kept', 'keeps', 'was keeping'], ['It is vital that + (should) **be + p.p.**', '정보는 유지"되는" 것 → be kept']]]
    ] },
    { id: 'A9', line: 'A', name: '비교 구문', pre: ['A1'], key: '비교급은 -er/more + than, 최상급은 the -est/most + in·of, 동등 비교는 as + 원급 + as예요. 비교급 강조는 much·far·even·still, "~할수록 더 …"는 the + 비교급, the + 비교급이에요.', tiers: [
      [['This box is ______ than that one.', ['heavier', 'heavy', 'heaviest', 'more heavy'], ['뒤에 **than** → 비교급', 'heavy → heavi**er** (y → ier)']],
       ['Seoul is the ______ city in Korea.', ['largest', 'larger', 'large', 'most large'], ['the + 최상급 + in ~ → **largest**']],
       ['My bag is as ______ as yours.', ['big', 'bigger', 'biggest', 'more big'], ['**as + 원급 + as**: ~만큼 …한']],
       ['This book is ______ interesting than the movie.', ['more', 'most', 'much', 'very'], ['긴 형용사(interesting)의 비교급 → **more** + 원급 + than']]],
      [['This is the ______ expensive item in the store.', ['most', 'more', 'much', 'very'], ['the + **most** + 긴 형용사 → 최상급']],
       ['Today is ______ colder than yesterday.', ['much', 'very', 'more', 'most'], ['비교급 강조 → **much**(far, even, still, a lot)', 'very는 비교급을 꾸미지 못해요.']],
       ['She runs ______ than her brother.', ['faster', 'fast', 'fastest', 'more fastly'], ['동사 runs를 꾸미는 부사의 비교급 → **faster**']],
       ['This bag is not as ______ as I expected.', ['heavy', 'heavier', 'heaviest', 'heavily'], ['not as + **원급** + as: ~만큼 …하지 않다']]],
      [['The ______ you practice, the better you will become.', ['more', 'most', 'much', 'many'], ['**the 비교급 ~, the 비교급 …**: ~할수록 더 …하다', 'practice를 꾸미는 much의 비교급 → more']],
       ['He is one of the ______ players on the team.', ['best', 'better', 'good', 'well'], ['**one of the + 최상급 + 복수 명사**: 가장 ~한 … 중 하나']],
       ['This year\'s sales are twice as ______ as last year\'s.', ['high', 'higher', 'highest', 'highly'], ['**배수 + as 원급 as**: ~보다 몇 배 …한']],
       ['Of the three plans, this one is the ______.', ['most practical', 'more practical', 'practical', 'practically'], ['**Of the three**(셋 중에서) → 최상급']]],
      [['No other student in the class is ______ than Minji.', ['taller', 'tallest', 'tall', 'the tallest'], ['**No other + 단수 명사 ~ 비교급 than** = 최상급의 뜻', '→ 민지가 반에서 가장 크다']],
       ['The new model is ______ efficient than any other model.', ['more', 'most', 'the most', 'much'], ['**비교급 + than any other + 단수 명사** = 최상급의 뜻']],
       ['The sooner you start, the ______ you will finish.', ['earlier', 'early', 'earliest', 'more early'], ['the 비교급, the **비교급** → earlier']],
       ['어법상 **틀린** 것은?', ['She is more smarter than me.', 'She is much smarter than me.', 'She is the smartest in her class.', 'She is as smart as her sister.'], ['**more smarter**는 비교를 두 번 한 이중 비교 → 틀림']]]
    ] },
    { id: 'A10', line: 'A', name: '가정법', pre: ['A2'], key: '현재 사실의 반대는 If + 과거(be는 were), 주절 would + 동사원형. 과거 사실의 반대는 If + had p.p., 주절 would have p.p.예요. I wish + 과거(지금 아쉬움), as if + 과거(마치 ~인 것처럼). If를 빼고 Had/Were/Should를 앞으로 보내기도 해요(도치).', tiers: [
      [['If I ______ a bird, I would fly to you.', ['were', 'am', 'will be', 'have been'], ['현재 사실의 반대(나는 새가 아님) → If + **과거**', 'be동사는 주어와 관계없이 주로 **were**']],
       ['If I had more time, I ______ travel around the world.', ['would', 'will', 'can', 'have'], ['가정법 과거: If + 과거, 주어 + **would**(could, might) + 동사원형']],
       ['I wish I ______ taller.', ['were', 'am', 'will be', 'be'], ['**I wish + 과거**: 지금 ~라면 좋을 텐데(현재의 아쉬움)']],
       ['If it rains tomorrow, we ______ the game.', ['will cancel', 'would have canceled', 'canceled', 'had canceled'], ['일어날 수 있는 일(조건) → 직설법', 'If + 현재, 주절 **will** + 동사원형']]],
      [['If I had known the answer, I ______ you.', ['would have told', 'would tell', 'will tell', 'told'], ['과거 사실의 반대 → If + **had p.p.**, 주절 **would have p.p.**']],
       ['She talks as if she ______ everything.', ['knew', 'knows', 'will know', 'has known'], ['**as if + 과거**: 마치 ~인 것처럼(사실은 모름)']],
       ['If he ______ harder, he would have passed the exam.', ['had studied', 'studied', 'studies', 'would study'], ['주절 would have passed → 과거 사실의 반대 → If + **had p.p.**']],
       ['I wish I ______ to the party last night.', ['had gone', 'went', 'go', 'will go'], ['last night(과거)에 대한 아쉬움 → I wish + **had p.p.**']]],
      [['______ I you, I would accept the offer.', ['Were', 'If', 'Am', 'Had'], ['If I were you에서 If를 빼고 **Were**를 앞으로 → 도치']],
       ['______ you have any questions, please contact us.', ['Should', 'If you', 'Had', 'Were'], ['If you should have …에서 If를 빼고 **Should**를 앞으로', '토익 이메일 끝에 아주 자주 나와요.']],
       ['Without your help, I ______ the project.', ['could not have finished', 'cannot finish', 'will not finish', 'had not finished'], ['Without ~ = If it had not been for ~ (~가 없었다면)', '과거 일 → **could not have p.p.**']],
       ['If she had left earlier, she ______ here now.', ['would be', 'would have been', 'will be', 'is'], ['혼합 가정법: 과거(had left) + **지금**(now) 결과 → **would + 동사원형**']]],
      [['______ I known about the problem, I would have fixed it.', ['Had', 'If', 'Should', 'Were'], ['If I had known에서 If를 빼고 **Had**를 앞으로 → 도치']],
       ['It is time you ______ to bed.', ['went', 'go', 'will go', 'have gone'], ['**It is time + 과거**: 이제 ~해야 할 때다']],
       ['어법상 **틀린** 것은?', ['If I would have money, I would buy it.', 'If I had money, I would buy it.', 'If I had had money, I would have bought it.', 'Were I rich, I would buy it.'], ['if절에는 would를 쓰지 않아요 → If I **had** money', '나머지는 모두 옳은 가정법이에요.']],
       ['But for the rain, the event ______ successful.', ['would have been', 'will be', 'is', 'has been'], ['But for = Without(~이 없었다면)', '행사(이미 끝남)에 대한 과거 가정 → **would have been**']]]
    ] },
    { id: 'A11', line: 'A', name: '명사절과 상관접속사', pre: ['A5'], key: '명사절 접속사 that은 "~라는 것"(확실한 내용), whether/if는 "~인지 아닌지"(불확실)예요. 상관접속사는 짝을 맞춰요: both A and B, either A or B, neither A nor B, not only A but (also) B, whether A or B.', tiers: [
      [['I think ______ he is honest.', ['that', 'what', 'which', 'whether'], ['"그가 정직하다는 **것**"(확실한 생각) → **that**', '뒤 문장이 완전해서 what은 안 돼요.']],
       ['I don\'t know ______ she will come or not.', ['whether', 'that', 'what', 'because'], ['"올**지 안 올지**" → **whether** (or not과 짝)']],
       ['Both Tom ______ Jerry like pizza.', ['and', 'or', 'nor', 'but'], ['**both A and B**']],
       ['You can have either tea ______ coffee.', ['or', 'and', 'nor', 'but'], ['**either A or B**: A나 B 둘 중 하나']]],
      [['______ he will win the race is uncertain.', ['Whether', 'If', 'That', 'What'], ['문장 **주어** 자리 + "~인지 아닌지" → **Whether**', '!if는 주어 자리에 쓸 수 없어요.']],
       ['Neither my sister ______ I like horror movies.', ['nor', 'or', 'and', 'but'], ['**neither A nor B**: A도 B도 아니다']],
       ['She is not only smart ______ also kind.', ['but', 'and', 'or', 'nor'], ['**not only A but (also) B**']],
       ['The problem is ______ we don\'t have enough time.', ['that', 'what', 'which', 'whether or not'], ['보어 자리 + 뒤 문장 완전 + "~라는 것" → **that**']]],
      [['It is surprising ______ he finished the work alone.', ['that', 'what', 'which', 'whether'], ['가주어 It ~ 진주어 **that**절']],
       ['I wonder ______ she received my e-mail.', ['if', 'that', 'what', 'unless'], ['wonder(궁금하다)의 목적어 + "받았**는지**" → **if**(= whether)', 'wonder 뒤에는 that절이 오지 않아요.']],
       ['The fact ______ he lied made everyone angry.', ['that', 'which', 'what', 'whether'], ['**the fact that** ~: ~라는 사실 (동격의 that)', '뒤 문장이 완전하므로 which는 안 돼요.']],
       ['Either you or he ______ responsible for this.', ['is', 'are', 'am', 'be'], ['either A or B → **B**(he)에 동사를 맞춰요 → is']]],
      [['______ you agree or not, we will start the project.', ['Whether', 'If', 'That', 'Either'], ['**Whether A or not**: ~이든 아니든 (양보의 부사절)', '!이 자리에는 if를 쓰지 않아요.']],
       ['Neither the manager nor the employees ______ satisfied with the result.', ['were', 'was', 'is', 'has been'], ['neither A nor B → **B**(the employees, 복수)에 맞춤 → were']],
       ['어법상 **틀린** 것은?', ['If he will come is not certain.', 'Whether he will come is not certain.', 'I wonder if he will come.', 'I wonder whether he will come.'], ['주어 자리에는 if를 쓸 수 없어요 → **Whether** he will come …']],
       ['What matters most is ______ you never give up.', ['that', 'what', 'which', 'if'], ['보어 자리 + 뒤 문장 완전 → **that**']]]
    ] },
    { id: 'A12', line: 'A', name: '대명사와 수량 표현', pre: ['A3'], key: '셋 이상에서 하나는 one, 또 하나는 another, 나머지 전부는 the others예요. 둘 중 하나는 one, 나머지 하나는 the other. many·few는 셀 수 있는 명사, much·little은 셀 수 없는 명사와 써요. information, advice, equipment, furniture는 셀 수 없어요.', tiers: [
      [['I have two pens. One is red, and ______ is blue.', ['the other', 'another', 'other', 'others'], ['**둘 중** 하나는 one, 나머지 하나는 **the other**']],
       ['How ______ money do you have?', ['much', 'many', 'few', 'a few'], ['money는 셀 수 **없는** 명사 → **much**']],
       ['There are ______ students in the library today.', ['many', 'much', 'little', 'a little'], ['students는 셀 수 **있는** 복수 명사 → **many**']],
       ['This is not my book. It is ______.', ['hers', 'her', 'she', 'herself'], ['"그녀의 것" → 소유대명사 **hers** (= her book)']]],
      [['I don\'t like this shirt. Can you show me ______?', ['another', 'the other', 'others', 'other'], ['여러 개 중 **다른 하나** → **another**']],
       ['He gave me some useful ______.', ['information', 'informations', 'an information', 'informs'], ['**information**은 셀 수 없는 명사 → -s ×, a ×']],
       ['There is ______ water left in the bottle. (거의 없다)', ['little', 'few', 'a few', 'many'], ['셀 수 없는 water + "거의 없다" → **little**', 'a little은 "조금 있다"']],
       ['Some people like coffee, and ______ like tea.', ['others', 'the other', 'another', 'other'], ['정해지지 않은 여럿 중 일부는 some, **다른 일부**는 **others**']]],
      [['______ of the employees has a different schedule.', ['Each', 'Every', 'All', 'Both'], ['동사 has(단수) + of the employees → **Each** of ~', '!every는 of와 함께 쓰지 않아요.']],
       ['I have three brothers. One lives in Seoul, and ______ live in Busan.', ['the others', 'the other', 'another', 'others'], ['셋 중 하나를 빼고 **나머지 전부**(둘) → **the others**', 'live(복수 동사)도 단서예요.']],
       ['We need some new office ______.', ['equipment', 'equipments', 'an equipment', 'equip'], ['**equipment**(장비)는 셀 수 없는 명사 → -s ×']],
       ['The two companies help ______ in many ways.', ['each other', 'themselves', 'another', 'the other'], ['두 대상이 **서로** → **each other**']]],
      [['Only a ______ people came to the meeting, so it ended early.', ['few', 'little', 'much', 'many'], ['people(셀 수 있음) + "몇몇" → **a few**']],
       ['The ______ of time we spent on the project was huge.', ['amount', 'number', 'many', 'few'], ['time은 셀 수 없음 → **the amount of**', 'the number of는 셀 수 있는 복수 명사와 써요.']],
       ['Neither of the two answers is correct. You should choose ______ one.', ['another', 'other', 'others', 'the others'], ['"다른 하나"를 고르라는 뜻 → **another** + 단수 명사', '!other는 단수 명사 앞에 혼자 쓰지 않아요(other one ×, another one ○).']],
       ['어법상 **틀린** 것은?', ['She gave me many advices.', 'She gave me a lot of advice.', 'She gave me some advice.', 'She gave me a piece of advice.'], ['**advice**는 셀 수 없는 명사 → many advices (×)', '"조언 하나"는 a piece of advice']]]
    ] },
    { id: 'A13', line: 'A', name: '동사 + 전치사 짝', pre: ['A5'], key: '동사마다 함께 쓰는 전치사가 정해져 있어요. comply with, depend on, consist of, apply for, participate in, contribute to, deal with, result in(결과)/from(원인). A와 B를 함께 쓰는 짝(provide A with B, prevent A from -ing)도 자주 나와요.', tiers: [
      [['All employees must comply ______ the safety rules.', ['with', 'to', 'for', 'on'], ['**comply with**: ~을 따르다, 준수하다']],
       ['The success of the event depends ______ the weather.', ['on', 'in', 'of', 'at'], ['**depend on**(= rely on): ~에 달려 있다, ~에 의존하다']],
       ['The team consists ______ five members.', ['of', 'in', 'with', 'from'], ['**consist of**: ~으로 이루어져 있다']],
       ['Many students participated ______ the volunteer program.', ['in', 'on', 'at', 'for'], ['**participate in**(= take part in): ~에 참가하다']],
       ['She applied ______ the job last week.', ['for', 'to', 'with', 'on'], ['**apply for** + 얻고 싶은 것(일자리, 장학금)', 'apply **to** + 회사·학교(지원하는 곳)']]],
      [['Our company will provide customers ______ free delivery.', ['with', 'for', 'to', 'of'], ['**provide A with B**: A에게 B를 제공하다', '= provide B **for/to** A']],
       ['The manager will deal ______ the complaint tomorrow.', ['with', 'about', 'for', 'in'], ['**deal with**: ~을 처리하다, 다루다']],
       ['Heavy rain prevented us ______ going out.', ['from', 'to', 'of', 'with'], ['**prevent A from -ing**: A가 ~하지 못하게 막다', '= keep/stop A from -ing']],
       ['His hard work contributed ______ the success of the project.', ['to', 'for', 'in', 'with'], ['**contribute to**: ~에 기여하다, ~의 원인이 되다']],
       ['Please refer ______ the manual for more details.', ['to', 'for', 'at', 'on'], ['**refer to**: ~을 참고하다, 언급하다']]],
      [['The accident resulted ______ the driver\'s carelessness. (원인)', ['from', 'in', 'to', 'with'], ['**result from** + 원인: ~ 때문에 생기다', '**result in** + 결과: ~을 낳다']],
       ['The new policy resulted ______ higher profits. (결과)', ['in', 'from', 'of', 'with'], ['**result in** + 결과: ~이라는 결과를 낳다']],
       ['We will replace the old machine ______ a new one.', ['with', 'for', 'to', 'by'], ['**replace A with B**: A를 B로 바꾸다']],
       ['Please inform us ______ any changes to your address.', ['of', 'to', 'with', 'for'], ['**inform A of B**: A에게 B를 알리다', '= notify A of B']],
       ['Sales of the new phone account ______ 40% of our income.', ['for', 'of', 'to', 'with'], ['**account for**: (비율을) 차지하다, ~을 설명하다']]],
      [['I object ______ working on weekends.', ['to', 'for', 'with', 'against'], ['**object to -ing**: ~에 반대하다', '!to는 전치사라 동명사가 와요(object to work ×).']],
       ['This song reminds me ______ my childhood.', ['of', 'to', 'with', 'about'], ['**remind A of B**: A에게 B를 떠올리게 하다']],
       ['We congratulated her ______ winning the award.', ['on', 'for', 'to', 'at'], ['**congratulate A on B**: A의 B를 축하하다']],
       ['The company specializes ______ online marketing.', ['in', 'on', 'at', 'for'], ['**specialize in**: ~을 전문으로 하다']],
       ['어법상 **틀린** 것은?', ['We discussed about the plan.', 'We talked about the plan.', 'We focused on the plan.', 'We agreed with the plan.'], ['**discuss**는 목적어를 바로 쓰는 타동사 → discussed the plan', '!discuss about (×), 시험 단골 함정이에요.']]]
    ] },
    { id: 'A14', line: 'A', name: '형용사·명사 + 전치사 짝', pre: ['A13'], key: '형용사와 명사도 짝 전치사가 정해져 있어요. be eligible for, be responsible for, be aware of, be familiar with, be capable of, be similar to, be different from, in charge of, in accordance with, access to.', tiers: [
      [['Only full-time employees are eligible ______ this bonus.', ['for', 'to', 'of', 'with'], ['**be eligible for**: ~의 자격이 있다', '토익 최다 빈출 짝 중 하나예요.']],
       ['Mr. Kim is responsible ______ the sales team.', ['for', 'to', 'of', 'with'], ['**be responsible for**: ~을 책임지다']],
       ['Are you aware ______ the new rules?', ['of', 'for', 'with', 'to'], ['**be aware of**: ~을 알고 있다']],
       ['I am not familiar ______ this software.', ['with', 'to', 'of', 'for'], ['**be familiar with** + 대상: ~을 잘 알다', 'be familiar **to** + 사람: ~에게 잘 알려져 있다']],
       ['My opinion is similar ______ yours.', ['to', 'with', 'from', 'as'], ['**be similar to**: ~와 비슷하다']]],
      [['This plan is different ______ the original one.', ['from', 'with', 'of', 'at'], ['**be different from**: ~와 다르다']],
       ['She is capable ______ handling difficult tasks.', ['of', 'to', 'for', 'in'], ['**be capable of -ing**: ~할 능력이 있다', '= be able to + 동사원형']],
       ['Ms. Park is in charge ______ the marketing department.', ['of', 'for', 'with', 'on'], ['**in charge of**: ~을 맡고 있는, 담당하는']],
       ['All students have access ______ the library database.', ['to', 'for', 'of', 'with'], ['**access to**: ~에 대한 접근(이용) 권한', '명사 access 뒤에는 to']],
       ['The town is famous ______ its beautiful beaches.', ['for', 'as', 'with', 'to'], ['**be famous for**(= be known for) + 이유', 'be known **as** + 자격·이름']]],
      [['The report must be written in accordance ______ the guidelines.', ['with', 'to', 'for', 'of'], ['**in accordance with**: ~에 따라', '토익 단골 표현']],
       ['We are pleased ______ the results of the survey.', ['with', 'for', 'of', 'at'], ['**be pleased with**(= be satisfied with): ~에 만족하다']],
       ['The demand ______ electric cars is increasing.', ['for', 'of', 'to', 'with'], ['명사 **demand for**: ~에 대한 수요', 'need for, request for도 같은 짝이에요.']],
       ['He is concerned ______ his health.', ['about', 'to', 'at', 'from'], ['**be concerned about**: ~을 걱정하다']],
       ['Seoul is known ______ the capital of Korea.', ['as', 'for', 'to', 'by'], ['**be known as** + 자격·이름: ~로 알려져 있다', 'be known for + 이유(유명한 까닭)']]],
      [['The price of the ticket is subject ______ change.', ['to', 'for', 'of', 'with'], ['**be subject to**: ~의 대상이 되다, ~될 수 있다', '토익 안내문 단골: subject to change(변경될 수 있음)']],
       ['The project was completed ahead ______ schedule.', ['of', 'to', 'for', 'from'], ['**ahead of schedule**: 예정보다 일찍', '반대: behind schedule(예정보다 늦게)']],
       ['Thank you for your interest ______ our products.', ['in', 'for', 'of', 'to'], ['명사 **interest in**: ~에 대한 관심', '형용사도 be interested **in**']],
       ['The hotel is located close ______ the airport.', ['to', 'with', 'for', 'from'], ['**close to**(= near): ~에 가까운']],
       ['어법상 **틀린** 것은?', ['She is good in math.', 'She is good at math.', 'She is interested in math.', 'She is familiar with math.'], ['"~을 잘하다"는 **be good at** → good in (×)']]]
    ] },
    { id: 'B1', line: 'B', name: '이메일 속 빈칸', key: '짧은 글의 빈칸은 세 종류예요. ① 문법 빈칸: 그 문장만 보고 자리·시제·태를 따져요. ② 연결어 빈칸: 앞 문장과 뒤 문장의 관계(더하기·반대·결과·예시)를 봐요. ③ 문장 넣기: 앞뒤 문장과 글의 목적에 맞는 내용을 골라요.', tiers: group(MAIL) },
    { id: 'B2', line: 'B', name: '공지·안내문 속 빈칸', pre: ['B1'], key: '공지와 안내문은 무엇이(주제) → 언제·어디서 → 규칙이나 주의 사항 → 마무리 인사 순서로 써요. 규칙 문장에는 수동태(must be + p.p.)와 명령문이 자주 나와요.', tiers: group(NOTICE) },
    { id: 'B3', line: 'B', name: '기사·광고 속 빈칸', pre: ['B1'], key: '기사는 사실 → 원인이나 과정 → 반응이나 앞으로의 계획 순서예요. 광고는 무엇을 → 장점 → 조건(날짜, 할인) → 행동 권유 순서예요. 시간 단서(since, last, next)로 시제를 정해요.', tiers: group(ARTICLE) },
    { id: 'F', line: 'F', name: '종합 실전 문제', pre: ['A14', 'B3'], key: '문장 속 문법과 글 속 문법을 섞어서 풀어요. 빈칸 앞뒤를 먼저 보고, 단서가 없으면 앞 문장까지 넓혀서 봐요.', tiers: [
      [['The new rules, ______ were announced last week, will take effect next month.', ['which', 'that', 'what', 'who'], ['콤마 뒤 계속적 용법 + 사물 선행사 → **which**']],
       ['Not only the students but also the teacher ______ excited about the trip.', ['is', 'are', 'were', 'be'], ['**not only A but also B**는 **B**에 동사를 맞춰요 → the teacher(단수) → is']],
       ['The movie was so ______ that I watched it twice.', ['interesting', 'interested', 'interest', 'interestingly'], ['영화가 흥미를 **일으키는** 것 → interesting']],
       ['I would rather stay home than ______ out in this weather.', ['go', 'going', 'to go', 'went'], ['**would rather A than B**: A와 B 모두 동사원형']]],
      PF.slice(0, 2),
      PF.slice(2, 4),
      [['______ she had studied hard, she failed the exam.', ['Although', 'Despite', 'Because', 'Unless'], ['뒤에 절 + "열심히 했는데도 떨어졌다" → 양보 접속사 **Although**']],
       ['The documents ______ by the manager yesterday were sent to the client.', ['reviewed', 'reviewing', 'review', 'were reviewed'], ['문장의 동사는 were sent가 이미 있어요 → 빈칸은 명사를 꾸미는 **분사**', '서류는 검토"된" 것 → **reviewed**', '!were reviewed를 넣으면 동사가 두 개가 돼요.']],
       ['Hardly ______ the room when the phone rang.', ['had I entered', 'I had entered', 'I entered', 'did I entered'], ['부정어 Hardly가 문장 앞 → **도치**(had + 주어 + p.p.)', 'Hardly had I p.p. when … : ~하자마자 …했다']],
       ['It was not until midnight ______ he finished his homework.', ['that', 'when', 'which', 'what'], ['**It was not until A that B**: A가 되어서야 비로소 B했다']]]
    ] }
  ]);
})();
window.READ = window.READ || {};
window.READ['ce1-rg'] = {
  A1: ['빈칸 문제의 첫걸음은 **뜻보다 자리**를 보는 거예요. 빈칸 바로 앞뒤 단어만 봐도 어떤 품사가 와야 하는지 정해지는 경우가 많아요.', { fig: 'postab' },
    '단어 끝 모양으로 품사를 알아볼 수 있어요. 명사 -tion, -ment, -ness, -ance / 형용사 -ful, -ous, -able, -ive / 부사 형용사 + -ly.',
    '감정을 나타내는 말은 **느끼는 사람**이면 -ed(interested, satisfied), **감정을 일으키는 것**이면 -ing(interesting, satisfying)를 써요.'],
  A2: ['시제는 문장 속 **시간 단서**로 정해요. yesterday, ago, last, in 2020 → 과거 / since, for, already, yet → 현재완료 / tomorrow, next → 미래 / now, Look! → 진행형.', { fig: 'tensetab' },
    '주어가 동작을 **하면** 능동태, 동작을 **받으면** 수동태(be + p.p.)예요. 동사 뒤에 목적어가 없으면 수동태일 가능성이 커요: The bridge **was built** in 1990.',
    '시험에 잘 나오는 함정: if·when이 이끄는 조건·시간 부사절에서는 미래 일도 현재 시제로 써요(If it **rains** tomorrow, …).'],
  A3: ['동사는 **주어의 핵심 명사**에 수를 맞춰요. 주어 뒤에 붙은 전치사구(of ~, in ~)나 관계사절(who ~)은 괄호로 묶고 건너뛰어요: The list (of books) **is** …',
    '단수로 취급하는 주어: 동명사·to부정사 주어, each/every, one of + 복수명사, the number of ~, -one·-thing, what절. 복수로 취급: a number of ~(= many).',
    '대명사는 **자리**로 형태를 고르고(주어 자리 → 주격, 명사 앞 → 소유격, 동사·전치사 뒤 → 목적격), 주어와 목적어가 같은 사람이면 재귀대명사(-self)를 써요.'],
  A4: ['한 문장에 동사는 하나예요. 이미 동사가 있는데 빈칸에 또 동사 같은 것이 필요하면 **준동사**(to부정사, 동명사, 분사)를 써요.',
    '전치사 뒤 → 동명사(good at **drawing**). "~하기 위해" → to부정사. 동사마다 목적어도 정해져 있어요: enjoy·finish·mind·avoid + -ing / want·decide·plan·hope + to부정사.',
    '명사를 꾸밀 때는 관계를 봐요. 명사가 **하는** 것이면 현재분사(the **sleeping** baby), **당하는** 것이면 과거분사(the window **broken** by the ball).'],
  A5: ['빈칸 뒤를 보고 결정해요. **명사(구)**가 오면 전치사, **주어 + 동사**가 오면 접속사예요.', { fig: 'conjtab' },
    '시간 표현 by와 until을 구별해요. by는 그때**까지 끝내면** 되는 마감(submit by Friday), until은 그때**까지 계속**(wait until Friday)이에요.',
    'unless는 if … not(~하지 않으면), so that은 목적(~하도록), in case는 대비(~할 경우에 대비해서)예요.'],
  A6: ['관계대명사는 선행사의 종류와 뒤 문장에서 **빠진 성분**으로 골라요. 사람 → who, 사물 → which, 둘 다 → that, "~의" → whose.',
    '선행사가 없으면 **what**(~하는 것)이에요. 콤마 뒤(계속적 용법)에는 that을 쓸 수 없어요.',
    '관계부사 where(장소), when(시간), why(이유)는 뒤 문장이 **완전**할 때만 써요. 뒤 문장에 목적어가 빠져 있으면 장소 선행사라도 which를 써요.'],
  A7: ['조동사(can, may, must, should, will …) 뒤에는 **항상 동사원형**이 와요. 주어가 3인칭 단수여도 조동사에는 -s를 붙이지 않아요(He can swim.).', { fig: 'modaltab' },
    '헷갈리는 짝: **must not**(~해서는 안 된다, 금지) ↔ **don\'t have to**(~할 필요 없다, 불필요) / **used to** + 동사원형(~하곤 했다) ↔ **be used to** -ing(~에 익숙하다).',
    '과거 일에 대한 추측과 후회는 **조동사 + have p.p.**로 나타내요. must have p.p.(~했음에 틀림없다), can\'t have p.p.(~했을 리가 없다), may have p.p.(~했을지도 모른다), should have p.p.(~했어야 했는데).'],
  A8: ['제안·요구·명령·주장의 동사 뒤 that절이 "**~해야 한다**"는 뜻이면 that절의 동사는 **(should) + 동사원형**이에요. should는 자주 생략돼서 동사원형만 남아요.', { fig: 'subjtab' },
    'The teacher suggested that he **study** more. — 주어가 he인데도 studies가 아니라 study예요. 수동이면 be + p.p.예요: The room should **be cleaned**.',
    '함정 두 가지: ① insist가 "~했다는 **사실**을 주장"하거나 suggest가 "~을 **시사**하다"의 뜻이면 보통 시제를 써요. ② suggest 뒤에 that절 없이 바로 오면 동명사예요(suggest going).'],
  A9: ['비교는 세 가지 모양이에요. **원급**(as + 원급 + as: ~만큼), **비교급**(-er / more + than: ~보다 더), **최상급**(the -est / the most + in·of: 가장).', { fig: 'comptab' },
    '빈칸 뒤에 than이 있으면 비교급, the와 in/of가 있으면 최상급, as … as 사이는 원급이에요. 비교급을 강조할 때는 much, far, even, still, a lot을 쓰고 very는 쓰지 않아요.',
    '최상급의 뜻을 내는 다른 표현도 자주 나와요: No other + 단수 명사 ~ 비교급 than / 비교급 + than any other + 단수 명사. "~할수록 더 …하다"는 The 비교급 ~, the 비교급 …이에요.'],
  A10: ['가정법은 **사실과 반대**로 가정할 때 써요. 시제를 한 칸 과거로 내려서 "사실이 아님"을 표시해요.', { fig: 'condtab' },
    '현재 사실의 반대: If + 과거(were), would + 동사원형. 과거 사실의 반대: If + had p.p., would have p.p. I wish와 as if도 같은 규칙을 따라요.',
    '토익 단골: If를 빼고 동사를 앞으로 보내는 **도치**예요. Should you have any questions(= If you should have), Had I known(= If I had known), Were I you(= If I were you). Without / But for ~(~이 없다면/없었다면)도 자주 나와요.'],
  A11: ['문장 안에서 주어, 목적어, 보어 역할을 하는 절이 **명사절**이에요. **that**은 "~라는 것"(확실한 내용), **whether / if**는 "~인지 아닌지"(불확실한 내용)예요.',
    'if는 동사의 목적어 자리에서만 써요. 주어 자리, 전치사 뒤, or not 바로 앞에서는 **whether**만 써요.',
    '**상관접속사**는 짝을 맞춰요: both A and B(둘 다), either A or B(둘 중 하나), neither A nor B(둘 다 아님), not only A but also B(A뿐만 아니라 B도). both는 복수 동사, 나머지는 **B**에 동사를 맞춰요.'],
  A12: ['**부정대명사**는 개수로 골라요. 둘일 때: one / the other. 셋 이상일 때: one / another(또 하나) / the others(나머지 전부). 정해지지 않은 여럿: some / others.', { fig: 'pronountab' },
    '수량 표현은 명사가 셀 수 있는지로 골라요. 셀 수 있음: many, (a) few, a number of. 셀 수 없음: much, (a) little, an amount of. few·little은 "거의 없다", a few·a little은 "조금 있다"예요.',
    '토익에 자주 나오는 **셀 수 없는 명사**: information, advice, equipment, furniture, baggage, luggage, news. 앞에 a를 붙이거나 -s를 붙이지 않아요.'],
  A13: ['영어에는 특정 동사가 **늘 같은 전치사와 짝**을 이루는 표현이 많아요. 이것을 **전치사 관용 표현**(연어, collocation)이라고 해요. 뜻으로 추측하기보다 짝째로 익혀 두는 게 빨라요.', { fig: 'verbprep' },
    'A와 B 두 대상을 함께 쓰는 짝도 자주 나와요: provide A with B(A에게 B를 제공), prevent A from -ing(A가 ~못하게 막다), replace A with B(A를 B로 바꾸다), inform A of B(A에게 B를 알리다), remind A of B(A에게 B를 떠올리게 하다).',
    '함정: discuss, attend, reach, enter, marry는 전치사 없이 목적어를 바로 써요(discuss about ×). 반대로 object to, look forward to의 to는 전치사라 뒤에 동명사가 와요.'],
  A14: ['형용사와 명사도 짝 전치사가 정해져 있어요. 토익 안내문·이메일에 특히 많이 나와요.', { fig: 'adjprep' },
    '헷갈리는 짝: be known **for**(이유) / **as**(자격), be familiar **with**(대상을 앎) / **to**(사람에게 알려짐), result **in**(결과) / **from**(원인).',
    '명사 뒤 짝도 있어요: demand **for**, need **for**, access **to**, interest **in**, in charge **of**, in accordance **with**, ahead **of** schedule, subject **to** change.'],
  B1: ['짧은 글 속 빈칸은 세 종류예요. 글을 처음부터 읽으며 빈칸을 만날 때마다 종류를 먼저 정해요.', { fig: 'blanktab' },
    '**연결어 빈칸**은 앞 문장과 뒤 문장의 관계를 봐요. 더하기 → In addition, Also / 반대 → However / 결과 → Therefore, As a result / 예시 → For example / 한편 → Meanwhile.',
    '이메일은 보통 인사 → 목적(I am writing to …) → 자세한 내용 → 부탁이나 안내 → 마무리(Feel free to contact me, We look forward to …) 순서예요.'],
  B2: ['공지·안내문은 **무엇이** 바뀌거나 열리는지 → **언제·어디서** → **규칙·주의 사항** → 마무리 인사 순서로 쓰여요.',
    '규칙 문장에는 수동태(must be returned, are not allowed)와 명령문(Please bring …)이 많이 나와요. 사물이 주어면 수동태부터 의심해요.',
    '문장 넣기 빈칸은 바로 앞 문장과 **같은 화제**를 이어 가는 문장을 골라요. 글의 목적과 관계없는 사실(건물 역사, 일반 상식)은 오답이에요.'],
  B3: ['기사는 무슨 일이 있었는지(사실) → 왜·어떻게 → 사람들의 반응 → 앞으로의 계획 순서가 많아요. 광고는 무엇을 → 장점 → 조건(날짜·가격·할인) → 행동 권유(Sign up, Visit us) 순서예요.',
    '기사에는 시간 단서가 많아요. Since + 과거 시점 → 현재완료, last month → 과거, next year → 미래. 주어의 수도 확인해요(the number of → 단수).',
    '광고 마지막 문장은 주로 **명령문**(Come visit us!, Don\'t miss …)이에요.']
};
