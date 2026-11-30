/* d13：P.24 Common Interview Questions（A 習慣與興趣 1–10、B 小學生活 11–17）
   每題 3 個示範答案：精簡版 / 標準版 / 進階版，沿用 DEMO_BANK 彈窗。
   示範資料依課件設定：Mary、荃灣官立小學（Tsuen Wan Government Primary School）。 */
(function (W) {
  var bank = W.DEMO_BANK = W.DEMO_BANK || {};
  W.Q_DEMO = W.Q_DEMO || {};

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  var LABELS = ['精簡版', '標準版', '進階版'];

  function add(key, question, list) {
    bank[key] = {
      title: '示範：' + question,
      demos: list.map(function (pair, i) {
        return { label: LABELS[i], html: pair[0], zh: pair[1] };
      })
    };
    W.Q_DEMO[slug(question)] = key;
  }

  /* ---------------------------------------------------------------- A. 習慣與興趣 */
  add('q24:01', 'What do you usually do in your spare time?', [
    ['In my spare time, I usually read English storybooks or play basketball with my classmates.',
     '空閒時我通常看英文故事書，或和同學打籃球。'],
    ['In my spare time, I usually read English storybooks and play basketball with my classmates. After I finish my homework, I go to the playground for about half an hour, and at weekends I read at home with my sister.',
     '空閒時我通常看英文故事書、和同學打籃球。做完功課後，我會到操場玩大約半小時；週末則在家和妹妹一起看書。'],
    ['My spare time is fairly simple: reading and basketball. Reading gives me quiet thinking time, while basketball keeps me active and teaches me to work with others. After homework I play for about thirty minutes, and before bed I read for twenty minutes. I think a good spare time has both a still part and a moving part.',
     '我的空閒時間很簡單：看書和打籃球。看書讓我有安靜思考的時間，打籃球讓我保持活力，也教會我和別人合作。做完功課後我會玩大約三十分鐘，睡前再看二十分鐘書。我覺得好的餘暇應該有「靜」的部分，也有「動」的部分。']
  ]);

  add('q24:02', 'Which festival do you like most, and why?', [
    ['I like the Mid-Autumn Festival most, because I can eat mooncakes and play with lanterns.',
     '我最喜歡中秋節，因為可以吃月餅和玩燈籠。'],
    ['I like the Mid-Autumn Festival most. My family go to the park with lanterns, and we share mooncakes under the moon. It is a warm time because everyone slows down and sits together.',
     '我最喜歡中秋節。我們一家人會帶燈籠到公園，在月光下分月餅吃。那是一段溫暖的時間，因為大家都會慢下來，坐在一起。'],
    ['I like the Mid-Autumn Festival most, not mainly for the mooncakes but for the pace of it. My family walk to the park with lanterns, and for one evening nobody is in a hurry. My grandmother tells us the story of Chang E, and I realise the festival is really about being together. That is why it stays with me after the lanterns go out.',
     '我最喜歡中秋節，主因不是月餅，而是它的節奏。我們一家帶燈籠走到公園，那一晚沒有人趕時間。祖母會講嫦娥的故事，我才明白這個節日真正講的是團聚。所以燈籠熄了之後，那晚仍留在我心裡。']
  ]);

  add('q24:03', 'What do you enjoy doing when you are not studying?', [
    ['When I am not studying, I enjoy singing in the school choir.',
     '不溫書時，我喜歡在學校合唱團唱歌。'],
    ['When I am not studying, I enjoy singing in the school choir and drawing. Singing helps me relax after a busy week, and drawing lets me put my ideas on paper quietly.',
     '不溫書時，我喜歡在學校合唱團唱歌和畫畫。唱歌讓我在忙碌一週後放鬆，畫畫則讓我安靜地把想法放到紙上。'],
    ['When I am not studying, I sing in the school choir and draw. Choir is my favourite because it is the one activity where I cannot succeed alone — the whole group has to breathe and listen together. Drawing is the opposite: it is completely mine and very quiet. Having one loud hobby and one quiet hobby keeps me balanced.',
     '不溫書時，我會參加合唱團和畫畫。合唱團是我最喜歡的，因為那是唯一不能靠自己成功的活動——整隊人要一起呼吸、一起聆聽。畫畫剛好相反：完全屬於我自己，非常安靜。有一個熱鬧的興趣、一個安靜的興趣，讓我保持平衡。']
  ]);

  add('q24:04', 'How often do you visit the library?', [
    ['I visit the library about twice a month, usually at the weekend.',
     '我大約每月去圖書館兩次，通常在週末。'],
    ['I visit the library about twice a month, usually on Saturday morning. I borrow two or three books each time, and I also use the quiet reading room to finish my book reports.',
     '我大約每月去圖書館兩次，通常在星期六早上。每次借兩三本書，也會用安靜的閱讀室完成讀書報告。'],
    ['I visit the library about twice a month, but I go with a purpose: I borrow two or three books and finish my reading there. I have learned to choose books that are a little harder than my level, because the librarian once told me that a book you finish too easily does not teach you much. The library has become the place where I read things I would not pick up at home.',
     '我大約每月去圖書館兩次，但每次都有目的：借兩三本書，並在館內讀完。我學會選比自己的程度稍難一點的書，因為圖書館主任曾說，太容易讀完的書教不到你什麼。圖書館已成為我讀那些在家裡不會拿起的書的地方。']
  ]);

  add('q24:05', 'What is your favourite book?', [
    ['My favourite book is Charlotte\'s Web, because the friendship in it is very touching.',
     '我最喜歡《夏綠蒂的網》，因為書中的友情很感人。'],
    ['My favourite book is Charlotte\'s Web by E. B. White. It tells how a spider saves a pig\'s life through clever words. I like it because it shows that a small, quiet character can be the bravest one.',
     '我最喜歡 E. B. White 的《夏綠蒂的網》。故事講一隻蜘蛛用聰明的字句救了一隻小豬。我喜歡它，因為它說明一個安靜、微小的人物也可以是最勇敢的。'],
    ['My favourite book is Charlotte\'s Web. On the surface it is a story about a spider saving a pig, but what stays with me is the idea that friendship is shown through action, not words. Charlotte never says she is a good friend; she simply keeps writing for Wilbur until the end. I read it twice, and the second time I noticed how much courage it takes to help someone quietly.',
     '我最喜歡《夏綠蒂的網》。表面上是蜘蛛救小豬的故事，但真正留在我心裡的是「友情要用行動證明，不是用說話」。夏綠蒂從沒說自己是好朋友，她只是一直為 Wilbur 寫字，直到最後。我讀了兩次，第二次才發現，安靜地幫一個人需要多大的勇氣。']
  ]);

  add('q24:06', 'How often do you watch television?', [
    ['I watch television about twice a week, usually after I finish my homework.',
     '我大約每週看兩次電視，通常在完成功課之後。'],
    ['I watch television about twice a week, for thirty to forty minutes at a time. My parents and I agree that homework and sleep come first, so I usually watch after dinner on Friday and Saturday.',
     '我大約每週看兩次電視，每次三十至四十分鐘。我和父母有共識：功課和睡眠優先，所以我通常在星期五、六晚飯後才看。'],
    ['I watch television about twice a week, and we have a family rule: screens wait until homework is done. Thirty to forty minutes is usually enough for me; longer than that and I stop paying attention anyway. I would rather watch one good programme properly than sit in front of the television all evening.',
     '我大約每週看兩次電視，家裡有規矩：做完功課才碰屏幕。三十至四十分鐘對我來說通常已足夠；再長一點我就會開始不專心。我寧願好好看一個好節目，也不願整晚坐在電視前。']
  ]);

  add('q24:07', 'What is your favourite TV programme or show, and why?', [
    ['My favourite programme is Blue Planet, because the underwater scenes are beautiful.',
     '我最喜歡的節目是《藍色地球》，因為水底畫面很漂亮。'],
    ['My favourite programme is Blue Planet, a nature documentary. The photography is beautiful, and I learn something new in every episode — for example, how coral reefs support so many kinds of fish.',
     '我最喜歡的節目是自然紀錄片《藍色地球》。畫面很美，每一集都學到新東西——例如珊瑚礁怎樣養活那麼多種魚類。'],
    ['My favourite programme is Blue Planet. I like it because it makes me care about things I will never see in person. When an episode showed how plastic harms sea animals, I stopped using so much plastic at home. A programme that changes what you do, not just what you know, seems to me a very good one.',
     '我最喜歡《藍色地球》。我喜歡它，因為它讓我關心一些我一生都不會親眼看見的事物。有一集講塑膠如何傷害海洋生物後，我在家裡減少用塑膠。一個能改變你行為、而不只是增加知識的節目，我覺得非常難得。']
  ]);

  add('q24:08', 'Do you enjoy going online, and how often do you play computer or video games?', [
    ['Yes, I enjoy going online for information. I play computer games only at weekends, for about half an hour.',
     '我喜歡上網找資料。我只在週末玩電腦遊戲，大約半小時。'],
    ['Yes, I enjoy going online, mainly for school projects and reading. I play computer games about once a week, usually for thirty minutes at the weekend, and I always ask my parents first.',
     '我喜歡上網，主要是做專題研習和閱讀。我大約每週玩一次電腦遊戲，通常週末玩三十分鐘，而且一定先問父母。'],
    ['I enjoy going online, but I treat it as a tool rather than a place to stay. I use it for project research and for reading about basketball. Gaming is a weekend treat — about thirty minutes, agreed with my parents beforehand. I noticed that when I play longer, I am slower the next morning, so I keep the limit myself rather than waiting to be told.',
     '我喜歡上網，但我把它當工具，而不是待著的地方。我用它做專題資料搜集、看籃球消息。打機是週末的獎勵——大約三十分鐘，事先和父母說好。我發現玩得太久，第二天早上反應會變慢，所以我自己守住這個時限，而不是等人來管。']
  ]);

  add('q24:09', 'Which websites do you regularly visit, and why?', [
    ['I regularly visit our school e-learning site and the public library website.',
     '我經常瀏覽學校的網上學習平台和公共圖書館網站。'],
    ['I regularly visit three sites: our school e-learning platform for homework, the Hong Kong Public Libraries site to reserve books, and a children\'s science site for project ideas. I visit them with a clear purpose, not just to pass the time.',
     '我經常瀏覽三個網站：學校網上學習平台（做功課）、香港公共圖書館網站（預約書籍），以及一個兒童科學網站（找專題靈感）。我上這些網站都有明確目的，不是純粹打發時間。'],
    ['I regularly visit our school e-learning platform, the public library website and a science site for young readers. What I like about them is that each one answers a real need: homework, books, curiosity. I try to avoid sites that keep showing me things I did not ask for, because I would rather spend ten minutes on something useful than an hour on something easy.',
     '我經常瀏覽學校網上學習平台、公共圖書館網站，以及一個給年輕讀者的科學網站。我喜歡它們，因為各自回應真實需要：功課、書本、好奇心。我盡量避開那些不斷推送我沒要求的內容的網站，因為我寧願花十分鐘在有用的東西上，也不想花一小時在容易的東西上。']
  ]);

  add('q24:10', 'Do you collect stamps, or any other items?', [
    ['I do not collect stamps, but I collect bookmarks from different libraries.',
     '我沒有集郵，但我會收集不同圖書館的書籤。'],
    ['I do not collect stamps, but I collect bookmarks and ticket stubs from places I have visited. Each one reminds me of a book or a trip, and my collection fits in a small box on my desk.',
     '我沒有集郵，但我收集書籤，以及去過的地方的票尾。每一張都讓我記得一本書或一次旅行，整個收藏放在書桌上一個小盒子裡。'],
    ['I do not collect stamps, but I keep bookmarks and ticket stubs. I like that they cost almost nothing yet hold a memory: a bookmark from the library where I first read Charlotte\'s Web, a ticket from the science museum. My collection is small, but I can tell the story of every piece, which I think is the real point of collecting.',
     '我沒有集郵，但我保留書籤和票尾。我喜歡它們幾乎不花錢，卻承載一段記憶：第一次讀《夏綠蒂的網》那間圖書館的書籤、科學館的門票。我的收藏不多，但每一件我都能說出故事——我覺得這才是收藏真正的意義。']
  ]);

  /* ---------------------------------------------------------------- B. 小學生活 */
  add('q24:11', 'What is the name of your primary school?', [
    ['My primary school is Tsuen Wan Government Primary School.',
     '我的小學是荃灣官立小學。'],
    ['My primary school is Tsuen Wan Government Primary School. I have studied there for six years, and I am proud to be a prefect in my final year.',
     '我的小學是荃灣官立小學。我在那裡讀了六年，最後一年還擔任風紀，我很自豪。'],
    ['My primary school is Tsuen Wan Government Primary School. Six years there have shaped how I study and how I treat people. As a prefect this year, I have learned that a school is not just buildings and lessons — it is the way older students look after younger ones. I hope to bring that habit to my secondary school.',
     '我的小學是荃灣官立小學。六年在那裡的生活，塑造了我讀書的方式和待人的方式。今年做風紀，我體會到學校不只是課室和課本，而是高年級同學照顧低年級同學的那份文化。我希望把這個習慣帶到中學。']
  ]);

  add('q24:12', 'Do you enjoy going to your school, and why? / Why not?', [
    ['Yes, I enjoy going to my school, because my teachers are patient and my classmates are friendly.',
     '我喜歡上學，因為老師有耐性，同學又友善。'],
    ['Yes, I enjoy going to my school. My teachers explain things patiently, and my classmates are friendly. I also like the choir, which gives me something to look forward to every week.',
     '我很喜歡上學。老師講解很有耐性，同學也友善。我也喜歡合唱團，每星期都有值得期待的事。'],
    ['Yes, I enjoy going to my school, though not every day is easy. What I value most is that teachers here explain until you understand, instead of moving on. The choir has also taught me that being part of something bigger than my own marks feels good. If I could change one thing, I would add more time for sports, but on the whole I am happy to walk through that gate.',
     '我很喜歡上學，雖然不是每天都輕鬆。我最珍惜的是這裡的老師會講到你明白為止，而不是趕進度。合唱團也教會我：屬於一件比自己的分數更大的事，感覺很好。如果要改一件事，我會增加體育時間；但整體來說，我很樂意走進那道校門。']
  ]);

  add('q24:13', 'What is your favourite subject, and what makes it so appealing to you?', [
    ['My favourite subject is English, because I enjoy reading stories in English.',
     '我最喜歡英文，因為我喜歡讀英文故事。'],
    ['My favourite subject is English. I enjoy reading stories and poems, and I like that a single word can change the feeling of a whole sentence. My teacher also lets us act out dialogues, which makes the lesson lively.',
     '我最喜歡英文。我喜歡讀故事和詩，也喜歡一個字就能改變整句感覺的微妙。老師還會讓我們演對話，令課堂很生動。'],
    ['My favourite subject is English, but not because it is easy. I like it because it gives me a second way to think. When I read Charlotte\'s Web in English, I noticed ideas that the Chinese version did not carry in the same way. Learning to choose the right word is like solving a puzzle with feelings. That is why I never mind spending extra time on it.',
     '我最喜歡英文，但不是因為它容易。我喜歡它，因為它給我第二種思考方式。讀英文版《夏綠蒂的網》時，我發現有些意思中文版並沒有以同樣方式帶出來。學會選對一個字，就像解一個有感情的謎題。所以我從不介意多花時間。']
  ]);

  add('q24:14', 'Apart from your favourite, what other subjects do you enjoy, and why?', [
    ['Apart from English, I also enjoy Maths, because I like solving problems.',
     '除了英文，我也喜歡數學，因為我喜歡解難。'],
    ['Apart from English, I enjoy Maths. I like that there is always a correct answer, and that a difficult question can be solved step by step if I stay calm.',
     '除了英文，我喜歡數學。我喜歡它總有正確答案，也喜歡只要冷靜，難題可以一步一步解開。'],
    ['Apart from English, I enjoy Maths — a strange pair, I know. English is open and full of choices; Maths is exact. I like the switch between them: after writing an essay I enjoy the certainty of an equation. Maths has also taught me patience, because the answer rarely comes on the first attempt.',
     '除了英文，我喜歡數學——這組合有點奇怪。英文開放、充滿選擇；數學精確。我喜歡兩者之間的切換：寫完文章後，我享受方程式的確定感。數學也教會我耐性，因為答案很少第一次就出現。']
  ]);

  add('q24:15', 'When and where do you usually complete your homework?', [
    ['I usually do my homework at home, from about four thirty to six o\'clock.',
     '我通常在家做功課，大約四時半到六時。'],
    ['I usually do my homework at the desk in my room, from about four thirty to six, after a short snack. I start with the subject I find hardest, while I still have energy.',
     '我通常在自己房間的書桌做功課，吃點小食後，大約四時半至六時。我會先做最難的科目，因為那時還有精神。'],
    ['I do my homework at my desk at home, usually from about four thirty to six. I have learned to start with the hardest subject and leave the easier ones for later, because my concentration is best right after a snack and a short rest. If a piece of work takes longer, I stop at six anyway and finish after dinner — working tired only means working twice.',
     '我在家中的書桌做功課，通常大約四時半至六時。我學會先做最難的科目，把容易的留到後面，因為吃過小食、稍作休息後，我的專注力最好。如果功課做不完，我六時仍會停下，晚飯後再完成——疲倦時做，等於要做兩次。']
  ]);

  add('q24:16', 'Do you play any musical instruments? What do you enjoy most — or find most challenging — about playing them?', [
    ['I play the piano. I enjoy it most when a piece finally sounds smooth, and the hardest part is keeping a steady rhythm.',
     '我彈鋼琴。最享受的是一首曲終於彈得流暢，最難的是保持穩定節奏。'],
    ['I play the piano and I sing in the school choir. What I enjoy most is the moment a piece suddenly flows without me thinking about each note. The most challenging part is keeping a steady rhythm when I am nervous, so I practise with a metronome.',
     '我彈鋼琴，也在學校合唱團唱歌。最享受的是忽然之間整首曲順起來、不用再想每一個音的那一刻。最難的是緊張時仍要保持穩定節奏，所以我會用節拍器練習。'],
    ['I play the piano and sing in the school choir. Playing an instrument has taught me something that marks cannot: progress is invisible for weeks and then suddenly obvious. What I enjoy most is that moment of flow; what I find hardest is the patience before it. In choir I also learned to listen more than to sing, which changed how I practise alone.',
     '我彈鋼琴，也在學校合唱團唱歌。學樂器教會我一件分數教不到的事：進步可能幾星期都看不見，然後忽然明顯。我最享受那種順起來的一刻；最難的是之前那份耐性。在合唱團我也學會「聽」比「唱」更多，這改變了我獨自練習的方式。']
  ]);

  add('q24:17', 'Do you participate in any sports at school, and what do you like or dislike about them?', [
    ['I play basketball at school. I like the teamwork, but I do not like the early morning training.',
     '我在學校打籃球。我喜歡團隊合作，但不喜歡大清早練習。'],
    ['I am on the school basketball team. What I like most is that a good pass matters as much as a good shot, so everyone has a part. What I dislike is the early morning training, though I admit it makes me sharper for the day.',
     '我是學校籃球隊成員。我最喜歡的是好的傳球和好的射球同樣重要，所以每個人都有角色。我不喜歡大清早練習，但我承認它令我整天更清醒。'],
    ['I am on the school basketball team. I like it because it is the one place where being quick does not matter as much as being reliable — a teammate who always turns up and always passes is worth more than a player who scores alone. I dislike early training less than I used to, because I have noticed it makes my mornings better. Sport, for me, is mostly about trusting people.',
     '我是學校籃球隊成員。我喜歡它，因為在那裡「可靠」比「快」更重要——一個每次都出席、每次都傳球的隊友，比一個只顧自己入球的球員更有價值。我現在沒有以前那麼討厭晨操，因為我發現它令我的早上更好。對我來說，運動主要是關於信任別人。']
  ]);
})(window);
