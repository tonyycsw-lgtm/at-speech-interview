/* d14：P.25 英文題（18–24）三種示範答案；P.26 中文題（1–19）三種示範作答。
   英文題用 slug 註冊 Q_DEMO（與 P.24 相同機制）；中文題由 ol item 的 demo 屬性指定鍵。 */
(function (W) {
  var bank = W.DEMO_BANK = W.DEMO_BANK || {};
  W.Q_DEMO = W.Q_DEMO || {};

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  var EN = ['精簡版', '標準版', '進階版'];
  var ZH = ['精簡版', '標準版', '進階版'];

  function addEn(key, question, list) {
    bank[key] = {
      title: '示範：' + question,
      demos: list.map(function (pair, i) {
        return { label: EN[i], html: pair[0], zh: pair[1] };
      })
    };
    W.Q_DEMO[slug(question)] = key;
  }

  function addZh(key, question, list) {
    bank[key] = {
      title: '示範作答：' + question,
      demos: list.map(function (text, i) {
        return { label: ZH[i], html: text };
      })
    };
  }

  /* ---------------------------------------------------------------- P.25 B 續 */
  addEn('q25:18', 'Have you won any awards or prizes? Please tell me about them.', [
    ['I received the Best Progress Award last year, and a Merit in the Speech Festival.',
     '我去年獲得最佳進步獎，並在朗誦節取得優異獎。'],
    ['I received the Best Progress Award last year. It meant a lot to me because it was not about being the best in the class, but about improving steadily. I also won a Merit in the Hong Kong Schools Speech Festival, where I recited a poem on stage.',
     '我去年獲得最佳進步獎。這個獎對我意義重大，因為它不是比誰最好，而是肯定穩步的進步。我也在香港學校朗誦節取得優異獎，在台上朗誦了一首詩。'],
    ['My main award is the Best Progress Award. I mention it last, because what I remember is not the certificate but the term before it: I had dropped to fifteenth place, and I decided to review my mistakes every week instead of just working longer. I also have a Merit from the Speech Festival, which taught me that a quiet voice can still fill a hall.',
     '我最重要的獎項是最佳進步獎。我最後才提它，因為我記得的不是那張證書，而是之前那個學期：我跌到第十五名，於是我決定每週檢視自己的錯，而不是單純讀得更久。我也有朗誦節優異獎，它教會我：安靜的聲音也可以充滿整個禮堂。']
  ]);

  addEn('q25:19', 'Who is your favourite teacher, and why do you look up to them?', [
    ['My favourite teacher is Miss Lee, my English teacher. She is patient and always explains until I understand.',
     '我最喜歡李老師，她教英文。她很有耐性，總會講到我明白為止。'],
    ['My favourite teacher is Miss Lee, my English teacher. She never moves on until the whole class understands, and she lets us act out dialogues so the lesson feels alive. I look up to her because she treats every student as capable.',
     '我最喜歡李老師，她教英文。她一定講到全班都明白才繼續，又讓我們演對話，令課堂很有生氣。我敬仰她，因為她相信每個學生都有能力。'],
    ['My favourite teacher is Miss Lee. I admire her not for being nice, but for being fair. When I once gave a wrong answer in front of the class, she did not correct me quickly; she asked me a smaller question so I could find the answer myself. That taught me more than the grammar point did. I look up to teachers who make students think rather than simply listen.',
     '我最喜歡李老師。我敬仰她不是因為她和藹，而是因為她公平。有一次我在全班面前答錯，她沒有立刻糾正我，而是問我一個更小的問題，讓我自己找到答案。那一次學到的，比那個文法點更多。我敬仰讓學生思考、而不只是聽講的老師。']
  ]);

  addEn('q25:20', 'How do you plan to commute to our school every day, and how long will the journey take?', [
    ['I would take one bus and walk for a few minutes. The journey takes about twenty-five minutes.',
     '我會搭一程巴士，再走幾分鐘。車程大約二十五分鐘。'],
    ['I plan to take bus route 39M and then walk for about five minutes. The whole journey takes around twenty-five minutes, so I would leave home at seven fifteen to arrive before eight.',
     '我計劃搭 39M 巴士，再走大約五分鐘。全程大約二十五分鐘，所以我會七時十五分離家，八時前到校。'],
    ['I plan to take one bus and then walk, about twenty-five minutes in total. I have checked the route on a normal weekday, not just on a quiet Sunday, because a journey that works in the holidays can fail on a school morning. I would leave at seven fifteen, which gives me a buffer for traffic, so that I arrive calm rather than rushed.',
     '我計劃搭一程巴士再走路，全程約二十五分鐘。我是平日實地試過這條路線，而不是只在清閒的星期日試，因為假期可行的路線，上學日可能行不通。我會七時十五分出發，留一點塞車的緩衝，讓自己從容到校，而不是趕住入閘。']
  ]);

  addEn('q25:21', 'If you were to miss your usual bus or train, what alternative arrangements would you make to ensure you arrive on time?', [
    ['If I missed my bus, I would take the next one and inform my parents.',
     '如果錯過巴士，我會搭下一班，並通知父母。'],
    ['If I missed my usual bus, I would not wait long: I would take the next bus and, if it were late, switch to the MTR at the nearest station. I would also message my parents so they know where I am.',
     '如果我錯過慣常的巴士，我不會久等：我會搭下一班，若時間趕不上，就在最近的站轉乘地鐵。我也會傳訊息給父母，讓他們知道我在哪裡。'],
    ['Missing a bus is a small problem that becomes a big one only if you freeze. My plan is to keep a second route in mind — the MTR from the nearest station — and to leave fifteen minutes earlier than strictly necessary, because the buffer is what I am really relying on. If I were still late, I would call the school office before the bell, not after, because being late is forgivable but not telling anyone is not.',
     '錯過巴士本是小事，真正令它變大事的，是呆住不動。我的辦法是心裡預備第二條路線——最近的站轉地鐵——並比實際需要早十五分鐘出門，因為我真正依賴的是那個緩衝。如果真的趕不上，我會在鐘聲前打電話回校，而不是之後才說，因為遲到可以原諒，不通知就不可以。']
  ]);

  addEn('q25:22', 'How do you intend to manage your travel time productively, or do you see it as a chance to wind down?', [
    ['I would use the journey to listen to English or read, and also to rest a little.',
     '我會利用車程聽英文或看書，也會稍作休息。'],
    ['I would divide the journey: ten minutes reading or listening to English, and the rest resting. Reading on a bus is not always comfortable, so I would keep a short podcast or a vocabulary list for the moving part.',
     '我會把車程分兩段：十分鐘看書或聽英文，其餘時間休息。在巴士上看書不一定舒服，所以移動的那段我會聽短節目或背單字表。'],
    ['I see the journey as both, and I think that is the honest answer. The morning ride is for light revision — a podcast or a vocabulary list — because arriving already thinking in English helps me in the first lesson. The ride home is for nothing at all; after a full day, trying to study on a crowded bus only makes me tired for the evening.',
     '我覺得兩者都是，而這才是誠實的答案。早上那一程用來輕鬆溫習——聽節目或看單字表——因為到校時已在用英文思考，對第一堂有幫助。放學那一程什麼都不做；上了一整天課，在擠迫的車上硬要溫習，只會令我整晚疲倦。']
  ]);

  addEn('q25:23', 'Are you used to travelling independently, or do you usually rely on your parents to take you to school?', [
    ['I am used to travelling independently. I have taken the bus to school by myself since last year.',
     '我習慣自己出行。由去年開始，我已自己搭巴士上學。'],
    ['I am fairly used to travelling independently. Since last year I have taken the bus to school alone, and I know the route well, including which stop to get off at when it rains.',
     '我算習慣自己出行。由去年起我已獨自搭巴士上學，路線很熟，連下雨時該在哪個站下車都清楚。'],
    ['I am used to travelling independently, but I would not say I never rely on my parents. I take the bus alone most days; on days when I have a heavy bag or a late activity, my parents pick me up. Independence, to me, is knowing when to manage alone and when to ask for help.',
     '我習慣自己出行，但我不會說我從不靠父母。大部分日子我自己搭巴士；遇到書包很重或有活動延遲，父母會接我。對我來說，獨立是知道什麼時候自己處理，什麼時候該請人幫忙。']
  ]);

  addEn('q25:24', 'How do you plan to adjust your daily routine to balance a potentially longer commute with your extracurricular activities?', [
    ['I would start my homework earlier and keep my activities to two days a week.',
     '我會早一點開始做功課，並把課外活動維持在每週兩天。'],
    ['If my commute becomes longer, I would move my homework earlier and keep choir and basketball to two afternoons a week. I would also sleep half an hour earlier, because a longer day needs more rest, not less.',
     '如果車程變長，我會把做功課的時間提前，並把合唱團和籃球維持在每週兩個下午。我也會提早半小時睡，因為更長的一天需要更多休息，而不是更少。'],
    ['A longer commute does not remove time; it moves it. My plan is to protect three fixed things — sleep, homework, and one activity — and to let the rest be flexible. I would do homework on the train if I can, keep choir and basketball to two afternoons, and accept that some weeks will be busier than others. A routine that cannot bend will break; one that bends can last.',
     '更長的車程不是拿走時間，而是把時間搬了位置。我的做法是守住三件固定的事——睡眠、功課、一項活動——其餘保持彈性。可以的話我會在車上做功課，合唱團和籃球維持每週兩個下午，並接受有些星期會特別忙。不能彎的作息會斷，能彎的才能長久。']
  ]);

  /* ---------------------------------------------------------------- P.26 中文題 */
  addZh('q26:01', '請介紹一下你自己。', [
    '你好，我叫 Mary，就讀荃灣官立小學六年級。我喜歡閱讀和打籃球，也在學校合唱團唱歌。',
    '你好，我叫 Mary，就讀荃灣官立小學六年級，在班上擔任風紀。我喜歡閱讀，尤其英文故事；也喜歡打籃球和唱歌。我做事比較認真，認定要做的事會堅持到底，希望在中學認識更多新朋友。',
    '你好，我叫 Mary，就讀荃灣官立小學六年級，今年擔任風紀。我最大的特點是「肯做到底」：去年成績一度滑落，我沒有放棄，而是每週檢視自己的錯，最後拿到最佳進步獎。我喜歡閱讀、籃球和合唱，因為它們分別教我靜心、合作和聆聽。我相信自己不算最聰明，但願意一步一步把事情做好。'
  ]);

  addZh('q26:02', '你為什麼希望入讀本校？', [
    '我希望入讀貴校，因為貴校校風淳樸，重視學生的全面發展。',
    '我希望入讀貴校，因為我欣賞貴校重視全人發展：不只看成績，也看重品格和服務。我在小學做風紀時，體會到幫助別人與自己進步同樣重要，這一點與貴校的校訓很接近。',
    '我希望入讀貴校，原因不是排名，而是我在開放日看到的細節：學長向我們介紹校園時，不是背稿，而是說得出自己喜歡哪一科、哪一位老師。那種真實的投入，比任何宣傳都吸引我。我希望在這樣的環境裡，成為一個既讀得好、也肯承擔的人。'
  ]);

  addZh('q26:03', '如果成為本校的學生，你期望自己在學校達成哪些成就？', [
    '我期望在學業上保持穩定進步，並參加一項校隊或服務團體。',
    '我期望在三方面有成果：第一，學業上穩定進步，尤其英文；第二，加入合唱團或籃球隊，為學校出一分力；第三，高年級時擔任風紀或服務生，照顧低年級同學。',
    '我不敢說要拿什麼獎，但我有三個具體目標：把英文由「喜歡」變成「擅長」，用朗誦或演講比賽來驗證；在校隊裡做到可靠，而不是只求出場；到高年級時帶着新生認識校園，就像今天學長帶我一樣。成就對我來說，是別人可以信任我。'
  ]);

  addZh('q26:04', '請介紹你的家庭。', [
    '我與父母同住，是家中最大的孩子，有一個弟弟。我們相處融洽。',
    '我與父母和一個弟弟同住，是家中最大的孩子。爸爸工作忙碌，媽媽細心照顧我們。因為是姐姐，我會幫忙照顧弟弟，也學會了先想別人。',
    '我家有爸爸、媽媽、一個弟弟和我。我是最大的孩子，所以從小要學會負責任：弟弟做功課時我會陪他，家裡有事我會主動分擔。父母很少責罵我，但會跟我講道理，這令我明白守信與承擔的重要。'
  ]);

  addZh('q26:05', '你長大後想從事什麼職業？', [
    '我長大後想成為一位英文老師。',
    '我長大後想成為一位英文老師，因為我喜歡閱讀，也喜歡把明白的事情講給別人聽。我會先在課室裡幫同學解釋難題，從中知道自己是否真的懂。',
    '我想成為英文老師，但不是因為喜歡教書那麼簡單。我發現自己講解一道題給同學聽的時候，才會真正明白自己哪裡不清楚。教，其實是最好的學。我也希望成為那種不會只叫學生「記住」的老師，而是讓學生自己想通。'
  ]);

  addZh('q26:06', '你對我們學校有多少認識？', [
    '我知道貴校歷史悠久，校風樸實，學生既有禮貌也有自信。',
    '我從校網和開放日認識貴校：貴校重視全人發展，課外活動和服務機會都很多，學長介紹時也很有自信、有禮貌。這是我對貴校最深刻的印象。',
    '我對貴校的認識主要來自三處：校網上的辦學理念、開放日看到的校園，以及和學長的對話。令我最深刻的是學長說得出自己喜歡哪一科、為什麼，那種投入不是背出來的。我理解貴校不是只看分數，而是希望學生有承擔、有禮貌，這正是我嚮往的。'
  ]);

  addZh('q26:07', '請介紹你就讀的小學。', [
    '我就讀荃灣官立小學，校舍不算大，老師很有耐性，同學之間相處融洽。',
    '我就讀荃灣官立小學，在那裡讀了六年。學校重視閱讀，也鼓勵我們參加朗誦和體育活動。我在合唱團和籃球隊度過很多時光，也在今年擔任風紀。',
    '我就讀荃灣官立小學。六年裡，學校給我最重要的一課不是課本，而是「照顧人」：今年做風紀，我要提醒低年級同學排隊、幫他們找課室，才明白學校是靠人與人之間的照顧運作的。我也在合唱團學會聆聽，在籃球隊學會可靠。這些都是我帶得走的東西。'
  ]);

  addZh('q26:08', '如果可以向我們問一個問題，你會問什麼？', [
    '我想問：如果我在貴校遇到學習上的困難，學校會怎樣幫助我？',
    '我想問：貴校最希望學生帶走的是什麼？是成績，還是某一種態度？因為我想知道，自己應該朝哪個方向努力。',
    '我想問一個比較具體的問題：貴校有沒有讓新生參與的服務或學長計劃？我在小學做風紀時，發現「被需要」會令一個學生長得很快。如果貴校有這樣的安排，我希望能早一點加入，而不是等到高年級。'
  ]);

  addZh('q26:09', '請介紹一本你看過的書（內容／讀後感）。', [
    '我看過《夏綠蒂的網》，講一隻蜘蛛用寫字救了一隻小豬，很感人。',
    '我看過《夏綠蒂的網》。故事講小豬 Wilbur 將要被宰，蜘蛛夏綠蒂在網上寫字，令人相信牠是一隻特別的豬，最後救了牠。我最感動的是夏綠蒂從不說自己偉大，只是一直默默地做。',
    '我看過《夏綠蒂的網》。表面是蜘蛛救小豬，但真正打動我的是「友情要用行動證明」。夏綠蒂從沒說自己是好朋友，她只是一直寫、一直寫，直到生命結束。我讀了兩次，第二次才發現：安靜地幫一個人，其實需要很大的勇氣。'
  ]);

  addZh('q26:10', '你為什麼認為自己適合入讀本校？', [
    '我認為自己適合貴校，因為我守規矩、肯努力，也願意幫助同學。',
    '我認為自己適合貴校，因為貴校重視全人發展，而我不只在成績上努力，也參與合唱團、籃球和風紀服務。我做事可靠，答應的事會做到。',
    '我不會說自己最好，但我有兩點與貴校很配合：一是肯承擔，做風紀時我風雨不改地當值；二是肯改，成績滑落時我會找出原因，而不是找藉口。我相信一所重視品格的學校，需要的正是這種願意一步一步改進的學生。'
  ]);

  addZh('q26:11', '你每天通常幾點起床？', [
    '我每天大約六時四十五分起床，七時十五分離家。',
    '我每天大約六時四十五分起床，梳洗、吃早餐後，七時十五分離家搭巴士。早一點起床，我就不用趕，出門時也從容。',
    '我每天六時四十五分起床。這個時間不是隨便定的：我試過七時才起床，結果整天都在趕，連早餐也吃不下。早十五分鐘，我可以好好吃早餐、檢查書包，出門時心情也穩定。小事做得好，整天都會順。'
  ]);

  addZh('q26:12', '你喜歡吃什麼食物？為什麼？', [
    '我喜歡吃媽媽煮的番茄炒蛋，簡單又好味。',
    '我喜歡吃媽媽煮的番茄炒蛋，酸酸的番茄配滑蛋，很開胃。我也喜歡吃水果，尤其香蕉，方便又有營養。',
    '我最喜歡媽媽煮的番茄炒蛋。它很普通，但每次放學回家聞到那個味道，就知道有人在家等我。食物對我不只是味道，還是一種安心。我也會盡量吃得均衡，因為媽媽說身體好才有精神讀書。'
  ]);

  addZh('q26:13', '你有什麼興趣或嗜好？', [
    '我喜歡閱讀和打籃球，也在學校合唱團唱歌。',
    '我喜歡閱讀、打籃球和唱歌。閱讀讓我靜下來，籃球讓我保持活力，合唱團則教我聆聽別人。三樣興趣剛好一靜一動，讓我不會太偏。',
    '我的興趣是閱讀、籃球和合唱。它們看似無關，其實互相補足：閱讀教我靜心思考，籃球教我與人合作，合唱教我「聽」比「唱」更重要。我最喜歡的是合唱，因為它是我唯一不能靠自己成功的活動。'
  ]);

  addZh('q26:14', '你有參加課外活動嗎？／你最喜歡的課外活動是什麼？', [
    '我有參加合唱團和籃球隊，最喜歡合唱團。',
    '我有參加學校合唱團和籃球隊，最喜歡合唱團。我們每年都會參加比賽，練習時要一起呼吸、一起收聲，慢慢就學會配合。',
    '我有參加合唱團和籃球隊，最喜歡合唱團。合唱最難的不是唱得靚，而是「一齊」：一個人快半拍，整首歌就散了。我在合唱團學到的，是把自己的聲音放進別人的聲音裡。這種能力，在課室分組討論時也用得上。'
  ]);

  addZh('q26:15', '你認為自己是一個活潑的人，還是一個害羞的人？', [
    '我認為自己兩方面都有：熟絡時很活潑，面對新朋友會先觀察。',
    '我認為自己兩方面都有。在合唱團和球隊裡我很投入、很敢講；但面對陌生人，我會先觀察一陣，準備好才開口。我不覺得害羞是缺點，它令我講話前先想清楚。',
    '我不會只揀一邊。熟悉的人面前我活潑，甚至有點多話；面對陌生場合我會先安靜觀察。我發現這種「先看後講」令我答問題時比較準確。如果要用一句話形容自己：我是一個慢熱但可靠的人。'
  ]);

  addZh('q26:16', '你喜歡哪些科目？', [
    '我喜歡英文和數學。',
    '我喜歡英文和數學。英文讓我可以讀故事、表達想法；數學讓我一步一步解難，答案很清楚。',
    '我喜歡英文和數學，乍看是一對矛盾的組合：英文開放、有很多選擇，數學精確、只有一個答案。我喜歡在兩者之間切換——寫完文章之後，做一道數學會覺得踏實。兩科都教會我同一個道理：想清楚，才下筆。'
  ]);

  addZh('q26:17', '哪一個科目的成績最好？', [
    '我的英文成績最好。',
    '我的英文成績最好，尤其閱讀和寫作。我每天也會看一點英文書，所以詞彙和語感比較好。',
    '我的英文最好，但這不是天生。三年級時我的英文只屬中等，後來我每天睡前讀二十分鐘英文書，又試着把生字抄進自己的小簿，一年後才慢慢追上來。所以我相信：成績是習慣的結果，不是運氣。'
  ]);

  addZh('q26:18', '你的志願是什麼？', [
    '我的志願是成為一位英文老師。',
    '我的志願是成為一位英文老師，因為我喜歡閱讀，也喜歡把明白的事講給別人聽。',
    '我的志願是當英文老師。原因很簡單：我最快樂的時候，是幫同學講通一道難題的那一刻。我明白教人不是把答案說出來，而是讓對方自己想通。我希望將來做的，正是這種工作。'
  ]);

  addZh('q26:19', '你長大後想做什麼職業？', [
    '我長大後想做英文老師。',
    '我長大後想做英文老師。我會先好好讀書，也想在大學時參加義教，試試自己是否真的適合站在課室裡。',
    '我想做英文老師。不過我也提醒自己：喜歡一件事，不等於擅長它。所以我打算在中學時多爭取機會，例如幫低年級同學補習、在活動中做小主持，用真實的經驗來驗證自己的選擇，而不是只憑想像。'
  ]);
})(window);
