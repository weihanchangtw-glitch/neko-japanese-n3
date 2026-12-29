window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 1,
  code: "L01",
  title: "第 1 課｜あ行（あいうえお）",
  subtitle: "日文文字地圖 ＋ 5 個微笑母音 ＋ 貓咪的一天",
  badge: "あいうえお",
  type: "kana",
  kanaFocus: ["あ", "い", "う", "え", "お"],
  coverImg: "assets/common/veranda.jpg",
  stampTitle: "あ行微笑小達人",
  warmupIntro: "歡迎來到{CAT}的日文小屋！今天先認識日文三種文字的秘密，再徹底學會 5 個最核心的母音「あいうえお」，而且馬上用這 5 個字拼出真正的日文單字！",
  warmupScenes: [
    {
      jp: "ようこそ！きょうから いっしょに にほんごを たのしもうね。",
      romaji: "Yōkoso! Kyō kara issho ni Nihongo o tanoshimō ne.",
      zh: "歡迎來到我的日文小屋！爸爸、媽媽和小寶貝，從今天起我們每天花 15 分鐘，一起在陽光緣廊裡把五十音練到像母語一樣自然！",
      overlay: null
    },
    {
      jp: "にほんごには みっつの もじが あるんだよ。かんじは みんなの スーパーパワー！",
      romaji: "Nihongo ni wa mittsu no moji ga aru nda yo. Kanji wa minna no sūpāpawā!",
      zh: "日文由「平假名、片假名、漢字」組成。更棒的是：每個平假名都是從我們熟悉的「漢字草書」變來的（像「安 → あ」），我們看懂字源就完全不用死背！",
      overlay: "three_scripts"
    },
    {
      jp: "きょうは「あ・い・う・え・お」で ほんとうの たんごを よんでみよう！",
      romaji: "Kyō wa 'a・i・u・e・o' de hontō no tango o yonde miyō!",
      zh: "為了讓你「真的看得懂、不是硬記」，我們採雙軌學習：①「拼讀工坊」只用已學假名拼真單字；②「生活小劇場」先用耳朵記溫暖招呼的旋律，不強迫認未學字喔！",
      overlay: "today_mission"
    }
  ],
  // Track A: 100% strictly decodable using ONLY あいうえお
  decodableWords: [
    { jp: "あい", moras: ["あ", "い"], pitch: [1, 0], romaji: "ai", zhuyin: "ㄚ ㄧ", zh: "愛（家人的愛）", emoji: "❤️", note: "あ＋い！只用前兩個母音就能拼出最溫暖的字！" },
    { jp: "いえ", moras: ["い", "え"], pitch: [0, 1], romaji: "ie", zhuyin: "ㄧ ㄝ", zh: "家、房子", emoji: "🏡", note: "い＋え！我們溫馨的家就是「いえ」。" },
    { jp: "うえ", moras: ["う", "え"], pitch: [0, 1], romaji: "ue", zhuyin: "ㄨ ㄝ", zh: "上面", emoji: "⬆️", note: "う＋え！貓咪最愛跳到櫃子「うえ（上面）」。" },
    { jp: "あお", moras: ["あ", "お"], pitch: [1, 0], romaji: "ao", zhuyin: "ㄚ ㄛ", zh: "藍色", emoji: "💙", note: "あ＋お！順便分辨雙胞胎「あ」和「お」喔！" },
    { jp: "あう", moras: ["あ", "う"], pitch: [1, 0], romaji: "au", zhuyin: "ㄚ ㄨ", zh: "見面、遇見", emoji: "🤝", note: "あ＋う！跟好朋友見面就是「あう」。" },
    { jp: "いいえ", moras: ["い", "い", "え"], pitch: [0, 1, 1], romaji: "iie", zhuyin: "ㄧ ㄧ ㄝ", zh: "不是、不客氣", emoji: "🙅", note: "兩拍「いい」＋「え」，拉長一拍唸才道地！" },
    { jp: "おおい", moras: ["お", "お", "い"], pitch: [1, 0, 0], romaji: "ōi", zhuyin: "ㄛ ㄛ ㄧ", zh: "很多、數量多", emoji: "✨", note: "お＋お＋い！練習連續唸出兩個「お」喔。" }
  ],
  // Track B: Listen & Speak Story (explicitly marked pure listening/speaking)
  storyScenes: [
    {
      id: 0,
      tabLabel: "☀️ 早上起床",
      timeBadge: "☀️ 早上 7:30｜陽光灑落的客廳",
      img: "assets/lessons/L01/morning.jpg",
      particleType: "sun",
      narration: "清晨金色的陽光透過窗簾照進客廳，桌上擺好了熱呼呼的吐司和果醬。{CAT}在花布坐墊上大大伸了一個懶腰，看到剛走出房門的女兒和爸爸媽媽！",
      question: "早上剛起床見到家人和{CAT}，用耳朵聽聽要說哪一句打招呼呢？",
      correctIdx: 0,
      choices: [
        { jp: "おはよう", romaji: "ohayō", label: "おはよう" },
        { jp: "こんにちは", romaji: "konnichiwa", label: "こんにちは" },
        { jp: "ありがとう", romaji: "arigatō", label: "ありがとう" }
      ],
      wrongHint: "喵～再聽一次喔！早上起床的第一句是「お」開頭的溫暖早安！",
      mainPhrase: {
        jp: "おはよう",
        moras: ["お", "は", "よ", "う"],
        pitch: [0, 1, 1, 1],
        romaji: "ohayō",
        zh: "早安！（家人、朋友之間的親切說法）",
        floatZh: "早安！美好的一天開始囉 ☀️"
      },
      tip: "💡 <b>雙軌小提醒</b>：這裡的「は・よ」之後才會學到，今天只要<b>認出你已經會的「お」和「う」</b>，整句用耳朵跟唸就好！",
      dialogue: [
        { speaker: "👧 女兒", jp: "パパ、ママ、おはよう！", romaji: "Papa, Mama, ohayō!", zh: "爸爸、媽媽，早安！" },
        { speaker: "👨‍👩 爸媽", jp: "おはよう！よく ねた？", romaji: "Ohayō! Yoku neta?", zh: "早安！昨晚睡得好嗎？" },
        { speaker: "🐱 {CAT}", jp: "おはよう！あさごはん たべようね。", romaji: "Ohayō! Asagohan tabeyō ne.", zh: "早安！一起吃早餐吧。" }
      ]
    },
    {
      id: 1,
      tabLabel: "🌤️ 午後散步",
      timeBadge: "🌤️ 下午 2:30｜繡球花小巷",
      img: "assets/lessons/L01/afternoon.jpg",
      particleType: "petal",
      narration: "下午微風吹過開滿藍紫色繡球花的小巷，爸爸媽媽和女兒一起出來散步。遠遠就看見{CAT}端坐在青苔石牆上，舉起毛茸茸的小爪子揮手！",
      question: "白天出門散步遇到{CAT}和鄰居阿姨，要說哪一句呢？",
      correctIdx: 1,
      choices: [
        { jp: "おはよう", romaji: "ohayō", label: "おはよう" },
        { jp: "こんにちは", romaji: "konnichiwa", label: "こんにちは" },
        { jp: "ありがとう", romaji: "arigatō", label: "ありがとう" }
      ],
      wrongHint: "喵～太陽高高的下午囉！白天見面最萬用的招呼語是「こんにちは」！",
      mainPhrase: {
        jp: "こんにちは",
        moras: ["こ", "ん", "に", "ち", "は"],
        pitch: [0, 1, 1, 1, 1],
        romaji: "konnichiwa",
        zh: "你好！／午安！（白天最實用的萬用問候）",
        floatZh: "你好呀！今天天氣真好 🌤️"
      },
      tip: "💡 <b>發音小彩蛋</b>：最後一個字寫作「は (ha)」，但在「こんにちは」裡要唸「wa」喔！先用耳朵記住它親切的旋律。",
      dialogue: [
        { speaker: "👨‍👩‍👧 全家", jp: "{CAT_JP}、こんにちは！", romaji: "Konnichiwa!", zh: "{CAT}，你好呀！" },
        { speaker: "🐱 {CAT}", jp: "こんにちは！いい てんきですね。", romaji: "Konnichiwa! Ii tenki desu ne.", zh: "你好！今天天氣真好呢。" },
        { speaker: "👧 女兒", jp: "あじさいが きれい！", romaji: "Ajisai ga kirei!", zh: "繡球花好漂亮喔！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🌇 傍晚點心",
      timeBadge: "🌇 傍晚 5:30｜夕陽和室點心時間",
      img: "assets/lessons/L01/thankyou.jpg",
      particleType: "sun",
      narration: "夕陽把和室榻榻米染成溫暖的金橘色。媽媽烤了香噴噴的鯛魚燒，爸爸泡好溫熱麥茶，女兒也幫{CAT}準備了最愛的小魚乾！",
      question: "收到家人貼心準備的點心時，要笑著說哪一句表達感謝呢？",
      correctIdx: 2,
      choices: [
        { jp: "おはよう", romaji: "ohayō", label: "おはよう" },
        { jp: "こんにちは", romaji: "konnichiwa", label: "こんにちは" },
        { jp: "ありがとう", romaji: "arigatō", label: "ありがとう" }
      ],
      wrongHint: "喵～是心裡暖暖的、從「あ」開頭的那句感謝魔法咒語喔！",
      mainPhrase: {
        jp: "ありがとう",
        moras: ["あ", "り", "が", "と", "う"],
        pitch: [0, 1, 0, 0, 0],
        romaji: "arigatō",
        zh: "謝謝！（家人間最溫暖的感謝）",
        floatZh: "謝謝你！心裡暖呼呼的 🧡"
      },
      tip: "💡 <b>高低音調旋律</b>：「あ・<b>り</b>・が・と・う」的「り」音最高，後面輕輕降下來，聽起來就像日本動畫一樣自然！",
      dialogue: [
        { speaker: "👧 女兒", jp: "ママ、たいやき ありがとう！", romaji: "Mama, taiyaki arigatō!", zh: "媽媽，謝謝妳的鯛魚燒！" },
        { speaker: "👩 媽媽", jp: "どういたしまして！いっしょに たべよう。", romaji: "Dōitashimashite! Issho ni tabeyō.", zh: "不客氣！我們一起吃吧。" },
        { speaker: "🐱 {CAT}", jp: "おさかな、ありがとう！だいすきだよ。", romaji: "Osakana, arigatō! Daisuki da yo.", zh: "謝謝你的小魚乾！最喜歡你們了。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "あ",
      prompt: "聽標準發音，選出正確的假名！（試著不偷看提示喔）",
      audio: "あ",
      options: [{ jp: "あ", hint: "安 → a" }, { jp: "お", hint: "於 → o" }, { jp: "う", hint: "宇 → u" }, { jp: "え", hint: "衣 → e" }],
      answer: 0,
      explain: "是從漢字「安」變來的「あ (a)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "お",
      prompt: "易混淆對決！聽聽看這個聲音是哪一個圓圓字？",
      audio: "お",
      options: [{ jp: "あ", hint: "安 → a" }, { jp: "お", hint: "於 → o（右上有一點）" }],
      answer: 1,
      explain: "右上角多了一顆小點點的才是「お (o)」喔！"
    },
    {
      type: "kana_to_sound",
      targetKana: "う",
      prompt: "看字辨音：「う」是從哪個漢字演變來的、要怎麼唸？",
      display: "う",
      audio: "う",
      options: [{ label: "宇 → u（ㄨ，不嘟嘴）" }, { label: "衣 → e（ㄝ）" }, { label: "以 → i（ㄧ）" }, { label: "於 → o（ㄛ）" }],
      answer: 0,
      explain: "「う」來自「宇」，記住嘴唇放平不嘟圓！"
    },
    {
      type: "word_decode",
      targetKana: "い",
      prompt: "純假名拼讀考驗！你看得出「いえ」是什麼意思嗎？",
      display: "いえ",
      audio: "いえ",
      options: [{ label: "🏡 家、房子" }, { label: "💙 藍色" }, { label: "⬆️ 上面" }, { label: "❤️ 愛" }],
      answer: 0,
      explain: "「い (i) ＋ え (e) ＝ いえ」，就是溫馨的家！"
    },
    {
      type: "word_decode",
      targetKana: "え",
      prompt: "純假名拼讀考驗！「あお」是什麼顏色？",
      display: "あお",
      audio: "あお",
      options: [{ label: "❤️ 愛" }, { label: "💙 藍色" }, { label: "🏡 家" }, { label: "🙅 不是" }],
      answer: 1,
      explain: "「あ (a) ＋ お (o) ＝ あお（藍色）」！你已經真的讀懂日文單字了！"
    }
  ]
});
