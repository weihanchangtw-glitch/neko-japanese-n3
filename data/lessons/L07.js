window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 7,
  code: "L07",
  title: "第 7 課｜は行（はひふへほ）",
  subtitle: "字源「波比不部保」＋ 回應與家事小幫手",
  badge: "はひふへほ",
  type: "kana",
  kanaFocus: ["は", "ひ", "ふ", "へ", "ほ"],
  coverImg: "assets/lessons/L07/scene1.jpg",
  stampTitle: "は行貼心小幫手",
  warmupIntro: "進入下半場囉！今天學「は行（波比不部保）」，特別注意「ふ (fu)」輕吹熱湯的發音，還有戴帽子兩條橫線的「ほ」跟一橫「は」的差別！",
  // Track A: ONLY あ〜は行 (30 kana)
  decodableWords: [
    { jp: "はな", moras: ["は", "な"], pitch: [0, 1], romaji: "hana", zhuyin: "ㄏㄚ ㄋㄚ", zh: "花朵／鼻子", emoji: "🌸", note: "は＋な！注意音調不同：低高是「花」、高低是「鼻子」喔！" },
    { jp: "ほし", moras: ["ほ", "し"], pitch: [0, 1], romaji: "hoshi", zhuyin: "ㄏㄛ ㄒㄧ", zh: "星星", emoji: "⭐", note: "ほ＋し！夜空閃亮的星星。" },
    { jp: "ふね", moras: ["ふ", "ね"], pitch: [1, 0], romaji: "fune", zhuyin: "ㄈㄨ ㄋㄝ", zh: "船", emoji: "⛵", note: "ふ＋ね！富士山「ふ」加上貓咪「ね」。" },
    { jp: "はこ", moras: ["は", "こ"], pitch: [0, 1], romaji: "hako", zhuyin: "ㄏㄚ ㄎㄛ", zh: "盒子、箱子", emoji: "📦", note: "は＋こ！貓咪最喜歡鑽進去的紙「はこ」！ " },
    { jp: "はし", moras: ["は", "し"], pitch: [1, 0], romaji: "hashi", zhuyin: "ㄏㄚ ㄒㄧ", zh: "筷子／橋", emoji: "🥢", note: "は＋し！高低音是「筷子」，低高音是「橋」喔！" },
    { jp: "ひこうき", moras: ["ひ", "こ", "う", "き"], pitch: [0, 1, 0, 0], romaji: "hikōki", zhuyin: "ㄏㄧ ㄎㄛ ㄨ ㄎㄧ", zh: "飛機", emoji: "✈️", note: "ひ＋こ＋う＋き！四個字竟然全部都認得，太有成就感了！" },
    { jp: "はは", moras: ["は", "は"], pitch: [1, 0], romaji: "haha", zhuyin: "ㄏㄚ ㄏㄚ", zh: "媽媽（謙稱自己的母親）", emoji: "👩", note: "は＋は！跟外人提起自己媽媽時用的正式詞。" },
    { jp: "ほね", moras: ["ほ", "ね"], pitch: [0, 1], romaji: "hone", zhuyin: "ㄏㄛ ㄋㄝ", zh: "骨頭", emoji: "🦴", note: "ほ＋ね！狗狗最愛的「ほね」。" },
    { jp: "へそ", moras: ["へ", "そ"], pitch: [0, 1], romaji: "heso", zhuyin: "ㄏㄝ ㄙㄛ", zh: "肚臍", emoji: "😄", note: "へ＋そ！小山丘「へ」加上「そ」，超可愛的生活詞！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🍓 廚房小幫手",
      timeBadge: "☀️ 早上 9:30｜陽光灑落的木頭廚房",
      img: "assets/lessons/L07/scene1.jpg",
      particleType: "sun",
      narration: "媽媽繫上格紋圍裙準備做水果點心，問女兒：「可以幫媽媽洗草莓嗎？」女兒立刻元氣滿滿捲起袖子答應，{CAT}也在木凳上認真監工！",
      question: "爽快答應爸媽或老師的呼喚時，最有精神的回答是哪一句？",
      correctIdx: 0,
      choices: [
        { jp: "はい！", romaji: "hai!", label: "はい！" },
        { jp: "いいえ", romaji: "iie", label: "いいえ" },
        { jp: "おねがいします", romaji: "onegaishimasu", label: "おねがいします" }
      ],
      wrongHint: "喵～「はい！」全部都是已學假名（は＋い），就是「好！／是的！」喔！",
      mainPhrase: {
        jp: "はい！",
        moras: ["は", "い"],
        pitch: [1, 0],
        romaji: "hai!",
        zh: "好！／是的！（有精神地回應）",
        floatZh: "好！我來幫忙洗草莓 🍓"
      },
      tip: "🎉 <b>純已學解鎖</b>：「はい（好）」和第 1 課學的「いいえ（不／不用）」，現在一正一反通通 100% 看得懂！",
      dialogue: [
        { speaker: "👩 媽媽", jp: "いちご、あらって くれる？", romaji: "Ichigo, aratte kureru?", zh: "可以幫我洗草莓嗎？" },
        { speaker: "👧 女兒", jp: "はい！まかせて！", romaji: "Hai! Makasete!", zh: "好！交給我吧！" },
        { speaker: "🐱 {CAT}", jp: "あかい いちご、おいしそう！", romaji: "Akai ichigo, oishisō!", zh: "紅通通的草莓看起來好好吃！" }
      ]
    },
    {
      id: 1,
      tabLabel: "🎨 拜託爸爸幫忙",
      timeBadge: "🌤️ 下午 1:30｜窗邊手作書桌",
      img: "assets/lessons/L07/scene2.jpg",
      particleType: "sun",
      narration: "桌上擺滿色紙和彩色鉛筆，女兒想請爸爸一起幫忙包裝漂亮的手工小禮盒，雙手有禮貌地遞給爸爸，連{CAT}也抓起小畫筆幫忙！",
      question: "禮貌請別人幫忙或點餐時，日文最萬用的魔力句是哪一句？",
      correctIdx: 2,
      choices: [
        { jp: "はい！", romaji: "hai!", label: "はい！" },
        { jp: "いいえ", romaji: "iie", label: "いいえ" },
        { jp: "おねがいします", romaji: "onegaishimasu", label: "おねがいします" }
      ],
      wrongHint: "喵～「拜託你了／麻煩你了」就是超萬用的「おねがいします」！",
      mainPhrase: {
        jp: "おねがいします",
        moras: ["お", "ね", "が", "い", "し", "ま", "す"],
        pitch: [0, 1, 1, 1, 1, 0, 0],
        romaji: "onegaishimasu",
        zh: "拜託你了！／麻煩你了！（點餐、請求超萬用）",
        floatZh: "爸爸麻煩你囉 🎨"
      },
      tip: "💡 <b>去日本旅遊第一神句</b>：指著菜單說「これ、おねがいします（麻煩我要這個）」、請人拍照也說「おねがいします」，禮貌度滿分！",
      dialogue: [
        { speaker: "👧 女兒", jp: "パパ、これ おねがいします！", romaji: "Papa, kore onegaishimasu!", zh: "爸爸，這個麻煩你幫忙！" },
        { speaker: "👨 爸爸", jp: "はい、いいよ！いっしょに つくろう。", romaji: "Hai, ii yo! Issho ni tsukurō.", zh: "好呀！我們一起做吧。" }
      ]
    },
    {
      id: 2,
      tabLabel: "🙌 整理大成功",
      timeBadge: "☀️ 下午 3:00｜閃閃發亮的整齊客廳",
      img: "assets/lessons/L07/scene3.jpg",
      particleType: "petal",
      narration: "衣服摺得整整齊齊、繪本也排好了！媽媽和女兒開心地擊掌慶祝，{CAT}在坐墊上驕傲地瞇起眼睛點頭稱讚！",
      question: "當別人稱讚你或謝謝你幫忙，想謙虛回「不會啦／不用客氣」時，先用哪個字開頭？",
      correctIdx: 1,
      choices: [
        { jp: "おはよう", romaji: "ohayō", label: "おはよう" },
        { jp: "いいえ、どういたしまして", romaji: "iie, dōitashimashite", label: "いいえ、どういたしまして" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" }
      ],
      wrongHint: "喵～「不會不會、不客氣」就是「いいえ、どういたしまして」喔！",
      mainPhrase: {
        jp: "いいえ、どういたしまして",
        moras: ["い", "い", "え", "、", "ど", "う", "い", "た", "し", "ま", "し", "て"],
        pitch: [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
        romaji: "iie, dōitashimashite",
        zh: "不會不會，不客氣！",
        floatZh: "擊掌！整理家裡大成功 🙌"
      },
      tip: "💡 <b>家庭親切版</b>：跟家人朋友說「不客氣」也可以說簡短可愛的 <b>「いいえ、いいよ！」</b>（不用客氣啦！）喔。",
      dialogue: [
        { speaker: "👩 媽媽", jp: "おてつだい、ありがとう！", romaji: "Otetsudai, arigatō!", zh: "謝謝妳幫忙做家事！" },
        { speaker: "👧 女兒", jp: "いいえ、どういたしまして！", romaji: "Iie, dōitashimashite!", zh: "不會，不客氣！" },
        { speaker: "🐱 {CAT}", jp: "ピカピカで きもち いいにゃ！", romaji: "Pikapika de kimochi ii nya!", zh: "亮晶晶的好舒服喵！" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "ほ",
      prompt: "帽子對決！聽發音選出正確的假名：",
      audio: "ほ",
      options: [{ jp: "は", hint: "波 → ha（一橫）" }, { jp: "ほ", hint: "保 → ho（兩橫戴帽子）" }],
      answer: 1,
      explain: "戴了帽子有兩條橫線（來自「保」）的是「ほ (ho)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "ふ",
      prompt: "聽聽看這個像「輕吹熱湯」的富士山聲音是哪一個字？",
      audio: "ふ",
      options: [{ jp: "は", hint: "波 → ha" }, { jp: "ひ", hint: "比 → hi" }, { jp: "ふ", hint: "不 → fu" }, { jp: "へ", hint: "部 → he" }],
      answer: 2,
      explain: "長得像富士山的「ふ (fu)」，上下唇微開輕輕吹氣喔！"
    },
    {
      type: "audio_to_kana",
      targetKana: "は",
      prompt: "有沒有打結對決！聽發音選出正確假名：",
      audio: "は",
      options: [{ jp: "に", hint: "仁 → ni（右邊是二）" }, { jp: "は", hint: "波 → ha（右邊有打結）" }],
      answer: 1,
      explain: "右邊一橫往下打結的是「は (ha)」！"
    },
    {
      type: "word_decode",
      targetKana: "ひ",
      prompt: "純假名拼讀考驗！長達 4 個字的「ひこうき」是什麼交通工具？",
      display: "ひこうき",
      audio: "ひこうき",
      options: [{ label: "⛵ 船" }, { label: "✈️ 飛機" }, { label: "🚉 車站" }, { label: "📦 盒子" }],
      answer: 1,
      explain: "「ひ＋こ＋う＋き ＝ ひこうき（飛機）」！四音節也完全難不倒你！"
    },
    {
      type: "word_decode",
      targetKana: "へ",
      prompt: "純假名拼讀考驗！「ほし」和「はな」各是什麼？選出「ほし」的意思：",
      display: "ほし",
      audio: "ほし",
      options: [{ label: "🌸 花朵" }, { label: "⭐ 星星" }, { label: "🥢 筷子" }, { label: "⛵ 船" }],
      answer: 1,
      explain: "「ほ (ho) ＋ し (shi) ＝ ほし（星星）」！"
    }
  ]
});
