window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 5,
  code: "L05",
  title: "第 5 課｜な行（なにぬねの）",
  subtitle: "字源「奈仁奴祢乃」＋ 認識家人與貓咪",
  badge: "なにぬねの",
  type: "kana",
  kanaFocus: ["な", "に", "ぬ", "ね", "の"],
  coverImg: "assets/lessons/L05/scene1.jpg",
  stampTitle: "な行貓咪好朋友",
  warmupIntro: "耶！今天終於學到貓咪的「ね」——學會「な行」後，你就能親手拼出「ねこ（貓）」、「いぬ（狗）」、「さかな（魚）」和「きのう（昨天）」囉！",
  // Track A: ONLY あ〜な行 (25 kana)
  decodableWords: [
    { jp: "ねこ", moras: ["ね", "こ"], pitch: [1, 0], romaji: "neko", zhuyin: "ㄋㄝ ㄎㄛ", zh: "貓咪", emoji: "🐱", note: "ね＋こ！我們最親愛的貓咪老師終於 100% 自己讀得懂啦！" },
    { jp: "いぬ", moras: ["い", "ぬ"], pitch: [0, 1], romaji: "inu", zhuyin: "ㄧ ㄋㄨ", zh: "狗狗", emoji: "🐶", note: "い＋ぬ！有打結尾巴的「ぬ」。" },
    { jp: "さかな", moras: ["さ", "か", "な"], pitch: [0, 1, 1], romaji: "sakana", zhuyin: "ㄙㄚ ㄎㄚ ㄋㄚ", zh: "魚", emoji: "🐟", note: "さ＋か＋な！貓咪最愛的食物！" },
    { jp: "なつ", moras: ["な", "つ"], pitch: [0, 1], romaji: "natsu", zhuyin: "ㄋㄚ ㄘㄨ", zh: "夏天", emoji: "🌻", note: "な＋つ！第 2 課學了「あき（秋）」，現在又學會「なつ（夏）」！" },
    { jp: "かに", moras: ["か", "に"], pitch: [0, 1], romaji: "kani", zhuyin: "ㄎㄚ ㄋㄧ", zh: "螃蟹", emoji: "🦀", note: "か＋に！橫著走的小螃蟹。" },
    { jp: "きのう", moras: ["き", "の", "う"], pitch: [0, 1, 0], romaji: "kinō", zhuyin: "ㄎㄧ ㄋㄛ ㄨ", zh: "昨天", emoji: "📅", note: "き＋の＋う！跟第 4 課的「あした（明天）」成對記起來！" },
    { jp: "おなか", moras: ["お", "な", "か"], pitch: [0, 1, 1], romaji: "onaka", zhuyin: "ㄛ ㄋㄚ ㄎㄚ", zh: "肚子", emoji: "😋", note: "お＋な＋か！吃飽飽的肚子！" },
    { jp: "くに", moras: ["く", "に"], pitch: [0, 1], romaji: "kuni", zhuyin: "ㄎㄨ ㄋㄧ", zh: "國家", emoji: "🗺️", note: "く＋に！把「に（仁）」記牢喔。" },
    { jp: "おかね", moras: ["お", "か", "ね"], pitch: [0, 1, 1], romaji: "okane", zhuyin: "ㄛ ㄎㄚ ㄋㄝ", zh: "錢、零用錢", emoji: "🪙", note: "お＋か＋ね！三個學過的假名輕鬆拼出來！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "📖 家庭相簿",
      timeBadge: "☀️ 週六下午｜陽光客廳翻相簿",
      img: "assets/lessons/L05/scene1.jpg",
      particleType: "sun",
      narration: "週末午後，爸爸、媽媽和女兒圍著矮木桌翻看手作家庭相簿，{CAT}好奇地把小前腳搭在桌邊一起看照片裡一家人的笑容。",
      question: "想向新朋友介紹照片裡的爸爸媽媽時，日本家庭親切的稱呼是？",
      correctIdx: 0,
      choices: [
        { jp: "パパ・ママ", romaji: "Papa / Mama", label: "パパ・ママ" },
        { jp: "ねこ", romaji: "neko", label: "ねこ" },
        { jp: "はじめまして", romaji: "hajimemashite", label: "はじめまして" }
      ],
      wrongHint: "喵～爸爸和媽媽的親切稱呼跟中文超像，就是「パパ・ママ」喔！",
      mainPhrase: {
        jp: "パパ・ママ",
        moras: ["パ", "パ", "・", "マ", "マ"],
        pitch: [1, 0, 0, 1, 0],
        romaji: "Papa / Mama",
        zh: "爸爸、媽媽（家裡親切稱呼）",
        floatZh: "我最愛的爸爸和媽媽 💛"
      },
      tip: "💡 <b>稱呼小百科</b>：小時候在家常叫「パパ・ママ」，稍微長大也常叫「おとうさん（爸爸）」、「おかあさん（媽媽）」，都很溫暖喔！",
      dialogue: [
        { speaker: "👧 女兒", jp: "これは パパと ママだよ！", romaji: "Kore wa Papa to Mama da yo!", zh: "這是爸爸和媽媽喔！" },
        { speaker: "👨 爸爸", jp: "そして となりは {CAT_JP}だね。", romaji: "Soshite tonari wa {CAT} da ne.", zh: "然後旁邊是{CAT}呢。" }
      ]
    },
    {
      id: 1,
      tabLabel: "🐾 我是貓咪",
      timeBadge: "🌼 午後微風｜蒲公英飛舞的庭院草地",
      img: "assets/lessons/L05/scene2.jpg",
      particleType: "petal",
      narration: "雪白蒲公英棉絮與黃色小蝴蝶在綠意盎然的院子裡飄舞，{CAT}神氣地坐在花布坐墊正中央，尾巴捲出一個完美的「ね」字！",
      question: "「貓咪」的日文怎麼唸、怎麼寫？（你已經完全學會這兩個字囉！）",
      correctIdx: 1,
      choices: [
        { jp: "いぬ", romaji: "inu", label: "いぬ" },
        { jp: "ねこ", romaji: "neko", label: "ねこ" },
        { jp: "かに", romaji: "kani", label: "かに" }
      ],
      wrongHint: "喵～「いぬ」是狗狗、「かに」是螃蟹，捲尾巴的「ね」配「こ」才是貓咪喔！",
      mainPhrase: {
        jp: "ねこ",
        moras: ["ね", "こ"],
        pitch: [1, 0],
        romaji: "neko",
        zh: "貓咪！（高→低音調：ね 高、こ 低）",
        floatZh: "喵～我是可愛的 ねこ 🐾"
      },
      tip: "🎉 <b>純平假名成就</b>：快看「ねこの さかな（貓咪的魚）」——四個字加一個「の（的）」，全都是你學過的假名，現在就能看懂整串詞組！",
      dialogue: [
        { speaker: "👧 女兒", jp: "{CAT_JP}は かわいい ねこ！", romaji: "{CAT} wa kawaii neko!", zh: "{CAT}是可愛的貓咪！" },
        { speaker: "🐱 {CAT}", jp: "ねこの さかな、すきだよ！", romaji: "Neko no sakana, suki da yo!", zh: "我最喜歡貓咪的小魚乾了！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🤝 初次見面",
      timeBadge: "🌳 週日下午｜綠樹成蔭的社區公園",
      img: "assets/lessons/L05/scene3.jpg",
      particleType: "sun",
      narration: "公園木長椅下微風習習，一家人遇到抱著一隻小橘貓的新鄰居女孩！{CAT}好奇地湊近跟小橘貓輕輕碰了一下鼻子。",
      question: "第一次和新朋友或新鄰居見面自我介紹前，要說哪一句開場白？",
      correctIdx: 2,
      choices: [
        { jp: "ありがとう", romaji: "arigatō", label: "ありがとう" },
        { jp: "おやすみ", romaji: "oyasumi", label: "おやすみ" },
        { jp: "はじめまして", romaji: "hajimemashite", label: "はじめまして" }
      ],
      wrongHint: "喵～第一次見面的禮貌開場白是「はじめまして（初次見面）」喔！",
      mainPhrase: {
        jp: "はじめまして",
        moras: ["は", "じ", "め", "ま", "し", "て"],
        pitch: [0, 1, 1, 1, 0, 0],
        romaji: "hajimemashite",
        zh: "初次見面！（請多多指教！）",
        floatZh: "初次見面，很高興認識你 🤝"
      },
      tip: "💡 <b>日本自我介紹黃金公式</b>：「はじめまして！（初次見面）」＋「よろしく おねがいします（請多多指教）」，這句學會終身受用！",
      dialogue: [
        { speaker: "👧 女兒", jp: "はじめまして！ねこの {CAT_JP}です。", romaji: "Hajimemashite! Neko no {CAT} desu.", zh: "初次見面！這是貓咪{CAT}。" },
        { speaker: "👒 鄰居女孩", jp: "はじめまして！よろしくね。", romaji: "Hajimemashite! Yoroshiku ne.", zh: "初次見面！請多指教喔。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "な",
      prompt: "左上都有「十」大對決！聽發音選出正確的假名：",
      audio: "な",
      options: [{ jp: "た", hint: "太 → ta（右邊像 こ）" }, { jp: "な", hint: "奈 → na（右下點＋打結）" }],
      answer: 1,
      explain: "右下角多了一點和打結尾巴、來自「奈」的是「な (na)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "に",
      prompt: "聽標準發音，哪一個是「仁（左一豎＋右二）」？",
      audio: "に",
      options: [{ jp: "こ", hint: "己 → ko" }, { jp: "に", hint: "仁 → ni" }, { jp: "ぬ", hint: "奴 → nu" }, { jp: "ね", hint: "祢 → ne" }],
      answer: 1,
      explain: "左邊站一個人、右邊一個「二」，就是「に (ni)」！"
    },
    {
      type: "word_decode",
      targetKana: "ね",
      prompt: "純假名拼讀考驗！「ねこ」和「いぬ」分別是什麼？選出「ねこ」：",
      display: "ねこ",
      audio: "ねこ",
      options: [{ label: "🐱 貓咪" }, { label: "🐶 狗狗" }, { label: "🦀 螃蟹" }, { label: "🐟 魚" }],
      answer: 0,
      explain: "「ね (ne) ＋ こ (ko) ＝ ねこ（貓咪）」！"
    },
    {
      type: "word_decode",
      targetKana: "ぬ",
      prompt: "純假名拼讀考驗！這個單字「いぬ」是什麼動物？",
      display: "いぬ",
      audio: "いぬ",
      options: [{ label: "🐱 貓咪" }, { label: "🐶 狗狗" }, { label: "🐄 牛" }, { label: "🐙 章魚" }],
      answer: 1,
      explain: "「い (i) ＋ ぬ (nu) ＝ いぬ（狗狗）」！"
    },
    {
      type: "word_decode",
      targetKana: "の",
      prompt: "純假名拼讀大升級！「ねこの さかな」是什麼意思？",
      display: "ねこの さかな",
      audio: "ねこの さかな",
      options: [{ label: "🐱 貓咪的魚" }, { label: "🐶 狗狗的家" }, { label: "🦀 螃蟹的池塘" }, { label: "🌻 夏天的海" }],
      answer: 0,
      explain: "「ねこ（貓）＋ の（的）＋ さかな（魚）＝ 貓咪的魚」！你已經能讀短語啦！"
    }
  ]
});
