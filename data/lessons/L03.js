window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 3,
  code: "L03",
  title: "第 3 課｜さ行（さしすせそ）",
  subtitle: "字源「左之寸世曽」＋ 吃飯囉！日本餐桌禮儀",
  badge: "さしすせそ",
  type: "kana",
  kanaFocus: ["さ", "し", "す", "せ", "そ"],
  coverImg: "assets/lessons/L03/scene1.jpg",
  stampTitle: "さ行美味小饕客",
  warmupIntro: "進入第 3 課！先抽考前兩課的「あ行＋か行」，接著學會「さ行」後，你馬上就能自己拼讀「壽司（すし）、雨傘（かさ）、點心（おかし）、世界（せかい）」喔！",
  // Track A: ONLY あいうえお + かきくけこ + さしすせそ
  decodableWords: [
    { jp: "あさ", moras: ["あ", "さ"], pitch: [1, 0], romaji: "asa", zhuyin: "ㄚ ㄙㄚ", zh: "早上", emoji: "🌅", note: "あ＋さ！還記得第 1 課嗎？現在終於真正認得「あさ」了！" },
    { jp: "すし", moras: ["す", "し"], pitch: [0, 1], romaji: "sushi", zhuyin: "ㄙㄨ ㄒㄧ", zh: "壽司", emoji: "🍣", note: "す＋し！全家最愛的日本料理，每個字都認得！" },
    { jp: "かさ", moras: ["か", "さ"], pitch: [1, 0], romaji: "kasa", zhuyin: "ㄎㄚ ㄙㄚ", zh: "雨傘", emoji: "☂️", note: "か＋さ！下雨天出門要帶「かさ」。" },
    { jp: "いす", moras: ["い", "す"], pitch: [0, 1], romaji: "isu", zhuyin: "ㄧ ㄙㄨ", zh: "椅子", emoji: "🪑", note: "い＋す！可以拿便利貼寫「いす」貼在家裡椅子上！" },
    { jp: "うし", moras: ["う", "し"], pitch: [0, 1], romaji: "ushi", zhuyin: "ㄨ ㄒㄧ", zh: "牛", emoji: "🐄", note: "う＋し！牧場裡的大乳牛。" },
    { jp: "おかし", moras: ["お", "か", "し"], pitch: [0, 1, 0], romaji: "okashi", zhuyin: "ㄛ ㄎㄚ ㄒㄧ", zh: "點心、零食", emoji: "🍪", note: "お＋か＋し！三音節也能輕鬆自己拼讀！" },
    { jp: "せかい", moras: ["せ", "か", "い"], pitch: [1, 0, 0], romaji: "sekai", zhuyin: "ㄙㄝ ㄎㄚ ㄧ", zh: "世界", emoji: "🌍", note: "「せ」就是漢字「世」！跟台語「世界」超像！" },
    { jp: "すき", moras: ["す", "き"], pitch: [0, 1], romaji: "suki", zhuyin: "ㄙㄨ ㄎㄧ", zh: "喜歡", emoji: "💛", note: "す＋き！超實用的表達心情單字！" },
    { jp: "しお", moras: ["し", "お"], pitch: [0, 1], romaji: "shio", zhuyin: "ㄒㄧ ㄛ", zh: "鹽巴", emoji: "🧂", note: "し＋お！拉麵店常見的「しお（鹽味）」！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🥢 開動囉",
      timeBadge: "🍽️ 晚上 6:15｜香氣撲鼻的和室餐桌",
      img: "assets/lessons/L03/scene1.jpg",
      particleType: "sun",
      narration: "暖黃吊燈下，桌上擺滿熱騰騰的白飯、味噌湯與金黃烤鮭魚！爸爸、媽媽和女兒雙手合十，連{CAT}也乖乖坐在小魚乾碟子旁邊等開動。",
      question: "動筷子開動前，感謝食物與煮飯的人要說哪一句呢？",
      correctIdx: 0,
      choices: [
        { jp: "いただきます", romaji: "itadakimasu", label: "いただきます" },
        { jp: "おいしい！", romaji: "oishii!", label: "おいしい！" },
        { jp: "ごちそうさま", romaji: "gochisōsama", label: "ごちそうさま" }
      ],
      wrongHint: "喵～還沒開動喔！雙手合十感謝開動是「い」開頭的哪一句？",
      mainPhrase: {
        jp: "いただきます",
        moras: ["い", "た", "だ", "き", "ま", "す"],
        pitch: [0, 1, 1, 1, 1, 0],
        romaji: "itadakimasu",
        zh: "我要開動囉！（感謝食材與料理的人）",
        floatZh: "雙手合十，我要開動囉 🥢"
      },
      tip: "💡 <b>餐桌文化小故事</b>：「いただきます」原意是「懷著感謝收下大自然與廚師的心意」，家裡吃飯前一起喊超有儀式感！",
      dialogue: [
        { speaker: "👨‍👩‍👧 全家", jp: "いただきます！", romaji: "Itadakimasu!", zh: "我要開動囉！" },
        { speaker: "🐱 {CAT}", jp: "おさかな、いただきまーす！", romaji: "Osakana, itadakimāsu!", zh: "小魚乾，我開動囉！" }
      ]
    },
    {
      id: 1,
      tabLabel: "😋 真好吃！",
      timeBadge: "🍽️ 晚上 6:25｜幸福的晚餐時光",
      img: "assets/lessons/L03/scene2.jpg",
      particleType: "sun",
      narration: "女兒夾起一大口香噴噴的烤鮭魚配熱白飯，眼睛亮得像星星！{CAT}也舔著嘴唇享受小魚乾，整個和室充滿笑聲。",
      question: "吃到超級美味的料理，想大大稱讚媽媽的廚藝要喊什麼？",
      correctIdx: 1,
      choices: [
        { jp: "いただきます", romaji: "itadakimasu", label: "いただきます" },
        { jp: "おいしい！", romaji: "oishii!", label: "おいしい！" },
        { jp: "ごちそうさま", romaji: "gochisōsama", label: "ごちそうさま" }
      ],
      wrongHint: "喵～看看你已經學過的「お・い・し・い」！全部都是你認得的假名喔！",
      mainPhrase: {
        jp: "おいしい！",
        moras: ["お", "い", "し", "い"],
        pitch: [0, 1, 1, 1],
        romaji: "oishii!",
        zh: "好好吃！（四個字你現在全都認得了！）",
        floatZh: "哇～超級好吃！😋"
      },
      tip: "🎉 <b>驚喜成就解鎖</b>：快看「お・い・し・い」四個字——你第 1 課和第 3 課就全部學完了，這句不用硬記，你已經 100% 讀得懂！",
      dialogue: [
        { speaker: "👧 女兒", jp: "ママ、この さけ おいしい！", romaji: "Mama, kono sake oishii!", zh: "媽媽，這塊鮭魚好好吃！" },
        { speaker: "👩 媽媽", jp: "よかった！たくさん たべてね。", romaji: "Yokatta! Takusan tabete ne.", zh: "太好了！多吃一點喔。" },
        { speaker: "🐱 {CAT}", jp: "ぼくの おさかなも おいしいよ！", romaji: "Boku no osakana mo oishii yo!", zh: "我的小魚乾也超好吃喔！" }
      ]
    },
    {
      id: 2,
      tabLabel: "🍵 謝謝款待",
      timeBadge: "🍵 晚上 6:50｜飽足又溫暖的飯後時光",
      img: "assets/lessons/L03/scene3.jpg",
      particleType: "sun",
      narration: "碗盤都吃得乾乾淨淨，桌上擺出熱呼呼的焙茶與甜橘子。{CAT}滿足地瞇眼微笑，全家再次雙手合十感謝這頓豐盛的晚餐。",
      question: "吃飽飯收拾筷子時，表達「謝謝款待」要說哪一句呢？",
      correctIdx: 2,
      choices: [
        { jp: "いただきます", romaji: "itadakimasu", label: "いただきます" },
        { jp: "おいしい！", romaji: "oishii!", label: "おいしい！" },
        { jp: "ごちそうさま", romaji: "gochisōsama", label: "ごちそうさま" }
      ],
      wrongHint: "喵～吃飽後感謝款待的是「ご」開頭的那一句喔！",
      mainPhrase: {
        jp: "ごちそうさま",
        moras: ["ご", "ち", "そ", "う", "さ", "ま"],
        pitch: [0, 1, 1, 1, 0, 0],
        romaji: "gochisōsama",
        zh: "謝謝款待！／我吃飽了！",
        floatZh: "吃得飽飽的，謝謝款待 🍵"
      },
      tip: "💡 <b>去日本餐廳必用</b>：吃完拉麵或壽司離店時對老闆微笑說一聲 <b>「ごちそうさまでした！」</b>，老闆一定會超開心！",
      dialogue: [
        { speaker: "👨‍👩‍👧 全家", jp: "ごちそうさまでした！", romaji: "Gochisōsama deshita!", zh: "謝謝款待，好好吃！" },
        { speaker: "🐱 {CAT}", jp: "おなか いっぱい！ごちそうさま。", romaji: "Onaka ippai! Gochisōsama.", zh: "肚子飽飽的！謝謝款待。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "さ",
      prompt: "一橫 vs 兩橫對決！聽發音選出正確的假名：",
      audio: "さ",
      options: [{ jp: "さ", hint: "左 → sa（一橫）" }, { jp: "き", hint: "幾 → ki（兩橫）" }],
      answer: 0,
      explain: "只有一條橫線（來自「左」）的是「さ (sa)」；兩條橫線才是「き (ki)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "し",
      prompt: "聽標準發音，哪一個是像魚鉤的「shi（ㄒㄧ）」？",
      audio: "し",
      options: [{ jp: "す", hint: "寸 → su" }, { jp: "し", hint: "之 → shi" }, { jp: "そ", hint: "曽 → so" }, { jp: "せ", hint: "世 → se" }],
      answer: 1,
      explain: "來自「之」一筆彎成魚鉤的「し (shi)」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "せ",
      prompt: "看到「せ」聯想到哪個繁體中文字，怎麼唸？",
      display: "せ",
      audio: "せ",
      options: [{ label: "世 → se（世界 せかい）" }, { label: "寸 → su（壽司 すし）" }, { label: "曽 → so（天空 そら）" }, { label: "左 → sa（雨傘 かさ）" }],
      answer: 0,
      explain: "「せ」就是把「世」字少一豎，唸 se！"
    },
    {
      type: "word_decode",
      targetKana: "す",
      prompt: "純假名拼讀考驗！「おかし」是什麼？",
      display: "おかし",
      audio: "おかし",
      options: [{ label: "☂️ 雨傘" }, { label: "🍣 壽司" }, { label: "🍪 點心、零食" }, { label: "🪑 椅子" }],
      answer: 2,
      explain: "「お＋か＋し ＝ おかし（點心零食）」！"
    },
    {
      type: "word_decode",
      targetKana: "そ",
      prompt: "純假名拼讀考驗！這個單字「すし」是什麼美食？",
      display: "すし",
      audio: "すし",
      options: [{ label: "🍣 壽司" }, { label: "🧂 鹽巴" }, { label: "🐄 牛" }, { label: "🌍 世界" }],
      answer: 0,
      explain: "「す (su) ＋ し (shi) ＝ すし（壽司）」！答對了！"
    }
  ]
});
