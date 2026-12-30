/**
 * 🎬 番外篇：免五十音直接開口！（黑木太太風居家日常 ＋ 日本親子旅行溝通大全）
 * 完全免背五十音、免闖關解鎖，第一天就能和爸爸、媽媽、女兒一起邊笑邊開口說日文！
 */
window.NEKO_EXTRAS = {
  quickTravelChips: [
    { jp: "すみません！", romaji: "Sumimasen!", hint: "蘇咪媽線！", zh: "不好意思／借過／叫店員", emoji: "🙋" },
    { jp: "これを ください。", romaji: "Kore o kudasai.", hint: "口雷歐 苦達賽", zh: "請給我這個（指菜單神句）", emoji: "👉" },
    { jp: "トイレは どこですか？", romaji: "Toire wa doko desu ka?", hint: "托伊雷哇 兜口 爹蘇嘎？", zh: "請問廁所在哪裡？", emoji: "🚻" },
    { jp: "いくらですか？", romaji: "Ikura desu ka?", hint: "伊苦拉 爹蘇嘎？", zh: "這個多少錢？", emoji: "💴" },
    { jp: "おかいけい おねがいします。", romaji: "Okaikei onegaishimasu.", hint: "歐開K 歐內該依希媽蘇", zh: "麻煩結帳！", emoji: "🧾" },
    { jp: "ありがとうございます！", romaji: "Arigatō gozaimasu!", hint: "阿哩嘎豆 狗宰依媽蘇！", zh: "非常謝謝您！", emoji: "🙏" }
  ],

  episodes: [
    // ==================== 居家生活篇（黑木太太風） ====================
    {
      id: "ep1",
      section: "daily",
      badge: "EP1｜餐桌日常",
      title: "晚餐吃什麼＆餐桌上的幸福對話",
      subtitle: "每天傍晚家裡一定會講的 6 句日文，從今天晚餐就能馬上開講！",
      img: "assets/extras/home_dinner.jpg",
      particles: "sun",
      intro: "熱呼呼的咖哩飯上桌啦！黑木太太最常在餐桌上跟老公和小孩互動的真實口語，免背五十音直接照著節奏唸，全家馬上進入日本家庭模式！",
      skit: [
        { speaker: "👧 女兒", jp: "ママ、きょうの ばんごはん、なに？", romaji: "Mama, kyō no bangohan, nani?", hint: "媽媽，Q歐農 邦狗漢，哪尼？", zh: "媽媽，今天晚餐吃什麼？" },
        { speaker: "👩 媽媽", jp: "カレーライスだよ！さあ、たべよう！", romaji: "Karēraisu da yo! Sā, tabeyō!", hint: "咖咧賴蘇 達優！沙～，他北優！", zh: "是咖哩飯喔！來，開動吧！" },
        { speaker: "👨 爸爸", jp: "うわっ、めっちゃ おいしい！つくってくれて ありがとう！", romaji: "Uwa, meccha oishii! Tsukutte kurete arigatō!", hint: "嗚哇，麥洽 歐伊西！促苦貼 苦雷貼 阿哩嘎豆！", zh: "哇，超好吃！謝謝妳煮飯！" },
        { speaker: "🐱 {CAT}", jp: "いいなあ… おかわり してもいい？（喵～我也想吃一口！）", romaji: "Ii nā... Okawari shitemo ii?", hint: "伊～哪～ 歐咖哇哩 希貼摸 伊伊？", zh: "真好啊… 可以再來一碗嗎？" }
      ],
      phrases: [
        {
          id: "d_dinner_1",
          tag: "餐桌必問",
          zh: "今天晚餐吃什麼？",
          jp: "きょうの ばんごはん、なに？",
          romaji: "Kyō no bangohan, nani?",
          hint: "Q歐農 邦狗漢，哪尼？",
          casualVsPolite: "家裡輕鬆講「なに？」最自然；想更可愛一點可以把「ばんごはん（晚餐）」換成「おやつ（點心）」！",
          catNote: "{CAT} 提醒：每天五點半用這句問媽媽，順便看有沒有小魚乾加菜！"
        },
        {
          id: "d_dinner_2",
          tag: "黑木太太風",
          zh: "超好吃！好好吃喔！",
          jp: "めっちゃ おいしい！",
          romaji: "Meccha oishii!",
          hint: "麥洽 歐伊西！",
          casualVsPolite: "「めっちゃ」就是台灣人說的「超～級～」！在外面餐廳稱讚老闆時可以換成禮貌版「とても おいしいです！」。",
          catNote: "{CAT} 偷偷說：爸爸吃飯第一口大喊這句，家裡氣氛直接加 100 分！"
        },
        {
          id: "d_dinner_3",
          tag: "吃貨必備",
          zh: "可以再來一碗／再續一份嗎？",
          jp: "おかわり してもいい？",
          romaji: "Okawari shitemo ii?",
          hint: "歐咖哇哩 希貼摸 伊伊？",
          casualVsPolite: "「おかわり」就是續碗、再來一份！去日本拉麵店或炸豬排店加飯時說「おかわり おねがいします」也超道地！",
          catNote: "{CAT} 舉手：罐罐也可以說 おかわり 嗎？"
        },
        {
          id: "d_dinner_4",
          tag: "暖心感謝",
          zh: "謝謝你煮飯！／謝謝你幫我做！",
          jp: "つくってくれて ありがとう！",
          romaji: "Tsukutte kurete arigatō!",
          hint: "促苦貼 苦雷貼 阿哩嘎豆！",
          casualVsPolite: "比單純說「ありがとう」更貼心十倍！不只煮飯，女兒畫畫送你、爸爸組裝玩具時都能用這句！",
          catNote: "{CAT} 瞇眼笑：這句話不管聽幾次心裡都暖呼呼的。"
        },
        {
          id: "d_dinner_5",
          tag: "餐桌儀式",
          zh: "我開動囉！（開飯前雙手合十）",
          jp: "いただきます！",
          romaji: "Itadakimasu!",
          hint: "伊他達ki媽蘇！",
          casualVsPolite: "全家人一起雙手合十喊出這句，非常有日本動畫餐桌的儀式感！",
          catNote: "{CAT} 提醒：小朋友吃完飯記得接下一句「ごちそうさま」喔！"
        },
        {
          id: "d_dinner_6",
          tag: "餐桌儀式",
          zh: "我吃飽了，謝謝款待！",
          jp: "ごちそうさまでした！",
          romaji: "Gochisōsama deshita!",
          hint: "狗七搜撒媽 爹希他！",
          casualVsPolite: "在家裡可以簡短說「ごちそうさま！」，去日本餐廳吃完結帳離開前跟老闆說這句，老闆一定會超開心回你謝謝！",
          catNote: "{CAT} 拍肚子：吃飽喝足，準備去沙發上滾一圈～"
        }
      ]
    },
    {
      id: "ep2",
      section: "daily",
      badge: "EP2｜夫妻吐槽",
      title: "夫妻家事互助＆爆笑神吐槽",
      subtitle: "課本絕對不會教、但日本夫妻天天掛在嘴邊的真實互動口語！",
      img: "assets/extras/home_couple.jpg",
      particles: "sun",
      intro: "週末下午客廳折衣服、喝熱茶，總會有互相幫忙和驚呼吐槽的時刻！學完這 6 句，爸媽在家聊天瞬間就像在看台日夫妻日常 Vlog！",
      skit: [
        { speaker: "👩 媽媽", jp: "ねえ、あれ とってくれる？", romaji: "Nē, are totte kureru?", hint: "內～，阿雷 偷貼 苦雷嚕？", zh: "欸，幫我拿一下那個好嗎？" },
        { speaker: "👨 爸爸", jp: "だいじょうぶ、まかせて！あ、スマホ わすれてた！", romaji: "Daijōbu, makasete! A, sumaho wasureteta!", hint: "呆糾布，媽咖誰貼！啊，蘇媽吼 哇蘇雷貼他！", zh: "沒問題，交給我！啊，我剛忘了拿手機！" },
        { speaker: "👩 媽媽", jp: "えっ、まじで？！うそでしょ！？", romaji: "E, maji de?! Uso desho!?", hint: "欸，媽吉爹？！嗚搜 爹修！？", zh: "蛤，真的假的？！不會吧！？" },
        { speaker: "🐱 {CAT}", jp: "ふたりとも、きょうも おつかれさま〜", romaji: "Futaritomo, kyō mo otsukaresama~", hint: "夫他哩偷摸，Q歐摸 歐促咖雷撒媽～", zh: "兩位今天也都辛苦啦～（淡定看戲）" }
      ],
      phrases: [
        {
          id: "d_couple_1",
          tag: "黑木太太名言",
          zh: "蛤，真的假的？！",
          jp: "えっ、まじで？！",
          romaji: "E, maji de?!",
          hint: "欸，媽吉爹？！",
          casualVsPolite: "超高頻驚訝反應！限家人、好朋友之間使用；對長輩、老闆或店員要換成「ほんとうですか？(真的嗎？)」。",
          catNote: "{CAT} 吐槽：這句語尾要微微上揚，演起來超有戲！"
        },
        {
          id: "d_couple_2",
          tag: "神吐槽",
          zh: "不會吧！？太誇張了吧！",
          jp: "うそでしょ！？",
          romaji: "Uso desho!?",
          hint: "嗚搜 爹修！？",
          casualVsPolite: "字面是「騙人的吧」，其實就是開玩笑驚呼「太扯了吧／真的嗎！」。跟「まじで？！」是最佳拍檔。",
          catNote: "{CAT} 瞪大眼：聽到特價商品賣光了就很適合喊這句！"
        },
        {
          id: "d_couple_3",
          tag: "家事互助",
          zh: "幫我拿一下那個好嗎？",
          jp: "あれ とってくれる？",
          romaji: "Are totte kureru?",
          hint: "阿雷 偷貼 苦雷嚕？",
          casualVsPolite: "沙發馬鈴薯必備神句！「あれ」就是「那個（離雙方有點遠的東西）」，想客氣一點加個「おねがい」。",
          catNote: "{CAT} 提醒：記得拿到後要接下面那句「幫大忙了」喔！"
        },
        {
          id: "d_couple_4",
          tag: "帥氣回應",
          zh: "沒問題，交給我吧！",
          jp: "だいじょうぶ、まかせて！",
          romaji: "Daijōbu, makasete!",
          hint: "呆糾布，媽咖誰貼！",
          casualVsPolite: "「まかせて！」是「包在我身上！」的意思，爸爸或女兒想表現自己很可靠時必講！",
          catNote: "{CAT} 拍胸脯：守門和顧沙發的事，まかせて！"
        },
        {
          id: "d_couple_5",
          tag: "暖心慰勞",
          zh: "今天辛苦你了！",
          jp: "きょうも おつかれさま！",
          romaji: "Kyō mo otsukaresama!",
          hint: "Q歐摸 歐促咖雷撒媽！",
          casualVsPolite: "日本人最愛的溫暖問候！不管上班回家、帶小孩一整天、還是剛整理完家裡，說這句瞬間療癒。",
          catNote: "{CAT} 蹭蹭：對上司或長輩則要加上「でした」變成「おつかれさまでした」。"
        },
        {
          id: "d_couple_6",
          tag: "貼心道謝",
          zh: "謝謝你，真的幫了大忙！",
          jp: "ありがとう、たすかった！",
          romaji: "Arigatō, tasukatta!",
          hint: "阿哩嘎豆，他蘇咖他！",
          casualVsPolite: "對方幫你撿東西、幫忙顧小孩、或提重物時，說「たすかった！（得救了／幫大忙了！）」對方會超有成就感！",
          catNote: "{CAT} 點頭：這句是日本人婚姻幸福的秘密咒語喔！"
        }
      ]
    },
    {
      id: "ep3",
      section: "daily",
      badge: "EP3｜親子出門",
      title: "帶女兒出門大作戰＆睡前撒嬌",
      subtitle: "每天早上出門、散步稱讚到睡前擁抱，最常對寶貝說的 6 句日文！",
      img: "assets/lessons/L01/afternoon.jpg",
      particles: "petal",
      intro: "出門前總有人找不到鞋子、散步時想看路邊小花、睡前想再聽一本故事！把這些親子天天會說的互動變成日文，女兒會學得超自然！",
      skit: [
        { speaker: "👩 媽媽", jp: "くつ はいて、いくよ！", romaji: "Kutsu haite, iku yo!", hint: "苦促 嗨貼，伊苦優！", zh: "快穿鞋子，要出發囉！" },
        { speaker: "👧 女兒", jp: "ちょっと まって〜！ほら、できたよ！", romaji: "Chotto matte~! Hora, dekita yo!", hint: "秋豆 媽貼～！吼拉，爹ki他優！", zh: "等一下啦～！你看，我穿好了！" },
        { speaker: "👨 爸爸", jp: "わあ、すごいね！じょうず！てを つなごうね。", romaji: "Wā, sugoi ne! Jōzu! Te o tsunagō ne.", hint: "哇～，蘇狗伊內！揪組！貼歐 促那狗～內。", zh: "哇，好厲害！穿得真好！我們牽手吧。" },
        { speaker: "🐱 {CAT}", jp: "くるまに きをつけてね！いってらっしゃい！", romaji: "Kuruma ni ki o tsukete ne! Itterasshai!", hint: "苦嚕媽尼 ki歐 促K貼內！伊貼拉夏伊！", zh: "要小心車子喔！路上小心！" }
      ],
      phrases: [
        {
          id: "d_kid_1",
          tag: "出門必喊",
          zh: "穿鞋子囉，我們走吧！",
          jp: "くつ はいて、いくよ！",
          romaji: "Kutsu haite, iku yo!",
          hint: "苦促 嗨貼，伊苦優！",
          casualVsPolite: "「くつ」是鞋子、「いくよ！」是出發囉！每天出門前像唸魔法咒語一樣喊，小朋友 3 天就記住！",
          catNote: "{CAT} 提醒：回家脫鞋子時可以加碼一句「くつ そろえてね（鞋子擺好喔）」。"
        },
        {
          id: "d_kid_2",
          tag: "萬用短句",
          zh: "等一下啦！／稍微等我一下",
          jp: "ちょっと まって〜！",
          romaji: "Chotto matte~!",
          hint: "秋豆 媽貼～！",
          casualVsPolite: "全家使用率第一名！對店員或外面的人想請對方稍等，加上「ください」變成「ちょっと まって ください」。",
          catNote: "{CAT} 偷笑：這句話女兒保證第一遍就學會用來對付爸媽！"
        },
        {
          id: "d_kid_3",
          tag: "安全提醒",
          zh: "小心車子喔！",
          jp: "くるまに きをつけてね！",
          romaji: "Kuruma ni ki o tsukete ne!",
          hint: "苦嚕媽尼 ki歐 促K貼內！",
          casualVsPolite: "過馬路、走在巷子或去日本旅遊逛街時都超實用！單獨說「きをつけてね！」就是「要小心喔！」。",
          catNote: "{CAT} 叮嚀：去日本過馬路記得日本是靠左行駛，左右都要看喔！"
        },
        {
          id: "d_kid_4",
          tag: "牽手散步",
          zh: "我們手牽手吧！",
          jp: "てを つなごうね。",
          romaji: "Te o tsunagō ne.",
          hint: "貼歐 促那狗～內。",
          casualVsPolite: "「て」是手、「つなごう」是一起牽起來吧！比命令式的「牽好」更溫柔，小朋友超買單！",
          catNote: "{CAT} 伸出肉球：牽手散步最幸福了～"
        },
        {
          id: "d_kid_5",
          tag: "稱讚魔法",
          zh: "好厲害喔！做得真棒！",
          jp: "すごいね！じょうず！",
          romaji: "Sugoi ne! Jōzu!",
          hint: "蘇狗伊內！揪組！",
          casualVsPolite: "看到女兒自己穿好衣服、畫好圖畫或唸對假名，馬上送她這句，自信心直接滿分！",
          catNote: "{CAT} 拍拍手：看到可愛的東西也可以大喊「かわいい！（好可愛！）」。"
        },
        {
          id: "d_kid_6",
          tag: "睡前撒嬌",
          zh: "最喜歡你了！晚安～",
          jp: "だいすきだよ。おやすみ！",
          romaji: "Daisuki da yo. Oyasumi!",
          hint: "呆蘇ki 達優。歐壓蘇咪！",
          casualVsPolite: "每天睡前全家輪流互相說這句，日文瞬間變成家裡最溫暖的睡前儀式！",
          catNote: "{CAT} 呼嚕呼嚕：我也 だいすきだよ～ 晚安！"
        }
      ]
    },

    // ==================== 日本親子旅行溝通篇 ====================
    {
      id: "tr1",
      section: "travel",
      badge: "TR1｜餐廳點餐",
      title: "日本餐廳點餐＆親子友善溝通",
      subtitle: "進門報人數、點餐、客製不加蔥／不辣、借兒童座椅到結帳全包辦！",
      img: "assets/extras/travel_dining.jpg",
      particles: "sun",
      intro: "走進巷口暖黃燈籠的拉麵店和食堂！不用怕看不懂菜單，這 6 句加上「📱 給店員看」大字卡功能，一家三口在日本吃遍美食零壓力！",
      skit: [
        { speaker: "👨 爸爸", jp: "すみません、おとな ふたり、こども ひとりです。", romaji: "Sumimasen, otona futari, kodomo hitori desu.", hint: "蘇咪媽線，歐偷那 夫他哩，口豆摸 希偷哩 爹蘇。", zh: "不好意思，我們兩位大人、一位小朋友。" },
        { speaker: "👩 媽媽", jp: "こどもようの いすは ありますか？あと、これを ください！", romaji: "Kodomoyō no isu wa arimasu ka? Ato, kore o kudasai!", hint: "口豆摸優農 伊蘇哇 阿哩媽蘇嘎？阿偷，口雷歐 苦達賽！", zh: "請問有兒童座椅嗎？還有，請給我這個！" },
        { speaker: "👧 女兒", jp: "からくないのが いいです！", romaji: "Karakunai no ga ii desu!", hint: "咖拉苦奈 農嘎 伊伊 爹蘇！", zh: "我要不辣的！" },
        { speaker: "🐱 {CAT}", jp: "おいしかった〜！おかいけい おねがいします！", romaji: "Oishikatta~! Okaikei onegaishimasu!", hint: "歐伊西咖他～！歐開K 歐內該依希媽蘇！", zh: "好好吃喔～！麻煩結帳！" }
      ],
      phrases: [
        {
          id: "t_dine_1",
          tag: "進門必說",
          zh: "兩位大人、一位小朋友（2大1小）",
          jp: "おとな ふたり、こども ひとりです。",
          romaji: "Otona futari, kodomo hitori desu.",
          hint: "歐偷那 夫他哩，口豆摸 希偷哩 爹蘇。",
          casualVsPolite: "進日本餐廳店員會問「何名様ですか？（幾位？）」，直接比手勢＋講這句就秒懂！如果是 3 位也可簡說「さんにんです (San-nin desu)」。",
          catNote: "{CAT} 小筆記：ひとり(1人)、ふたり(2人)、さんにん(3人)，超好記！"
        },
        {
          id: "t_dine_2",
          tag: "點餐神句",
          zh: "不好意思，我要點餐！",
          jp: "すみません、ちゅうもん おねがいします。",
          romaji: "Sumimasen, chūmon onegaishimasu.",
          hint: "蘇咪媽線，秋夢 歐內該依希媽蘇。",
          casualVsPolite: "舉手喊「すみません！」店員就會過來，接著補上這句超有禮貌！",
          catNote: "{CAT} 提醒：有平板點餐的店就不用喊，直接點餐囉！"
        },
        {
          id: "t_dine_3",
          tag: "萬用必殺",
          zh: "請給我這個！（手指著菜單或食物模型）",
          jp: "これを ください。",
          romaji: "Kore o kudasai.",
          hint: "口雷歐 苦達賽。",
          casualVsPolite: "去日本最強萬用句！要兩份可以補一句「ふたつ (Futatsu)」，一份則是「ひとつ (Hitotsu)」。",
          catNote: "{CAT} 舉雙爪贊成：只要會這句，絕對不會在日本餓肚子！"
        },
        {
          id: "t_dine_4",
          tag: "親子客製",
          zh: "請給我不要辣的／請不要加蔥",
          jp: "からくないのが いいです。／ねぎ ぬきで おねがいします。",
          romaji: "Karakunai no ga ii desu. / Negi nuki de onegaishimasu.",
          hint: "咖拉苦奈農嘎 伊伊爹蘇／內gi 努ki爹 歐內該依希媽蘇。",
          casualVsPolite: "「〇〇 ぬきで」＝「不要加 〇〇」！例如不要冰塊是「こおり ぬきで (Kōri nuki de)」，帶小孩超常用！",
          catNote: "{CAT} 貼心提醒：也可以點「📱 給店員看」直接秀字卡最保險！"
        },
        {
          id: "t_dine_5",
          tag: "親子友善",
          zh: "請問有兒童座椅／兒童餐具嗎？",
          jp: "こどもようの いす・しょっきは ありますか？",
          romaji: "Kodomoyō no isu・shokki wa arimasu ka?",
          hint: "口豆摸優農 伊蘇・修ki哇 阿哩媽蘇嘎？",
          casualVsPolite: "日本家庭餐廳幾乎都有準備兒童碗（とりざら）和兒童椅，問這句店員都會很熱心拿來！",
          catNote: "{CAT} 提醒：想要分食小碗也可以說「とりざら ください (Torizara kudasai)」。"
        },
        {
          id: "t_dine_6",
          tag: "結帳必用",
          zh: "不好意思，麻煩結帳！",
          jp: "すみません、おかいけい おねがいします。",
          romaji: "Sumimasen, okaikei onegaishimasu.",
          hint: "蘇咪媽線，歐開K 歐內該依希媽蘇。",
          casualVsPolite: "在座位上或走到櫃檯都能講這句！如果桌上已經有帳單夾，直接拿帳單夾去櫃檯結帳即可。",
          catNote: "{CAT} 補刀：吃完離開別忘記說「ごちそうさまでした！（謝謝款待）」喔！"
        }
      ]
    },
    {
      id: "tr2",
      section: "travel",
      badge: "TR2｜超商購物",
      title: "便利商店・藥妝店・購物免稅",
      subtitle: "問價錢、刷卡、要袋子、微波便當、辦免稅，媽媽逛街必備 6 神句！",
      img: "assets/lessons/L01/thankyou.jpg",
      particles: "sun",
      intro: "去日本每天晚上都要逛便利商店買布丁、飯糰，還有藥妝店補貨！把這 6 句記起來，結帳時完全聽得懂店員在問什麼！",
      skit: [
        { speaker: "👩 媽媽", jp: "すみません、これは いくらですか？めんぜい できますか？", romaji: "Sumimasen, kore wa ikura desu ka? Menzei dekimasu ka?", hint: "蘇咪媽線，口雷哇 伊苦拉爹蘇嘎？面Z 爹ki媽蘇嘎？", zh: "不好意思，這個多少錢？可以免稅嗎？" },
        { speaker: "👨 爸爸", jp: "カードで はらえますか？ふくろを ひとつ ください。", romaji: "Kādo de haraemasu ka? Fukuro o hitotsu kudasai.", hint: "卡多爹 哈拉A媽蘇嘎？夫苦囉歐 希偷促 苦達賽。", zh: "可以刷卡嗎？請給我一個袋子。" },
        { speaker: "👧 女兒", jp: "これ、あたためて ください！", romaji: "Kore, atatamete kudasai!", hint: "口雷，阿他他梅貼 苦達賽！", zh: "這個，請幫我微波加熱！" },
        { speaker: "🐱 {CAT}", jp: "わあい、あったかい おべんとうと たいやきだ〜！", romaji: "Wāi, attakai obentō to taiyaki da~!", hint: "哇～伊，阿他開 歐邊豆 偷 鯛魚燒 達～！", zh: "耶～熱呼呼的便當和鯛魚燒！" }
      ],
      phrases: [
        {
          id: "t_shop_1",
          tag: "問價錢",
          zh: "請問這個多少錢？",
          jp: "これは いくらですか？",
          romaji: "Kore wa ikura desu ka?",
          hint: "口雷哇 伊苦拉 爹蘇嘎？",
          casualVsPolite: "指著沒標價的商品或路邊小攤位直接問這句，店員通常會按計算機給你看數字，完全不用怕聽不懂日文數字！",
          catNote: "{CAT} 聰明招：對方若講太快，可以微笑比一下手機計算機喔！"
        },
        {
          id: "t_shop_2",
          tag: "支付方式",
          zh: "請問可以刷卡嗎？",
          jp: "カードで はらえますか？",
          romaji: "Kādo de haraemasu ka?",
          hint: "卡多爹 哈拉A媽蘇嘎？",
          casualVsPolite: "「カード (Kādo)」就是信用卡！如果想用西瓜卡／IC卡，直接說「スイカで (Suika de)」或「ICカードで」。",
          catNote: "{CAT} 提醒：鄉下小店或神社常只收現金，記得準備一些日圓零錢喔！"
        },
        {
          id: "t_shop_3",
          tag: "超商高頻",
          zh: "請給我袋子／不用袋子沒關係",
          jp: "ふくろを ください。／ふくろは だいじょうぶです。",
          romaji: "Fukuro o kudasai. / Fukuro wa daijōbu desu.",
          hint: "夫苦囉歐 苦達賽／夫苦囉哇 呆糾布 爹蘇。",
          casualVsPolite: "日本超商結帳 100% 會問「レジ袋はご利用ですか？(需要購物袋嗎？)」，有自備環保袋就帥氣回「だいじょうぶです！」！",
          catNote: "{CAT} 小撇步：日文的「だいじょうぶです」在拒絕推銷或袋子時超好用，意思是「不用了謝謝」！"
        },
        {
          id: "t_shop_4",
          tag: "血拚必備",
          zh: "請問可以辦理免稅嗎？",
          jp: "めんぜい できますか？",
          romaji: "Menzei dekimasu ka?",
          hint: "面Z 爹ki媽蘇嘎？",
          casualVsPolite: "「めんぜい」就是免稅（Tax-Free）！記得隨身帶護照正本（不能用照片喔）。",
          catNote: "{CAT} 提醒：免稅密封袋在離開日本前不可以拆開吃掉喔！"
        },
        {
          id: "t_shop_5",
          tag: "超商神句",
          zh: "請幫我微波加熱！",
          jp: "あたためて ください。",
          romaji: "Atatamete kudasai.",
          hint: "阿他他梅貼 苦達賽。",
          casualVsPolite: "買便當、義大利麵或烤雞串時，店員也會主動問「あたためますか？(要加熱嗎？)」，點頭說「はい、おねがいします！」就可以。",
          catNote: "{CAT} 流口水：日本超商的炸雞跟熱湯真的好好吃喵～"
        },
        {
          id: "t_shop_6",
          tag: "買衣服鞋",
          zh: "請問有別的尺寸／可以試穿嗎？",
          jp: "ほかの サイズは ありますか？／しちゃく しても いいですか？",
          romaji: "Hoka no saizu wa arimasu ka? / Shichaku shitemo ii desu ka?",
          hint: "吼咖農 賽組哇 阿哩媽蘇嘎？／希洽苦 希貼摸 伊伊爹蘇嘎？",
          casualVsPolite: "幫女兒挑童裝、鞋子或爸媽買外套時超實用！「サイズ (Size)」直接講英文發音也通！",
          catNote: "{CAT} 提醒：進日本試衣間記得要脫鞋子喔！"
        }
      ]
    },
    {
      id: "tr3",
      section: "travel",
      badge: "TR3｜交通問路",
      title: "搭電車・問路・找廁所＆請人拍照",
      subtitle: "帶著小孩搭車找電梯、急著找洗手間、請路人幫全家拍合照一次搞定！",
      img: "assets/extras/travel_transit.jpg",
      particles: "petal",
      intro: "戴上草帽拉著行李箱，搭上宮崎駿動畫裡的鄉間小火車！這 6 句是親子自由行在車站和景點出場率最高、最救命的實用問句。",
      skit: [
        { speaker: "👧 女兒", jp: "パパ、トイレは どこですか？", romaji: "Papa, toire wa doko desu ka?", hint: "爸爸，托伊雷哇 兜口 爹蘇嘎？", zh: "爸爸，廁所在哪裡呀？" },
        { speaker: "👨 爸爸", jp: "すみません、エレベーターは どこですか？", romaji: "Sumimasen, erebētā wa doko desu ka?", hint: "蘇咪媽線，A雷杯他哇 兜口 爹蘇嘎？", zh: "不好意思，請問電梯在哪裡？" },
        { speaker: "👩 媽媽", jp: "すみません、しゃしんを とって もらえますか？", romaji: "Sumimasen, shashin o totte moraemasu ka?", hint: "蘇咪媽線，夏心歐 偷貼 摸拉A媽蘇嘎？", zh: "不好意思，可以幫我們拍張照嗎？" },
        { speaker: "🐱 {CAT}", jp: "はい、チーズ！みんなで たのしい りょこうだね！", romaji: "Hai, chīzu! Minna de tanoshii ryokō da ne!", hint: "嗨，起司！敏那爹 他農西 溜口 達內！", zh: "來，笑一個！大家一起旅行真開心呢！" }
      ],
      phrases: [
        {
          id: "t_go_1",
          tag: "最急救命",
          zh: "不好意思，請問廁所在哪裡？",
          jp: "すみません、トイレは どこですか？",
          romaji: "Sumimasen, toire wa doko desu ka?",
          hint: "蘇咪媽線，托伊雷哇 兜口 爹蘇嘎？",
          casualVsPolite: "帶小朋友出門頭號必備！「〇〇 は どこですか？」＝「〇〇 在哪裡？」，任何地點套進去都能問！",
          catNote: "{CAT} 提醒：百貨公司和車站常有超乾淨的親子廁所（だれでもトイレ）喔！"
        },
        {
          id: "t_go_2",
          tag: "推車行李必問",
          zh: "請問電梯／車站出口在哪裡？",
          jp: "エレベーターは どこですか？／でぐちは どこですか？",
          romaji: "Erebētā wa doko desu ka? / Deguchi wa doko desu ka?",
          hint: "A雷杯他哇 兜口爹蘇嘎？／爹姑七哇 兜口爹蘇嘎？",
          casualVsPolite: "推嬰兒車或拉大行李箱時，不用扛樓梯！直接問站務員「エレベーターは どこですか？」就對了！",
          catNote: "{CAT} 擊掌：這句能救爸爸的手臂一命！"
        },
        {
          id: "t_go_3",
          tag: "搭車確認",
          zh: "請問這班車有到 〇〇 嗎？",
          jp: "この でんしゃは 〇〇に いきますか？",
          romaji: "Kono densha wa 〇〇 ni ikimasu ka?",
          hint: "口農 爹恩夏哇 〇〇尼 伊ki媽蘇嘎？",
          casualVsPolite: "上車前拿手機地圖指著地名問月台站務員或親切的日本阿姨，最不怕坐錯方向或搭到不停靠的特急車！",
          catNote: "{CAT} 叮嚀：公車的話把「でんしゃ」換成「バス (Basu)」就行！"
        },
        {
          id: "t_go_4",
          tag: "全家合照",
          zh: "不好意思，可以幫我們拍張照嗎？",
          jp: "すみません、しゃしんを とって もらえますか？",
          romaji: "Sumimasen, shashin o totte moraemasu ka?",
          hint: "蘇咪媽線，夏心歐 偷貼 摸拉A媽蘇嘎？",
          casualVsPolite: "全家出遊不能少一個人掌鏡！遞出手機說這句，日本路人幾乎都會超熱心幫你們拍好幾張！",
          catNote: "{CAT} 擺 Pose：拍完記得大聲說「ありがとうございます！」喔！"
        },
        {
          id: "t_go_5",
          tag: "營業時間",
          zh: "請問開到幾點（幾點關門）？",
          jp: "なんじまで あいていますか？",
          romaji: "Nanji made aite imasu ka?",
          hint: "南吉媽爹 阿伊貼 伊媽蘇嘎？",
          casualVsPolite: "逛景點、動物園、商店街或甜點店時超實用，避免逛完回來已經打烊！",
          catNote: "{CAT} 小提醒：日本很多美術館或小店下午 5 點就關門，先問最安心！"
        },
        {
          id: "t_go_6",
          tag: "迷路救星",
          zh: "請問去這裡要怎麼走？（指著手機地圖）",
          jp: "ここへ いくには どう いけば いいですか？",
          romaji: "Koko e iku ni wa dō ikeba ii desu ka?",
          hint: "口口A 伊苦尼哇 豆～ 伊K吧 伊伊爹蘇嘎？",
          casualVsPolite: "更簡單版本：直接指著手機螢幕說「すみません、ここは どこですか？(不好意思，這裡在哪？)」，一樣超級有效！",
          catNote: "{CAT} 微笑：先說一句「すみません」，大家都會很願意幫忙指路喔！"
        }
      ]
    },
    {
      id: "tr4",
      section: "travel",
      badge: "TR4｜飯店救急",
      title: "飯店入住・寄放行李＆緊急溝通",
      subtitle: "辦理入住、寄放行李、聽不懂請對方說慢一點，還有就醫買藥救急句！",
      img: "assets/common/veranda.jpg",
      particles: "sun",
      intro: "出國帶孩子最怕突發小狀況！把飯店溝通與「聽不懂／找藥局」的救急句放進口袋，真的遇到時一鍵點開就能播放或給對方看，安心感滿分！",
      skit: [
        { speaker: "👨 爸爸", jp: "チェックイン おねがいします。にもつを あずかって もらえますか？", romaji: "Chekkuin onegaishimasu. Nimotsu o azukatte moraemasu ka?", hint: "切苦印 歐內該依希媽蘇。尼摸促歐 阿組咖貼 摸拉A媽蘇嘎？", zh: "您好，我要辦理入住。請問可以先寄放行李嗎？" },
        { speaker: "👩 媽媽", jp: "すみません、もういちど ゆっくり おねがいします。", romaji: "Sumimasen, mō ichido yukkuri onegaishimasu.", hint: "蘇咪媽線，摸～伊七豆 優苦哩 歐內該依希媽蘇。", zh: "不好意思，請再說慢一點可以嗎？" },
        { speaker: "👧 女兒", jp: "ほんとうに ありがとうございます！", romaji: "Hontō ni arigatō gozaimasu!", hint: "紅豆尼 阿哩嘎豆 狗宰依媽蘇！", zh: "真的非常謝謝您！" },
        { speaker: "🐱 {CAT}", jp: "ホテルに ついたら、ちょっと やすんで おでかけしようね！", romaji: "Hoteru ni tsuitara, chotto yasunde odekake shiyō ne!", hint: "吼貼嚕尼 促伊他拉，秋豆 壓蘇恩爹 歐爹咖K 希優內！", zh: "到飯店後先休息一下，再出發去玩吧！" }
      ],
      phrases: [
        {
          id: "t_hotel_1",
          tag: "飯店必備",
          zh: "您好，我要辦理入住（Check-in）",
          jp: "チェックイン おねがいします。",
          romaji: "Chekkuin onegaishimasu.",
          hint: "切苦印 歐內該依希媽蘇。",
          casualVsPolite: "退房就是「チェックアウト おねがいします (Chekkuauto onegaishimasu)」，遞出護照就搞定！",
          catNote: "{CAT} 提醒：預約大名通常照護照英文拼音找喔！"
        },
        {
          id: "t_hotel_2",
          tag: "輕裝出門",
          zh: "請問可以先寄放行李嗎？",
          jp: "にもつを あずかって もらえますか？",
          romaji: "Nimotsu o azukatte moraemasu ka?",
          hint: "尼摸促歐 阿組咖貼 摸拉A媽蘇嘎？",
          casualVsPolite: "還沒到下午三點入住、或退房後想繼續逛街時必用！日本飯店幾乎都免費提供當日寄放行李。",
          catNote: "{CAT} 偷懶：把重重的行李放櫃檯，就能多買兩盒伴手禮啦！"
        },
        {
          id: "t_hotel_3",
          tag: "聽不懂神句",
          zh: "不好意思，請再慢一點說一次",
          jp: "すみません、もういちど ゆっくり おねがいします。",
          romaji: "Sumimasen, mō ichido yukkuri onegaishimasu.",
          hint: "蘇咪媽線，摸～伊七豆 優苦哩 歐內該依希媽蘇。",
          casualVsPolite: "「ゆっくり」就是「慢慢地」！日本人聽到這句都會立刻放慢語速、換成更簡單的單字或比手畫腳幫忙。",
          catNote: "{CAT} 鼓勵：聽不懂完全不用害羞，敢講這句就是溝通高手！"
        },
        {
          id: "t_hotel_4",
          tag: "安心備用",
          zh: "請問附近有藥局／醫院嗎？",
          jp: "ちかくに やっきょく・びょういんは ありますか？",
          romaji: "Chikaku ni yakkyoku・byōin wa arimasu ka?",
          hint: "七咖苦尼 壓Q苦・比歐印哇 阿哩媽蘇嘎？",
          casualVsPolite: "「やっきょく」是藥局、「びょういん」是醫院。如果小朋友發燒或肚子痛，馬上向飯店櫃檯求助並點擊「📱 給店員看」！",
          catNote: "{CAT} 護航：希望用不到，但放口袋裡全家出國最安心！"
        },
        {
          id: "t_hotel_5",
          tag: "緊急表達",
          zh: "小朋友不太舒服（發燒／肚子痛）",
          jp: "こどもの ぐあいが わるいです。（ねつ／おなかが いたい）",
          romaji: "Kodomo no guai ga warui desu. (Netsu / Onaka ga itai)",
          hint: "口豆摸農 姑阿伊嘎 哇嚕伊爹蘇。（內促／歐那咖嘎 伊他伊）",
          casualVsPolite: "緊急時不用勉強唸長句，直接點「📱 給店員看」把大字卡拿給飯店人員或藥師看，就能迅速獲得協助！",
          catNote: "{CAT} 溫馨提醒：記得把兒童常備退燒藥也收進行李箱喔！"
        },
        {
          id: "t_hotel_6",
          tag: "最高禮貌",
          zh: "真的非常謝謝您的幫忙！",
          jp: "ほんとうに ありがとうございます！",
          romaji: "Hontō ni arigatō gozaimasu!",
          hint: "紅豆尼 阿哩嘎豆 狗宰依媽蘇！",
          casualVsPolite: "加上「ほんとうに（真的）」情感瞬間升級！無論在飯店、餐廳或受路人幫忙，這句話總能換來最燦爛的日本微笑。",
          catNote: "{CAT} 鞠躬：禮貌加上微笑，就是全世界最棒的共通語言！"
        }
      ]
    }
  ]
};
