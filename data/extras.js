/**
 * 🎬 番外篇：免五十音・輕鬆開口常用句（黑木太太風日常 ＋ 日本旅行必用）
 * 設計原則：不複雜、不需角色分工、句句簡短自然，點一下就能馬上用！
 */
window.NEKO_EXTRAS = {
  quickTravelChips: [
    { jp: "すみません！", romaji: "Sumimasen!", hint: "蘇咪媽線！", zh: "不好意思／叫店員", emoji: "🙋" },
    { jp: "これを ください。", romaji: "Kore o kudasai.", hint: "口雷歐 苦達賽", zh: "請給我這個", emoji: "👉" },
    { jp: "トイレは どこですか？", romaji: "Toire wa doko desu ka?", hint: "托伊雷哇 兜口爹蘇嘎？", zh: "廁所在哪裡？", emoji: "🚻" },
    { jp: "いくらですか？", romaji: "Ikura desu ka?", hint: "伊苦拉 爹蘇嘎？", zh: "多少錢？", emoji: "💴" },
    { jp: "おかいけい おねがいします。", romaji: "Okaikei onegaishimasu.", hint: "歐開K 歐內該依希媽蘇", zh: "麻煩結帳", emoji: "🧾" },
    { jp: "ありがとうございます！", romaji: "Arigatō gozaimasu!", hint: "阿哩嘎豆 狗宰依媽蘇！", zh: "非常謝謝！", emoji: "🙏" }
  ],

  episodes: [
    // ==================== 日常輕鬆講（黑木太太風） ====================
    {
      id: "ep1",
      section: "daily",
      badge: "日常 ①｜吃飯美食",
      title: "餐桌＆吃東西超常用句",
      subtitle: "吃飯前、覺得好吃、想續碗，輕鬆 6 句馬上開口！",
      img: "assets/extras/home_dinner.jpg",
      particles: "sun",
      quickPair: [
        { role: "🗣️ 問", jp: "きょうの ごはん、なに？", romaji: "Kyō no gohan, nani?", hint: "Q歐農 狗漢，哪尼？", zh: "今天吃什麼？" },
        { role: "💬 答", jp: "カレーだよ！めっちゃ おいしいよ！", romaji: "Karē da yo! Meccha oishii yo!", hint: "咖咧達優！麥洽 歐伊西優！", zh: "咖哩喔！超好吃的！" }
      ],
      phrases: [
        {
          id: "d_dinner_1",
          tag: "天天問",
          zh: "今天吃什麼？",
          jp: "きょうの ごはん、なに？",
          romaji: "Kyō no gohan, nani?",
          hint: "Q歐農 狗漢，哪尼？",
          tip: "「ごはん」就是吃飯，早中晚餐問這句都通！"
        },
        {
          id: "d_dinner_2",
          tag: "黑木太太風",
          zh: "超好吃！好好吃喔！",
          jp: "めっちゃ おいしい！",
          romaji: "Meccha oishii!",
          hint: "麥洽 歐伊西！",
          tip: "「めっちゃ」＝超～！在外面餐廳可換「とても おいしいです」。"
        },
        {
          id: "d_dinner_3",
          tag: "再來一份",
          zh: "可以再來一碗嗎？",
          jp: "おかわり してもいい？",
          romaji: "Okawari shitemo ii?",
          hint: "歐咖哇哩 希貼摸 伊伊？",
          tip: "去日本餐廳續飯加湯說「おかわり おねがいします」也超道地！"
        },
        {
          id: "d_dinner_4",
          tag: "餐前必說",
          zh: "我開動囉！",
          jp: "いただきます！",
          romaji: "Itadakimasu!",
          hint: "伊他達ki媽蘇！",
          tip: "吃飯前雙手合十說一聲，超有日本生活感。"
        },
        {
          id: "d_dinner_5",
          tag: "餐後必說",
          zh: "我吃飽了，謝謝款待！",
          jp: "ごちそうさまでした！",
          romaji: "Gochisōsama deshita!",
          hint: "狗七搜撒媽 爹希他！",
          tip: "在餐廳吃完離開前跟老闆說這句，對方一定會超開心！"
        },
        {
          id: "d_dinner_6",
          tag: "暖心感謝",
          zh: "謝謝你煮飯！",
          jp: "つくってくれて ありがとう！",
          romaji: "Tsukutte kurete arigatō!",
          hint: "促苦貼 苦雷貼 阿哩嘎豆！",
          tip: "不管煮飯、泡茶或做小東西送你，用這句道謝超暖心。"
        }
      ]
    },
    {
      id: "ep2",
      section: "daily",
      badge: "日常 ②｜自然反應",
      title: "黑木太太風・聊天神反應",
      subtitle: "日本人聊天天天掛在嘴邊的 6 句超自然口語！",
      img: "assets/extras/home_couple.jpg",
      particles: "sun",
      quickPair: [
        { role: "🗣️ 驚呼", jp: "えっ、まじで？！うそでしょ！？", romaji: "E, maji de?! Uso desho!?", hint: "欸，媽吉爹？！嗚搜 爹修！？", zh: "蛤，真的假的？！不會吧！？" },
        { role: "💬 回應", jp: "ほんとだよ！だいじょうぶ、まかせて！", romaji: "Honto da yo! Daijōbu, makasete!", hint: "紅豆達優！呆糾布，媽咖誰貼！", zh: "真的啦！沒問題，交給我！" }
      ],
      phrases: [
        {
          id: "d_couple_1",
          tag: "超常用",
          zh: "蛤，真的假的？！",
          jp: "えっ、まじで？！",
          romaji: "E, maji de?!",
          hint: "欸，媽吉爹？！",
          tip: "家人朋友間最道地的驚訝反應！對長輩或外人改說「ほんとうですか？」。"
        },
        {
          id: "d_couple_2",
          tag: "幽默吐槽",
          zh: "不會吧！？太誇張了吧！",
          jp: "うそでしょ！？",
          romaji: "Uso desho!?",
          hint: "嗚搜 爹修！？",
          tip: "語尾微微上揚，聽起來輕鬆又好玩。"
        },
        {
          id: "d_couple_3",
          tag: "羨慕稱讚",
          zh: "好好喔！真不錯耶～",
          jp: "いいなあ！",
          romaji: "Ii nā!",
          hint: "伊～哪～！（拉長音）",
          tip: "看到別人去玩或吃到美食時脫口而出的萬用句！"
        },
        {
          id: "d_couple_4",
          tag: "安心萬用",
          zh: "沒關係！／沒問題喔！",
          jp: "だいじょうぶ！",
          romaji: "Daijōbu!",
          hint: "呆糾布！",
          tip: "可以當「沒關係」、也可以當「不需要喔謝謝」（加 です 更禮貌）。"
        },
        {
          id: "d_couple_5",
          tag: "帥氣回應",
          zh: "交給我吧！包在我身上！",
          jp: "まかせて！",
          romaji: "Makasete!",
          hint: "媽咖誰貼！",
          tip: "別人拜託你幫忙時講這句，瞬間超可靠。"
        },
        {
          id: "d_couple_6",
          tag: "日常問候",
          zh: "今天辛苦了！",
          jp: "おつかれさま！",
          romaji: "Otsukaresama!",
          hint: "歐促咖雷撒媽！",
          tip: "下班、回家或忙完一件事互相說一句，超療癒。"
        }
      ]
    },
    {
      id: "ep3",
      section: "daily",
      badge: "日常 ③｜生活短句",
      title: "每天出門回家都會說的 6 句",
      subtitle: "超短、超好記，隨時隨地都能脫口而出！",
      img: "assets/lessons/L01/afternoon.jpg",
      particles: "petal",
      quickPair: [
        { role: "🗣️ 喊", jp: "ちょっと まって〜！", romaji: "Chotto matte~!", hint: "秋豆 媽貼～！", zh: "等一下啦～！" },
        { role: "💬 答", jp: "はーい、きをつけてね！", romaji: "Hāi, ki o tsukete ne!", hint: "哈～伊，ki歐 促K貼內！", zh: "好～要小心喔！" }
      ],
      phrases: [
        {
          id: "d_kid_1",
          tag: "最高頻",
          zh: "等一下！／稍等一下",
          jp: "ちょっと まって！",
          romaji: "Chotto matte!",
          hint: "秋豆 媽貼！",
          tip: "對店員或外人加上「ください」變成「ちょっと まって ください」。"
        },
        {
          id: "d_kid_2",
          tag: "出門提醒",
          zh: "路上小心！／要小心喔！",
          jp: "きをつけてね！",
          romaji: "Ki o tsukete ne!",
          hint: "ki歐 促K貼內！",
          tip: "過馬路、出門或上下樓梯都能隨口提醒。"
        },
        {
          id: "d_kid_3",
          tag: "開心稱讚",
          zh: "好厲害喔！",
          jp: "すごいね！",
          romaji: "Sugoi ne!",
          hint: "蘇狗伊內！",
          tip: "看到厲害的東西、漂亮的風景或想稱讚人都能用！"
        },
        {
          id: "d_kid_4",
          tag: "秒懂必會",
          zh: "好可愛喔！",
          jp: "かわいい！",
          romaji: "Kawaii!",
          hint: "咖哇伊！",
          tip: "看到貓咪、甜點、紀念品最直覺的一句讚美！"
        },
        {
          id: "d_kid_5",
          tag: "幫大忙",
          zh: "謝謝，真的幫大忙了！",
          jp: "ありがとう、たすかった！",
          romaji: "Arigatō, tasukatta!",
          hint: "阿哩嘎豆，他蘇咖他！",
          tip: "別人順手幫你遞東西、提袋子時講這句，對方會超開心！"
        },
        {
          id: "d_kid_6",
          tag: "晚安必說",
          zh: "晚安～好夢！",
          jp: "おやすみ！",
          romaji: "Oyasumi!",
          hint: "歐壓蘇咪！",
          tip: "睡前最輕鬆溫暖的一句，禮貌版是「おやすみなさい」。"
        }
      ]
    },

    // ==================== 日本旅行溝通必用 ====================
    {
      id: "tr1",
      section: "travel",
      badge: "旅行 ①｜餐廳點餐",
      title: "餐廳報人數、點餐＆結帳",
      subtitle: "走進日本餐廳從入座到結帳，6 句直接搞定！",
      img: "assets/extras/travel_dining.jpg",
      particles: "sun",
      quickPair: [
        { role: "🗣️ 點餐", jp: "すみません、これを ください！", romaji: "Sumimasen, kore o kudasai!", hint: "蘇咪媽線，口雷歐 苦達賽！", zh: "不好意思，請給我這個！" },
        { role: "💬 結帳", jp: "おいしかったです！おかいけい おねがいします。", romaji: "Oishikatta desu! Okaikei onegaishimasu.", hint: "歐伊西咖他爹蘇！歐開K 歐內該依希媽蘇。", zh: "很好吃！麻煩結帳。" }
      ],
      phrases: [
        {
          id: "t_dine_1",
          tag: "進門必說",
          zh: "我們兩位／三位",
          jp: "ふたりです。／さんにんです。",
          romaji: "Futari desu. / San-nin desu.",
          hint: "夫他哩爹蘇／三寧爹蘇",
          tip: "進店時比出手勢＋說這句！1人＝ひとり、2人＝ふたり、3人＝さんにん。"
        },
        {
          id: "t_dine_2",
          tag: "叫店員",
          zh: "不好意思，我要點餐",
          jp: "すみません、ちゅうもん おねがいします。",
          romaji: "Sumimasen, chūmon onegaishimasu.",
          hint: "蘇咪媽線，秋夢 歐內該依希媽蘇",
          tip: "舉手喊一聲「すみません！」店員就會走過來。"
        },
        {
          id: "t_dine_3",
          tag: "最強必殺",
          zh: "請給我這個！（指著菜單）",
          jp: "これを ください。",
          romaji: "Kore o kudasai.",
          hint: "口雷歐 苦達賽",
          tip: "要一份補「ひとつ (Hitotsu)」、兩份補「ふたつ (Futatsu)」。"
        },
        {
          id: "t_dine_4",
          tag: "不辣客製",
          zh: "請給我不要辣的",
          jp: "からくないのが いいです。",
          romaji: "Karakunai no ga ii desu.",
          hint: "咖拉苦奈 農嘎 伊伊爹蘇",
          tip: "不確定料理辣不辣，也可以指菜單問「からいですか？(會辣嗎？)」。"
        },
        {
          id: "t_dine_5",
          tag: "去蔥去冰",
          zh: "請不要加蔥／不要加冰塊",
          jp: "ねぎ ぬきで。／こおり ぬきで おねがいします。",
          romaji: "Negi nuki de. / Kōri nuki de onegaishimasu.",
          hint: "內gi 努ki爹／口歐哩 努ki爹 歐內該依希媽蘇",
          tip: "「〇〇 ぬきで」就是「不要加 〇〇」，超好用！"
        },
        {
          id: "t_dine_6",
          tag: "結帳必用",
          zh: "麻煩結帳！",
          jp: "おかいけい おねがいします。",
          romaji: "Okaikei onegaishimasu.",
          hint: "歐開K 歐內該依希媽蘇",
          tip: "在座位上或走到櫃檯都可以說這句。"
        }
      ]
    },
    {
      id: "tr2",
      section: "travel",
      badge: "旅行 ②｜超商購物",
      title: "超商、藥妝店＆免稅購物",
      subtitle: "買東西結帳最常聽到的問題和回答，6 句全包！",
      img: "assets/lessons/L01/thankyou.jpg",
      particles: "sun",
      quickPair: [
        { role: "🗣️ 問價", jp: "これは いくらですか？カード だいじょうぶですか？", romaji: "Kore wa ikura desu ka? Kādo daijōbu desu ka?", hint: "口雷哇 伊苦拉爹蘇嘎？卡多 呆糾布爹蘇嘎？", zh: "這個多少錢？可以刷卡嗎？" },
        { role: "💬 袋子", jp: "ふくろは だいじょうぶです！", romaji: "Fukuro wa daijōbu desu!", hint: "夫苦囉哇 呆糾布爹蘇！", zh: "不用袋子沒關係！" }
      ],
      phrases: [
        {
          id: "t_shop_1",
          tag: "問價錢",
          zh: "請問這個多少錢？",
          jp: "これは いくらですか？",
          romaji: "Kore wa ikura desu ka?",
          hint: "口雷哇 伊苦拉 爹蘇嘎？",
          tip: "店員通常會直接按計算機給你看，不怕聽不懂數字！"
        },
        {
          id: "t_shop_2",
          tag: "刷卡付款",
          zh: "請問可以刷卡嗎？",
          jp: "カードは つかえますか？",
          romaji: "Kādo wa tsukaemasu ka?",
          hint: "卡多哇 促咖A媽蘇嘎？",
          tip: "西瓜卡或交通卡直接說「ICカードは つかえますか？」。"
        },
        {
          id: "t_shop_3",
          tag: "超商必考",
          zh: "請給我袋子／不用袋子謝謝",
          jp: "ふくろ ください。／ふくろは だいじょうぶです。",
          romaji: "Fukuro kudasai. / Fukuro wa daijōbu desu.",
          hint: "夫苦囉 苦達賽／夫苦囉哇 呆糾布爹蘇",
          tip: "日本超商結帳一定會問要不要袋子，學這兩句秒答！"
        },
        {
          id: "t_shop_4",
          tag: "藥妝血拚",
          zh: "請問可以免稅嗎？",
          jp: "めんぜい できますか？",
          romaji: "Menzei dekimasu ka?",
          hint: "面Z 爹ki媽蘇嘎？",
          tip: "記得隨身帶護照正本，免稅袋離境前不要拆封喔。"
        },
        {
          id: "t_shop_5",
          tag: "超商微波",
          zh: "請幫我微波加熱！",
          jp: "あたためて ください。",
          romaji: "Atatamete kudasai.",
          hint: "阿他他梅貼 苦達賽",
          tip: "買便當或熱食店員常主動問「あたためますか？」，說「はい！」就行。"
        },
        {
          id: "t_shop_6",
          tag: "挑衣服鞋",
          zh: "有別的尺寸嗎？／可以試穿嗎？",
          jp: "ほかの サイズ ありますか？／しちゃく いいですか？",
          romaji: "Hoka no saizu arimasu ka? / Shichaku ii desu ka?",
          hint: "吼咖農 賽組 阿哩媽蘇嘎？／希洽苦 伊伊爹蘇嘎？",
          tip: "買衣服鞋子時超實用，記得日本試衣間要脫鞋喔！"
        }
      ]
    },
    {
      id: "tr3",
      section: "travel",
      badge: "旅行 ③｜交通問路",
      title: "找廁所、搭電車＆請人拍照",
      subtitle: "在車站和景點最常需要開口問人的 6 句！",
      img: "assets/extras/travel_transit.jpg",
      particles: "petal",
      quickPair: [
        { role: "🗣️ 問路", jp: "すみません、トイレは どこですか？", romaji: "Sumimasen, toire wa doko desu ka?", hint: "蘇咪媽線，托伊雷哇 兜口爹蘇嘎？", zh: "不好意思，請問廁所在哪？" },
        { role: "💬 拍照", jp: "しゃしんを とって もらえますか？", romaji: "Shashin o totte moraemasu ka?", hint: "夏心歐 偷貼 摸拉A媽蘇嘎？", zh: "可以幫我們拍張照嗎？" }
      ],
      phrases: [
        {
          id: "t_go_1",
          tag: "頭號救命",
          zh: "不好意思，請問廁所在哪裡？",
          jp: "すみません、トイレは どこですか？",
          romaji: "Sumimasen, toire wa doko desu ka?",
          hint: "蘇咪媽線，托伊雷哇 兜口爹蘇嘎？",
          tip: "「〇〇は どこですか？」＝「〇〇 在哪裡？」，任何地點都能套！"
        },
        {
          id: "t_go_2",
          tag: "行李救星",
          zh: "請問電梯／出口在哪裡？",
          jp: "エレベーターは どこですか？／でぐちは どこですか？",
          romaji: "Erebētā wa doko desu ka? / Deguchi wa doko desu ka?",
          hint: "A雷杯他哇 兜口爹蘇嘎？／爹姑七哇 兜口爹蘇嘎？",
          tip: "拉行李箱或推車時直接問這句，不用辛苦扛樓梯！"
        },
        {
          id: "t_go_3",
          tag: "搭車確認",
          zh: "這班車有到 〇〇 嗎？",
          jp: "これ、〇〇に いきますか？",
          romaji: "Kore, 〇〇 ni ikimasu ka?",
          hint: "口雷，〇〇尼 伊ki媽蘇嘎？",
          tip: "指著月台電車或手機地名問站務員，最不怕坐錯車！"
        },
        {
          id: "t_go_4",
          tag: "請人合照",
          zh: "可以幫我們拍張照嗎？",
          jp: "しゃしんを とって もらえますか？",
          romaji: "Shashin o totte moraemasu ka?",
          hint: "夏心歐 偷貼 摸拉A媽蘇嘎？",
          tip: "遞出手機微笑說這句，日本路人幾乎都會熱心幫忙拍！"
        },
        {
          id: "t_go_5",
          tag: "營業時間",
          zh: "請問開到幾點？",
          jp: "なんじまで ですか？",
          romaji: "Nanji made desu ka?",
          hint: "南吉媽爹 爹蘇嘎？",
          tip: "短又好記！逛小店或景點前先問，不怕白跑一趟。"
        },
        {
          id: "t_go_6",
          tag: "指地圖問",
          zh: "不好意思，請問這裡在哪裡？",
          jp: "すみません、ここは どこですか？",
          romaji: "Sumimasen, koko wa doko desu ka?",
          hint: "蘇咪媽線，口口哇 兜口爹蘇嘎？",
          tip: "迷路時直接把手機 Google Maps 畫面指給對方看並說這句！"
        }
      ]
    },
    {
      id: "tr4",
      section: "travel",
      badge: "旅行 ④｜飯店救急",
      title: "飯店入住、寄行李＆聽不懂救急",
      subtitle: "入住寄放行李、請對方說慢一點，放口袋最安心的 6 句！",
      img: "assets/common/veranda.jpg",
      particles: "sun",
      quickPair: [
        { role: "🗣️ 櫃檯", jp: "チェックイン おねがいします。", romaji: "Chekkuin onegaishimasu.", hint: "切苦印 歐內該依希媽蘇", zh: "您好，我要辦理入住。" },
        { role: "💬 慢說", jp: "もういちど ゆっくり おねがいします。", romaji: "Mō ichido yukkuri onegaishimasu.", hint: "摸～伊七豆 優苦哩 歐內該依希媽蘇", zh: "請再慢一點說一次。" }
      ],
      phrases: [
        {
          id: "t_hotel_1",
          tag: "飯店必備",
          zh: "我要辦理入住（Check-in）",
          jp: "チェックイン おねがいします。",
          romaji: "Chekkuin onegaishimasu.",
          hint: "切苦印 歐內該依希媽蘇",
          tip: "退房則是「チェックアウト おねがいします」，遞護照就行！"
        },
        {
          id: "t_hotel_2",
          tag: "輕裝逛街",
          zh: "可以先寄放行李嗎？",
          jp: "にもつを あずけられますか？",
          romaji: "Nimotsu o azukeraremasu ka?",
          hint: "尼摸促歐 阿組K拉雷媽蘇嘎？",
          tip: "還沒到入住時間或退房後想繼續逛，櫃檯通常可免費寄放。"
        },
        {
          id: "t_hotel_3",
          tag: "聽不懂神句",
          zh: "請再慢一點說一次",
          jp: "もういちど ゆっくり おねがいします。",
          romaji: "Mō ichido yukkuri onegaishimasu.",
          hint: "摸～伊七豆 優苦哩 歐內該依希媽蘇",
          tip: "聽不懂時大膽說這句，對方會立刻放慢速度或換簡單字說！"
        },
        {
          id: "t_hotel_4",
          tag: "安心備用",
          zh: "附近有藥局／醫院嗎？",
          jp: "ちかくに やっきょく・びょういんは ありますか？",
          romaji: "Chikaku ni yakkyoku・byōin wa arimasu ka?",
          hint: "七咖苦尼 壓Q苦・比歐印哇 阿哩媽蘇嘎？",
          tip: "突發身體不適時，直接按「📱 大字卡」給飯店人員看最快！"
        },
        {
          id: "t_hotel_5",
          tag: "身體不適",
          zh: "身體不太舒服（發燒／肚子痛）",
          jp: "ぐあいが わるいです。（ねつ／おなかが いたい）",
          romaji: "Guai ga warui desu. (Netsu / Onaka ga itai)",
          hint: "姑阿伊嘎 哇嚕伊爹蘇（內促／歐那咖嘎 伊他伊）",
          tip: "緊急時不用背，直接點「📱 大字卡」給對方看即可。"
        },
        {
          id: "t_hotel_6",
          tag: "最高禮貌",
          zh: "真的非常謝謝您！",
          jp: "ほんとうに ありがとうございます！",
          romaji: "Hontō ni arigatō gozaimasu!",
          hint: "紅豆尼 阿哩嘎豆 狗宰依媽蘇！",
          tip: "旅行中受到幫忙時加個「ほんとうに（真的）」，超有誠意！"
        }
      ]
    }
  ]
};
