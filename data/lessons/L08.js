window.NEKO_LESSONS = window.NEKO_LESSONS || [];
window.NEKO_LESSONS.push({
  id: 8,
  code: "L08",
  title: "第 8 課｜ま行（まみむめも）",
  subtitle: "字源「末美武女毛」＋ 小小道歉與沒關係",
  badge: "まみむめも",
  type: "kana",
  kanaFocus: ["ま", "み", "む", "め", "も"],
  coverImg: "assets/lessons/L08/scene1.jpg",
  stampTitle: "ま行溫柔小天使",
  warmupIntro: "今天認識超親切的「ま行（末美武女毛）」！也會正面迎戰史上最像雙胞胎「ぬ（奴，有打結）vs め（女，沒打結）」和「ほ vs ま」，今天一次破解！",
  // Track A: ONLY あ〜ま行 (35 kana)
  decodableWords: [
    { jp: "め", moras: ["め"], pitch: [1], romaji: "me", zhuyin: "ㄇㄝ", zh: "眼睛", emoji: "👀", note: "一個字就是單字！像圓圓的眼睛，而且沒打結！" },
    { jp: "みみ", moras: ["み", "み"], pitch: [0, 1], romaji: "mimi", zhuyin: "ㄇㄧ ㄇㄧ", zh: "耳朵", emoji: "👂", note: "み＋み！貓咪尖尖的「みみ（耳朵）」。" },
    { jp: "あめ", moras: ["あ", "め"], pitch: [1, 0], romaji: "ame", zhuyin: "ㄚ ㄇㄝ", zh: "雨／糖果", emoji: "☔", note: "高低音是「雨」，低高音是「糖果」！順便對照 あ 和 め！" },
    { jp: "うみ", moras: ["う", "み"], pitch: [1, 0], romaji: "umi", zhuyin: "ㄨ ㄇㄧ", zh: "大海", emoji: "🌊", note: "う＋み！夏天的藍色大海「あおい うみ」！ " },
    { jp: "くも", moras: ["く", "も"], pitch: [1, 0], romaji: "kumo", zhuyin: "ㄎㄨ ㄇㄛ", zh: "雲朵／蜘蛛", emoji: "☁️", note: "く＋も！天空飄浮的白雲。" },
    { jp: "もも", moras: ["も", "も"], pitch: [0, 1], romaji: "momo", zhuyin: "ㄇㄛ ㄇㄛ", zh: "水蜜桃", emoji: "🍑", note: "も＋も！桃太郎的桃子就是「もも」！" },
    { jp: "むし", moras: ["む", "し"], pitch: [0, 1], romaji: "mushi", zhuyin: "ㄇㄨ ㄒㄧ", zh: "昆蟲、蟲子", emoji: "🐞", note: "む＋し！花園裡可愛的小瓢蟲。" },
    { jp: "くま", moras: ["く", "ま"], pitch: [0, 1], romaji: "kuma", zhuyin: "ㄎㄨ ㄇㄚ", zh: "熊", emoji: "🐻", note: "く＋ま！熊本熊的「くま」就是這兩個字！" },
    { jp: "なまえ", moras: ["な", "ま", "え"], pitch: [0, 1, 1], romaji: "namae", zhuyin: "ㄋㄚ ㄇㄚ ㄝ", zh: "名字", emoji: "🏷️", note: "な＋ま＋え！自我介紹必備單字！" }
  ],
  storyScenes: [
    {
      id: 0,
      tabLabel: "🍵 不小心打翻了",
      timeBadge: "☀️ 下午 2:00｜陽光和室小插曲",
      img: "assets/lessons/L08/scene1.jpg",
      particleType: "sun",
      narration: "哎呀！{CAT}一轉身不小心把桌上的冰麥茶碰倒了，茶水灑了一小灘！{CAT}耳朵垂下來露出超級抱歉的小眼神，女兒連忙拿抹布溫柔跑來幫忙擦。",
      question: "對家人或好朋友不小心做錯小事時，真誠道歉要說哪一句呢？",
      correctIdx: 0,
      choices: [
        { jp: "ごめんなさい", romaji: "gomennasai", label: "ごめんなさい" },
        { jp: "すみません", romaji: "sumimasen", label: "すみません" },
        { jp: "だいじょうぶ", romaji: "daijōbu", label: "だいじょうぶ" }
      ],
      wrongHint: "喵～對家人朋友真誠說「對不起」是「ごめんなさい」喔！",
      mainPhrase: {
        jp: "ごめんなさい",
        moras: ["ご", "め", "ん", "な", "さ", "い"],
        pitch: [0, 1, 1, 1, 0, 0],
        romaji: "gomennasai",
        zh: "對不起！（對家人、朋友真誠道歉）",
        floatZh: "對不起，我不小心打翻了 💦"
      },
      tip: "💡 <b>親切小變化</b>：家人之間講輕鬆一點也可以說「ごめんね！（抱歉啦～）」，說出口馬上就和好如初！",
      dialogue: [
        { speaker: "🐱 {CAT}", jp: "ごめんなさい！おちゃ こぼしちゃった……", romaji: "Gomennasai!", zh: "對不起！我不小心打翻茶了……" },
        { speaker: "👧 女兒", jp: "だいじょうぶだよ！いっしょに ふこう。", romaji: "Daijōbu da yo! Issho ni fukō.", zh: "沒關係喔！我們一起擦乾淨。" }
      ]
    },
    {
      id: 1,
      tabLabel: "🥐 麵包店借過",
      timeBadge: "🌤️ 下午 3:30｜香氣四溢的轉角麵包店",
      img: "assets/lessons/L08/scene2.jpg",
      particleType: "sun",
      narration: "巷口麵包店剛出爐金黃波蘿麵包與銅鑼燒！爸爸和女兒舉起手微微點頭想向店員阿姨詢問點餐，{CAT}在窗外好奇地探頭聞香味。",
      question: "在商店要呼叫店員、請人借過，或對陌生人禮貌說不好意思時，要說哪一句？",
      correctIdx: 1,
      choices: [
        { jp: "ごめんなさい", romaji: "gomennasai", label: "ごめんなさい" },
        { jp: "すみません", romaji: "sumimasen", label: "すみません" },
        { jp: "だいじょうぶ", romaji: "daijōbu", label: "だいじょうぶ" }
      ],
      wrongHint: "喵～去日本餐廳叫店員或借過最萬用的是「すみません（不好意思／請問一下）」！",
      mainPhrase: {
        jp: "すみません",
        moras: ["す", "み", "ま", "せ", "ん"],
        pitch: [0, 1, 1, 0, 0],
        romaji: "sumimasen",
        zh: "不好意思！／請問一下！（搭話、借過、致歉萬用）",
        floatZh: "請問一下，這個好好吃 🥐"
      },
      tip: "💡 <b>「すみません」三合一超能力</b>：在外面可以當「① 請問一下（叫店員）、② 借過一下、③ 不好意思抱歉」，比「ごめんなさい」更適合對外人使用！",
      dialogue: [
        { speaker: "👨 爸爸", jp: "すみません、どらやき ふたつ おねがいします。", romaji: "Sumimasen, dorayaki futatsu onegaishimasu.", zh: "不好意思，麻煩來兩個銅鑼燒。" },
        { speaker: "👩‍🍳 店員阿姨", jp: "はい！ありがとうございます。", romaji: "Hai! Arigatō gozaimasu.", zh: "好的！謝謝光臨。" }
      ]
    },
    {
      id: 2,
      tabLabel: "🌸 沒關係摸摸頭",
      timeBadge: "🌸 下午 4:10｜微風飄花瓣的木頭緣廊",
      img: "assets/lessons/L08/scene3.jpg",
      particleType: "petal",
      narration: "桌子擦得亮晶晶之後，女兒陪著{CAT}坐在緣廊台階上，輕輕摸著牠軟綿綿的小腦袋說沒關係。粉色花瓣隨風飄落，{CAT}安心地呼嚕呼嚕笑了。",
      question: "安慰別人「沒關係、沒問題喔！」或回答「我沒事！」要說哪一句？",
      correctIdx: 2,
      choices: [
        { jp: "ごめんなさい", romaji: "gomennasai", label: "ごめんなさい" },
        { jp: "すみません", romaji: "sumimasen", label: "すみません" },
        { jp: "だいじょうぶ", romaji: "daijōbu", label: "だいじょうぶ" }
      ],
      wrongHint: "喵～超級溫柔的魔法詞「だいじょうぶ（沒關係／沒問題）」！",
      mainPhrase: {
        jp: "だいじょうぶ",
        moras: ["だ", "い", "じょ", "う", "ぶ"],
        pitch: [0, 1, 1, 0, 0],
        romaji: "daijōbu",
        zh: "沒關係！／沒問題！（安慰與回應超實用）",
        floatZh: "摸摸頭，沒關係喔 🌸"
      },
      tip: "💡 <b>繁中小心陷阱</b>：「だいじょうぶ」寫成漢字是「大丈夫」，在日文裡<b>不是「老公」</b>，而是「沒關係、很穩妥、沒問題」的意思喔！",
      dialogue: [
        { speaker: "👧 女兒", jp: "{CAT_JP}、もう だいじょうぶだよ。", romaji: "{CAT}, mō daijōbu da yo.", zh: "{CAT}，已經沒關係囉。" },
        { speaker: "🐱 {CAT}", jp: "ありがとう、やさしいね。", romaji: "Arigatō, yasashii ne.", zh: "謝謝你，你真溫柔呢。" }
      ]
    }
  ],
  quiz: [
    {
      type: "audio_to_kana",
      targetKana: "め",
      prompt: "史上最像雙胞胎對決！聽發音選出正確的假名：",
      audio: "め",
      options: [{ jp: "ぬ", hint: "奴 → nu（尾巴打結）" }, { jp: "め", hint: "女 → me（沒打結）" }],
      answer: 1,
      explain: "尾巴乾乾淨淨「沒有打結」、來自「女」字的是「め (me)」！"
    },
    {
      type: "audio_to_kana",
      targetKana: "ま",
      prompt: "左邊有沒有豎線對決！聽發音選出正確假名：",
      audio: "ま",
      options: [{ jp: "ほ", hint: "保 → ho（有左豎）" }, { jp: "ま", hint: "末 → ma（無左豎、中豎出頭）" }],
      answer: 1,
      explain: "沒有左邊人字旁、中間一豎穿出頭頂的是「ま (ma)」！"
    },
    {
      type: "kana_to_sound",
      targetKana: "も",
      prompt: "「も」是從哪一個漢字演變來的、怎麼唸？",
      display: "も",
      audio: "も",
      options: [{ label: "毛 → mo（ㄇㄛ）" }, { label: "美 → mi（ㄇㄧ）" }, { label: "武 → mu（ㄇㄨ）" }, { label: "末 → ma（ㄇㄚ）" }],
      answer: 0,
      explain: "把「毛」字去頭變圓潤就是「も (mo)」！"
    },
    {
      type: "word_decode",
      targetKana: "み",
      prompt: "純假名拼讀考驗！「あおい うみ」是什麼畫面？",
      display: "あおい うみ",
      audio: "あおい うみ",
      options: [{ label: "🌊 藍色的大海" }, { label: "🍑 紅色的水蜜桃" }, { label: "🐻 森林裡的小熊" }, { label: "☁️ 白色的雲朵" }],
      answer: 0,
      explain: "「あおい（藍色）＋ うみ（大海）＝ 藍色的大海」！"
    },
    {
      type: "word_decode",
      targetKana: "む",
      prompt: "純假名拼讀考驗！這個單字「なまえ」是什麼意思？",
      display: "なまえ",
      audio: "なまえ",
      options: [{ label: "☔ 下雨" }, { label: "👂 耳朵" }, { label: "🏷️ 名字" }, { label: "🐞 昆蟲" }],
      answer: 2,
      explain: "「な＋ま＋え ＝ なまえ（名字）」！答對了！"
    }
  ]
});
